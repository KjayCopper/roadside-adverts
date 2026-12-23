<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import { site } from '@/config/site'
import { authUser, signOut } from '@/services/auth'
import { listCampaigns, uploadCustomerFile } from '@/services/campaigns'

const router = useRouter()
const pending = ref(false)

const total = ref(null)
const loading = ref(true)
const loadError = ref('')

onMounted(async () => {
  try {
    const data = await listCampaigns()
    total.value = Number(data.total) || 0
  } catch (err) {
    loadError.value = err?.message || 'Could not load your campaigns.'
  } finally {
    loading.value = false
  }
})

async function handleSignOut() {
  pending.value = true
  try {
    await signOut()
    await router.push('/')
  } finally {
    pending.value = false
  }
}

/* --- Advert file uploads --------------------------------------------------- */

const uploadRules = {
  image: {
    accept: '.jpg,.jpeg,.png,.webp,.gif',
    allowed: ['.jpg', '.jpeg', '.png', '.webp', '.gif'],
    typeError: 'Choose a JPG, PNG, WebP or GIF image.',
    sizeLimit: 10 * 1024 * 1024,
    sizeError: 'The image file is too big. Maximum is 10 MB.',
  },
  audio: {
    accept: '.mp3,.mp2,.mpga,.m4a,.aac,.flac,.ogg,.oga,.opus,.wav,.aiff,.aif,.weba',
    allowed: [
      '.mp3', '.mp2', '.mpga', '.m4a', '.aac', '.flac',
      '.ogg', '.oga', '.opus', '.wav', '.aiff', '.aif', '.weba',
    ],
    typeError: 'Choose an MP3, WAV, M4A or AAC audio file.',
    sizeLimit: 100 * 1024 * 1024,
    sizeError: 'The audio file is too big. Maximum is 100 MB.',
  },
}

const uploads = reactive({
  image: { busy: false, error: '', fileName: '', originalName: '' },
  audio: { busy: false, error: '', fileName: '', originalName: '' },
})

async function handleUpload(kind, event) {
  const input = event.target
  const file = input.files?.[0]
  input.value = ''
  if (!file) return

  const rules = uploadRules[kind]
  const state = uploads[kind]
  state.error = ''

  const dot = file.name.lastIndexOf('.')
  const extension = dot >= 0 ? file.name.slice(dot).toLowerCase() : ''
  if (!rules.allowed.includes(extension)) {
    state.error = rules.typeError
    return
  }
  if (file.size > rules.sizeLimit) {
    state.error = rules.sizeError
    return
  }

  state.busy = true
  try {
    const data = await uploadCustomerFile(kind, file)
    state.fileName = data.upload?.fileName || file.name
    state.originalName = file.name
  } catch (err) {
    state.error = err?.message || 'Upload failed. Please try again.'
  } finally {
    state.busy = false
  }
}
</script>

