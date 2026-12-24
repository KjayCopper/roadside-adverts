<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

import AppIcon from '@/components/AppIcon.vue'
import { createCampaign, uploadCustomerFile } from '@/services/campaigns'
import {
  advertTypes,
  durations,
  formatPrice,
  frequencies,
  priceFor,
} from '@/config/pricing'

const router = useRouter()

const campaignName = ref('')
const submitting = ref(false)
const submitError = ref('')

const advertType = ref('audio')
const durationIndex = ref(3)
const playsPerHour = ref(1)
const startMode = ref('asap')
const startDate = ref('')

const needsAudio = computed(() => advertType.value !== 'banner')
const needsImage = computed(() => advertType.value !== 'audio')

const durationLabel = computed(() => durations[durationIndex.value]?.label || '')

const typeLabel = computed(
  () => advertTypes.find((option) => option.value === advertType.value)?.label || '',
)

const frequencyLabel = computed(
  () => `${playsPerHour.value} ${playsPerHour.value === 1 ? 'play' : 'plays'} an hour`,
)

const total = computed(() =>
  priceFor({
    advertType: advertType.value,
    durationIndex: durationIndex.value,
    playsPerHour: playsPerHour.value,
  }),
)

const description = computed(() => {
  if (advertType.value === 'banner') return `${typeLabel.value} · ${durationLabel.value}`
  return `${typeLabel.value} · ${frequencyLabel.value} · ${durationLabel.value}`
})

function setDuration(index) {
  durationIndex.value = index
}

const typeIcons = { audio: 'volume', banner: 'globe', both: 'sparkle' }

const today = new Date()
const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

const startLabel = computed(() => {
  if (startMode.value !== 'date') return 'When payment is received'
  if (!startDate.value) return 'Pick a date'
  const date = new Date(`${startDate.value}T12:00:00`)
  if (Number.isNaN(date.getTime())) return 'Pick a date'
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
})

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

/* --- Submit ---------------------------------------------------------------- */

const advertTypePayload = { audio: 'audio', banner: 'image', both: 'both' }

