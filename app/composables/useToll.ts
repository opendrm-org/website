// Shared maths for the "toll" (per-license vendor cost) calculators.
// The slider is logarithmic: 10^4 (10k) to 10^7.75 (~56M) requests a month,
// which puts the design's default of 1.5M at ~58% of the track.
export const TOLL_LOG_MIN = 4
export const TOLL_LOG_MAX = 7.75

export function requestsFromSlider(position: number) {
  const raw = 10 ** (TOLL_LOG_MIN + (position / 100) * (TOLL_LOG_MAX - TOLL_LOG_MIN))
  // Round to two significant figures so the readout stays tidy.
  const magnitude = 10 ** Math.max(0, Math.floor(Math.log10(raw)) - 1)
  return Math.round(raw / magnitude) * magnitude
}

export function sliderFromRequests(requests: number) {
  const log = Math.log10(Math.max(requests, 10 ** TOLL_LOG_MIN))
  return ((log - TOLL_LOG_MIN) / (TOLL_LOG_MAX - TOLL_LOG_MIN)) * 100
}

export function yearlyToll(requestsPerMonth: number, ratePerLicense: number, monthlyFee: number) {
  const rate = Number.isFinite(ratePerLicense) ? ratePerLicense : 0
  const fee = Number.isFinite(monthlyFee) ? monthlyFee : 0
  return (requestsPerMonth * rate + fee) * 12
}

export const formatCount = (n: number) => new Intl.NumberFormat('en-US').format(Math.round(n))

export const formatUsd = (n: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)