<template>
  <section class="wrap py-14 lg:py-20">
    <div class="mx-auto max-w-5xl">
      <p
        class="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-electric-300 uppercase"
      >
        <span class="h-px w-6 cta-gradient" />
        Your account
      </p>
      <h1 class="text-4xl font-black tracking-tight uppercase sm:text-5xl">
        Hello, <span class="text-gradient">{{ authUser?.name || 'there' }}.</span>
      </h1>
      <p class="mt-4 text-sm text-gray-500 sm:text-base">
        You are logged in as <span class="text-gray-900">{{ authUser?.email }}</span>.
      </p>

      <div class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <!-- Campaign count -->
        <div class="card flex flex-col p-6">
          <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-electric-300">
            <AppIcon name="ticket" :size="20" />
          </span>
          <p class="mt-4 text-xs font-bold tracking-[0.18em] text-gray-400 uppercase">
            Number of campaigns
          </p>
          <p class="mt-2 font-display text-5xl font-black tracking-tight text-gray-900">
            <template v-if="loading">...</template>
            <template v-else-if="loadError">-</template>
            <template v-else>{{ total }}</template>
          </p>
          <p v-if="loadError" class="mt-2 text-xs leading-relaxed text-live-400">
            {{ loadError }}
          </p>
        </div>

        <!-- Create campaign -->
        <div class="card flex flex-col justify-between p-6">
          <div>
            <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-electric-300">
              <AppIcon name="plus" :size="20" />
            </span>
            <h2 class="mt-4 font-display text-base font-black tracking-tight text-gray-900">
              Create campaign
            </h2>
            <p class="mt-2 text-sm leading-relaxed text-gray-500">
              Pick your products, see your price and submit your advert.
            </p>
          </div>
          <RouterLink
            to="/campaigns/new"
            class="mt-6 inline-flex items-center justify-center gap-2 rounded-full cta-gradient px-5 py-3.5 font-display text-sm font-black tracking-wide text-white uppercase shadow-[0_10px_40px_-10px_rgba(244,63,94,0.7)] transition hover:brightness-110"
          >
            <AppIcon name="plus" :size="16" />
            Create campaign
          </RouterLink>
        </div>

        <!-- Upload image -->
        <div class="card flex flex-col p-6">
          <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-electric-300">
            <AppIcon name="image" :size="20" />
          </span>
          <h2 class="mt-4 font-display text-base font-black tracking-tight text-gray-900">
            Upload image
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-gray-500">
            JPG, PNG, WebP or GIF, up to 10 MB. Kept in your pending folder until the station
            approves it.
          </p>

          <div class="mt-auto pt-5">
            <label
              class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-gray-300 px-5 py-3 font-display text-sm font-black tracking-wide text-gray-900 uppercase transition hover:border-electric-400 hover:bg-gray-100"
              :class="uploads.image.busy && 'pointer-events-none opacity-50'"
            >
              <AppIcon name="upload" :size="16" />
              {{ uploads.image.busy ? 'Uploading...' : uploads.image.fileName ? 'Replace image' : 'Choose image' }}
              <input
                type="file"
                class="sr-only"
                :accept="uploadRules.image.accept"
                :disabled="uploads.image.busy"
                @change="handleUpload('image', $event)"
              />
            </label>

            <p v-if="uploads.image.fileName && !uploads.image.error" class="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-electric-300">
              <AppIcon name="check" :size="14" class="mt-0.5 shrink-0" />
              <span class="break-all">{{ uploads.image.originalName }}</span>
            </p>
            <p v-if="uploads.image.error" class="mt-3 text-xs leading-relaxed text-live-400">
              {{ uploads.image.error }}
            </p>
          </div>
        </div>

        <!-- Upload audio -->
        <div class="card flex flex-col p-6">
          <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-electric-300">
            <AppIcon name="music" :size="20" />
          </span>
          <h2 class="mt-4 font-display text-base font-black tracking-tight text-gray-900">
            Upload audio
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-gray-500">
            MP3, WAV, M4A or AAC, up to 100 MB. Kept in your pending folder until the station
            approves it.
          </p>

          <div class="mt-auto pt-5">
            <label
              class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-gray-300 px-5 py-3 font-display text-sm font-black tracking-wide text-gray-900 uppercase transition hover:border-electric-400 hover:bg-gray-100"
              :class="uploads.audio.busy && 'pointer-events-none opacity-50'"
            >
              <AppIcon name="upload" :size="16" />
              {{ uploads.audio.busy ? 'Uploading...' : uploads.audio.fileName ? 'Replace audio' : 'Choose audio' }}
              <input
                type="file"
                class="sr-only"
                :accept="uploadRules.audio.accept"
                :disabled="uploads.audio.busy"
                @change="handleUpload('audio', $event)"
              />
            </label>

            <p v-if="uploads.audio.fileName && !uploads.audio.error" class="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-electric-300">
              <AppIcon name="check" :size="14" class="mt-0.5 shrink-0" />
              <span class="break-all">{{ uploads.audio.originalName }}</span>
            </p>
            <p v-if="uploads.audio.error" class="mt-3 text-xs leading-relaxed text-live-400">
              {{ uploads.audio.error }}
            </p>
          </div>
        </div>
      </div>

      <p class="mt-6 text-xs leading-relaxed text-gray-400">
        Need us to make your audio advert, or have a question?
        <a
          :href="`mailto:${site.contact.email}`"
          class="font-semibold text-electric-300 hover:text-gray-900"
        >
          {{ site.contact.email }}
        </a>
      </p>

      <div class="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          :disabled="pending"
          class="inline-flex items-center gap-2 rounded-full border border-gray-300 px-6 py-3 font-display text-sm font-black tracking-wide text-gray-900 uppercase transition hover:border-electric-400 hover:bg-gray-100 disabled:opacity-50"
          @click="handleSignOut"
        >
          Log out
        </button>
        <RouterLink
          to="/"
          class="inline-flex items-center gap-2 text-sm font-semibold text-electric-300 hover:text-gray-900"
        >
          Back to the home page
          <AppIcon name="arrow-right" :size="16" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>
