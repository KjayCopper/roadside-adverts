/**
 * Roadside Radio advertising rates.
 *
 * Change prices here and the campaign page follows. Amounts are in pounds
 * for the whole campaign duration.
 */
export const durations = [
  { days: 7, label: '1 week' },
  { days: 14, label: '2 weeks' },
  { days: 21, label: '3 weeks' },
  { days: 30, label: '1 month' },
  { days: 60, label: '2 months' },
  { days: 90, label: '3 months' },
]

export const advertTypes = [
  { value: 'audio', title: 'Audio', label: 'Audio adverts' },
  { value: 'banner', title: 'Banner', label: 'Website banner' },
  { value: 'both', title: 'Both', label: 'Audio + banner' },
]

export const frequencies = [1, 2, 3]

// Audio advertising: rates[plays per hour][duration index]
const audioRates = {
  1: [5, 7.5, 9, 10, 18, 25],
  2: [8, 12, 14, 16, 29, 40],
  3: [10, 15, 18, 20, 36, 50],
}

// Website banner advertising: rates[duration index]
const bannerRates = [3, 4, 4.5, 5, 9, 12]

// Combined advertising: rates[plays per hour][duration index]
const combinedRates = {
  1: [7, 10, 12, 13, 24, 34],
  2: [10, 14, 17, 20, 38, 52],
  3: [12, 17, 21, 24, 45, 62],
}

export function priceFor({ advertType, durationIndex, playsPerHour }) {
  const index = Math.max(0, Math.min(durations.length - 1, Number(durationIndex) || 0))
  if (advertType === 'banner') return bannerRates[index]
  const frequency = frequencies.includes(Number(playsPerHour)) ? Number(playsPerHour) : 1
  if (advertType === 'both') return combinedRates[frequency][index]
  return audioRates[frequency][index]
}

export function formatPrice(amount) {
  const value = Number(amount) || 0
  return `£${Number.isInteger(value) ? value : value.toFixed(2)}`
}