async function submitCampaign() {
  submitError.value = ''

  const name = campaignName.value.trim()
  if (!name) {
    submitError.value = 'Enter a campaign name.'
    return
  }
  if (uploads.audio.busy || uploads.image.busy) {
    submitError.value = 'Wait for the upload to finish.'
    return
  }
  if (needsAudio.value && !uploads.audio.fileName) {
    submitError.value = 'Upload your audio advert first.'
    return
  }
  if (needsImage.value && !uploads.image.fileName) {
    submitError.value = 'Upload your banner image first.'
    return
  }
  if (startMode.value === 'date') {
    if (!startDate.value) {
      submitError.value = 'Pick a start date.'
      return
    }
    if (startDate.value < minDate) {
      submitError.value = 'Start date cannot be in the past.'
      return
    }
  }

  submitting.value = true
  try {
    await createCampaign({
      name,
      advertType: advertTypePayload[advertType.value],
      durationDays: durations[durationIndex.value].days,
      playsPerHour: needsAudio.value ? playsPerHour.value : null,
      startMode: startMode.value,
      startDate: startMode.value === 'date' ? startDate.value : null,
      audioFile: needsAudio.value ? uploads.audio.fileName : null,
      imageFile: needsImage.value ? uploads.image.fileName : null,
    })
    await router.push({ path: '/account', query: { submitted: '1' } })
  } catch (err) {
    submitError.value = err?.message || 'Could not submit your campaign. Please try again.'
  } finally {
    submitting.value = false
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
        New campaign
      </p>
      <h1 class="text-4xl font-black tracking-tight uppercase sm:text-5xl">
        Create a <span class="text-gradient">campaign.</span>
      </h1>
      <p class="mt-4 max-w-2xl text-sm text-gray-500 sm:text-base">
        Choose your advert and duration. Your price updates as you pick.
      </p>

      <div class="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
        <!-- Left: form -->
        <form class="space-y-6" @submit.prevent="submitCampaign">
          <!-- Campaign name -->
          <div class="card p-6 sm:p-8">
            <label
              for="campaign-name"
              class="font-display text-lg font-black tracking-tight text-gray-900"
            >
              Campaign name
            </label>
            <p class="mt-1 text-sm text-gray-500">
              A short name so you and the station can tell it apart.
            </p>
            <input
              id="campaign-name"
              v-model="campaignName"
              type="text"
              maxlength="160"
              placeholder="For example: Spring sale"
              class="mt-4 block w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 transition outline-none focus:border-electric-400"
            />
          </div>

          <!-- Type of advert -->
          <div class="card p-6 sm:p-8">
            <h2 class="font-display text-lg font-black tracking-tight text-gray-900">
              Type of advert
            </h2>
            <p class="mt-1 text-sm text-gray-500">Take audio, a banner, or both together.</p>

            <div class="mt-5 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Type of advert">
              <button
                v-for="option in advertTypes"
                :key="option.value"
                type="button"
                role="radio"
                :aria-checked="advertType === option.value"
                class="relative flex flex-col items-start rounded-2xl border p-4 text-left transition"
                :class="
                  advertType === option.value
                    ? 'border-electric-400 bg-gray-100'
                    : 'border-gray-200 hover:border-gray-300'
                "
                @click="advertType = option.value"
              >
                <span
                  class="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-900 text-electric-300"
                >
                  <AppIcon :name="typeIcons[option.value]" :size="19" />
                </span>
                <span class="mt-3 font-display text-sm font-black tracking-tight text-gray-900">
                  {{ option.title }}
                </span>
                <span
                  v-if="advertType === option.value"
                  class="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full cta-gradient text-white"
                >
                  <AppIcon name="check" :size="12" :stroke-width="2.6" />
                </span>
              </button>
            </div>
          </div>

          <!-- Duration -->
          <div class="card p-6 sm:p-8">
            <div class="flex items-end justify-between gap-4">
              <div>
                <h2 class="font-display text-lg font-black tracking-tight text-gray-900">
                  Duration
                </h2>
                <p class="mt-1 text-sm text-gray-500">How long your campaign runs.</p>
              </div>
              <span class="font-display text-lg font-black text-gradient">{{ durationLabel }}</span>
            </div>

            <div class="mt-6">
              <input
                v-model.number="durationIndex"
                type="range"
                min="0"
                :max="durations.length - 1"
                step="1"
                class="w-full accent-electric-500"
                aria-label="Campaign duration"
              />
              <div class="mt-1 flex justify-between" aria-hidden="true">
                <span
                  v-for="(step, i) in durations"
                  :key="step.days"
                  class="h-1.5 w-1.5 rounded-full"
                  :class="i <= durationIndex ? 'bg-electric-500' : 'bg-gray-300'"
                />
              </div>
              <div class="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                <button
                  v-for="(step, i) in durations"
                  :key="step.days"
                  type="button"
                  class="rounded-full border px-2 py-1.5 text-xs font-semibold transition"
                  :class="
                    i === durationIndex
                      ? 'border-electric-400 bg-gray-100 text-gray-900'
                      : 'border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-600'
                  "
                  @click="setDuration(i)"
                >
                  {{ step.label }}
                </button>
              </div>
            </div>
          </div>

          <!-- Audio frequency -->
          <div v-if="needsAudio" class="card p-6 sm:p-8">
            <h2 class="font-display text-lg font-black tracking-tight text-gray-900">
              Plays per hour
            </h2>
            <p class="mt-1 text-sm text-gray-500">
              How often your advert plays in the station breaks.
            </p>

            <div class="mt-5 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Plays per hour">
              <button
                v-for="count in frequencies"
                :key="count"
                type="button"
                role="radio"
                :aria-checked="playsPerHour === count"
                class="flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition"
                :class="
                  playsPerHour === count
                    ? 'border-electric-400 bg-gray-100'
                    : 'border-gray-200 hover:border-gray-300'
                "
                @click="playsPerHour = count"
              >
                <span class="font-display text-sm font-black tracking-tight text-gray-900">
                  {{ count }} {{ count === 1 ? 'play' : 'plays' }}
                </span>
                <span class="text-xs text-gray-400">an hour</span>
              </button>
            </div>
          </div>

          <!-- Uploads -->
          <div class="card p-6 sm:p-8">
            <h2 class="font-display text-lg font-black tracking-tight text-gray-900">
              Upload your advert
            </h2>
            <p class="mt-1 text-sm text-gray-500">
              Send your file now. It stays in your pending folder until the station approves it.
            </p>

            <div
              class="mt-5 grid gap-3"
              :class="needsAudio && needsImage ? 'sm:grid-cols-2' : ''"
            >
              <!-- Image upload box -->
              <div v-if="needsImage" class="rounded-2xl border border-gray-200 p-4">
                <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-900 text-electric-300">
                  <AppIcon name="image" :size="19" />
                </span>
                <h3 class="mt-3 font-display text-sm font-black tracking-tight text-gray-900">
                  Upload image
                </h3>
                <p class="mt-1 text-xs leading-relaxed text-gray-500">
                  JPG, PNG, WebP or GIF, up to 10 MB.
                </p>

                <div class="mt-4">
                  <label
                    class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-gray-300 px-4 py-2.5 font-display text-xs font-black tracking-wide text-gray-900 uppercase transition hover:border-electric-400 hover:bg-gray-100"
                    :class="uploads.image.busy && 'pointer-events-none opacity-50'"
                  >
                    <AppIcon name="upload" :size="15" />
                    {{ uploads.image.busy ? 'Uploading...' : uploads.image.fileName ? 'Replace image' : 'Choose image' }}
                    <input
                      type="file"
                      class="sr-only"
                      :accept="uploadRules.image.accept"
                      :disabled="uploads.image.busy"
                      @change="handleUpload('image', $event)"
                    />
                  </label>

                  <p
                    v-if="uploads.image.fileName && !uploads.image.error"
                    class="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-electric-300"
                  >
                    <AppIcon name="check" :size="14" class="mt-0.5 shrink-0" />
                    <span class="break-all">{{ uploads.image.originalName }}</span>
                  </p>
                  <p
                    v-if="uploads.image.error"
                    class="mt-3 text-xs leading-relaxed text-live-400"
                  >
                    {{ uploads.image.error }}
                  </p>
                </div>
              </div>

              <!-- Audio upload box -->
              <div v-if="needsAudio" class="rounded-2xl border border-gray-200 p-4">
                <span class="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-900 text-electric-300">
                  <AppIcon name="music" :size="19" />
                </span>
                <h3 class="mt-3 font-display text-sm font-black tracking-tight text-gray-900">
                  Upload audio
                </h3>
                <p class="mt-1 text-xs leading-relaxed text-gray-500">
                  MP3, WAV, M4A or AAC, up to 100 MB.
                </p>

                <div class="mt-4">
                  <label
                    class="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-gray-300 px-4 py-2.5 font-display text-xs font-black tracking-wide text-gray-900 uppercase transition hover:border-electric-400 hover:bg-gray-100"
                    :class="uploads.audio.busy && 'pointer-events-none opacity-50'"
                  >
                    <AppIcon name="upload" :size="15" />
                    {{ uploads.audio.busy ? 'Uploading...' : uploads.audio.fileName ? 'Replace audio' : 'Choose audio' }}
                    <input
                      type="file"
                      class="sr-only"
                      :accept="uploadRules.audio.accept"
                      :disabled="uploads.audio.busy"
                      @change="handleUpload('audio', $event)"
                    />
                  </label>

                  <p
                    v-if="uploads.audio.fileName && !uploads.audio.error"
                    class="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-electric-300"
                  >
                    <AppIcon name="check" :size="14" class="mt-0.5 shrink-0" />
                    <span class="break-all">{{ uploads.audio.originalName }}</span>
                  </p>
                  <p
                    v-if="uploads.audio.error"
                    class="mt-3 text-xs leading-relaxed text-live-400"
                  >
                    {{ uploads.audio.error }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Schedule -->
          <div class="card p-6 sm:p-8">
            <h2 class="font-display text-lg font-black tracking-tight text-gray-900">
              Schedule
            </h2>
            <p class="mt-1 text-sm text-gray-500">
              Choose when your campaign should start.
            </p>

            <div class="mt-5 grid gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Campaign start">
              <button
                type="button"
                role="radio"
                :aria-checked="startMode === 'asap'"
                class="rounded-2xl border px-4 py-3 text-left transition"
                :class="
                  startMode === 'asap'
                    ? 'border-electric-400 bg-gray-100'
                    : 'border-gray-200 hover:border-gray-300'
                "
                @click="startMode = 'asap'"
              >
                <span class="block font-display text-sm font-black tracking-tight text-gray-900">
                  As soon as paid
                </span>
                <span class="mt-0.5 block text-xs text-gray-400">Start on the day your payment arrives</span>
              </button>
              <button
                type="button"
                role="radio"
                :aria-checked="startMode === 'date'"
                class="rounded-2xl border px-4 py-3 text-left transition"
                :class="
                  startMode === 'date'
                    ? 'border-electric-400 bg-gray-100'
                    : 'border-gray-200 hover:border-gray-300'
                "
                @click="startMode = 'date'"
              >
                <span class="block font-display text-sm font-black tracking-tight text-gray-900">
                  Pick a start date
                </span>
                <span class="mt-0.5 block text-xs text-gray-400">Schedule a set date</span>
              </button>
            </div>

            <div v-if="startMode === 'date'" class="mt-5">
              <label for="start-date" class="text-xs font-bold tracking-[0.18em] text-gray-500 uppercase">
                Start date
              </label>
              <input
                id="start-date"
                v-model="startDate"
                type="date"
                :min="minDate"
                class="mt-2 block w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 transition outline-none focus:border-electric-400"
              />
              <p class="mt-2 text-xs leading-relaxed text-gray-400">
                Your campaign starts on this date. If approval or payment comes later, it starts
                on the day payment arrives and still runs its full length.
              </p>
            </div>
          </div>
        </form>

        <!-- Right: pricing -->
        <aside class="lg:sticky lg:top-24">
          <div class="ring-gradient rounded-3xl bg-ink-800/95 p-6 shadow-2xl sm:p-8">
            <p class="text-xs font-bold tracking-[0.18em] text-electric-300 uppercase">
              Your price
            </p>

            <p class="mt-4 font-display text-lg font-black tracking-tight text-gray-900">
              {{ typeLabel }}
            </p>
            <p class="mt-1 text-sm text-gray-500">{{ description }}</p>

            <ul class="mt-6 space-y-3 text-sm">
              <li class="flex items-start justify-between gap-4">
                <span class="text-gray-400">Type</span>
                <span class="text-right text-gray-900">{{ typeLabel }}</span>
              </li>
              <li v-if="needsAudio" class="flex items-start justify-between gap-4">
                <span class="text-gray-400">Frequency</span>
                <span class="text-right text-gray-900">{{ frequencyLabel }}</span>
              </li>
              <li class="flex items-start justify-between gap-4">
                <span class="text-gray-400">Duration</span>
                <span class="text-right text-gray-900">{{ durationLabel }}</span>
              </li>
              <li class="flex items-start justify-between gap-4">
                <span class="text-gray-400">Starts</span>
                <span class="text-right text-gray-900">{{ startLabel }}</span>
              </li>
            </ul>

            <div class="mt-6 flex items-end justify-between gap-4 border-t border-gray-200 pt-5">
              <span class="text-sm font-semibold text-gray-400">Total</span>
              <span class="font-display text-4xl font-black tracking-tight text-gradient">
                {{ formatPrice(total) }}
              </span>
            </div>

            <p class="mt-4 text-xs leading-relaxed text-gray-400">
              This price covers your whole campaign. The station confirms the final price when it
              approves your campaign.
            </p>

            <button
              type="button"
              :disabled="submitting"
              class="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full cta-gradient px-6 py-4 font-display text-sm font-black tracking-wide text-white uppercase shadow-[0_10px_40px_-10px_rgba(244,63,94,0.7)] transition hover:brightness-110 disabled:opacity-60"
              @click="submitCampaign"
            >
              <AppIcon :name="submitting ? 'loader' : 'arrow-right'" :size="16" />
              {{ submitting ? 'Submitting...' : 'Submit campaign' }}
            </button>
            <p v-if="submitError" class="mt-3 text-xs leading-relaxed text-live-400">
              {{ submitError }}
            </p>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
