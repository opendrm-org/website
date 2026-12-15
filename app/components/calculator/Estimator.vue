<script setup lang="ts">
// Cost calculator: the input/result box, the growth chart and the fine print share this state,
// so they live in one component that renders three sibling sections.
//
// Maths
//   license requests / month = viewers × plays per viewer
//   vendor / year            = (requests × price per license + platform fee + viewers × price per device) × 12
//   openDRM / year           = (servers + ops hours × hourly rate) × 12
//   you keep / year          = vendor − openDRM
// Design defaults: 50,000 × 30 = 1,500,000 requests → $36,000 vendor, $480 + $1,920 = $2,400 openDRM, $33,600 kept (93% less).

// Viewers slider is logarithmic: 10^3 (1k) to 10^7.25 (~17.8M), which puts the default 50,000 at the design's 40% fill.
const VIEWERS_LOG_MIN = 3
const VIEWERS_LOG_MAX = 7.25

function viewersFromSlider(position: number) {
  const raw = 10 ** (VIEWERS_LOG_MIN + (position / 100) * (VIEWERS_LOG_MAX - VIEWERS_LOG_MIN))
  const magnitude = 10 ** Math.max(0, Math.floor(Math.log10(raw)) - 1)
  return Math.round(raw / magnitude) * magnitude
}

function sliderFromViewers(viewers: number) {
  const log = Math.log10(Math.min(Math.max(viewers, 10 ** VIEWERS_LOG_MIN), 10 ** VIEWERS_LOG_MAX))
  return ((log - VIEWERS_LOG_MIN) / (VIEWERS_LOG_MAX - VIEWERS_LOG_MIN)) * 100
}

const num = (value: string) => {
  const n = Number.parseFloat(value)
  return Number.isFinite(n) ? n : 0
}

// "50k", "1.2M"
function compact(n: number) {
  const trim = (x: number) => String(Math.round(x * 10) / 10)
  if (n >= 1_000_000) return `${trim(n / 1_000_000)}M`
  if (n >= 1_000) return `${trim(n / 1_000)}k`
  return String(n)
}

// Inputs (initialised from the query string so a shared estimate opens with its numbers)
const route = useRoute()
const q = (key: string, fallback: string) => {
  const v = route.query[key]
  return typeof v === 'string' && v !== '' && Number.isFinite(Number.parseFloat(v)) ? v : fallback
}

const viewers = ref(Math.max(0, Math.round(num(q('viewers', '50000')))))
const plays = ref(Math.min(100, Math.max(0, Math.round(num(q('plays', '30'))))))
const viewersSlider = computed({
  get: () => sliderFromViewers(viewers.value),
  set: (position: number) => (viewers.value = viewersFromSlider(position)),
})

const vendorFields = reactive([
  { key: 'rate', label: 'Price per license', value: q('rate', '0.0020'), unit: 'USD' },
  { key: 'fee', label: 'Monthly platform fee', value: q('fee', '0'), unit: 'USD' },
  { key: 'device', label: 'Price per device', value: q('device', '0'), unit: 'USD' },
])

const selfHostFields = reactive([
  { key: 'servers', label: 'Servers per month', value: q('servers', '40'), unit: 'USD' },
  { key: 'ops', label: 'Ops hours per month', value: q('ops', '4'), unit: 'hours' },
  { key: 'hourly', label: 'Hourly rate', value: q('hourly', '40'), unit: 'USD' },
])

const rate = computed(() => num(vendorFields[0]!.value))
const fee = computed(() => num(vendorFields[1]!.value))
const perDevice = computed(() => num(vendorFields[2]!.value))
const servers = computed(() => num(selfHostFields[0]!.value))
const opsHours = computed(() => num(selfHostFields[1]!.value))
const hourly = computed(() => num(selfHostFields[2]!.value))

// Results
const requests = computed(() => viewers.value * plays.value)

function vendorYearly(audience: number) {
  return yearlyToll(audience * plays.value, rate.value, fee.value + audience * perDevice.value)
}

const vendor = computed(() => vendorYearly(viewers.value))
const serversYearly = computed(() => servers.value * 12)
const opsYearly = computed(() => opsHours.value * hourly.value * 12)
const ours = computed(() => serversYearly.value + opsYearly.value)
const kept = computed(() => vendor.value - ours.value)
const percentLess = computed(() => (vendor.value > 0 ? Math.max(0, Math.round((kept.value / vendor.value) * 100)) : 0))

// Growth chart: the vendor bill at 1×, 2×, 4× and 8× today's audience; openDRM stays flat.
const chartGroups = computed(() => {
  const points = [1, 2, 4, 8].map((m) => {
    const audience = viewers.value * m
    return {
      label: m === 1 ? `${compact(audience)} viewers` : compact(audience),
      vendor: vendorYearly(audience),
      ours: ours.value,
    }
  })
  const max = Math.max(1, ...points.flatMap((p) => [p.vendor, p.ours]))
  return points.map((p) => ({ ...p, vendorPct: (p.vendor / max) * 100, oursPct: (p.ours / max) * 100 }))
})

// Share: copy a link that reopens the calculator with these inputs.
const { copied, copy } = useCopy()
function share() {
  const params = new URLSearchParams({ viewers: String(viewers.value), plays: String(plays.value) })
  for (const f of [...vendorFields, ...selfHostFields]) params.set(f.key, f.value)
  copy(`${window.location.origin}${route.path}?${params}`)
}
</script>

<template>
  <section class="calc boxed" aria-label="Cost calculator">
    <div class="inputs">
      <h2 class="group-title">Your audience</h2>

      <div class="slider-field">
        <div class="slider-head">
          <label for="calc-viewers" class="field-label">Monthly active viewers</label>
          <output for="calc-viewers" class="mono">{{ formatCount(viewers) }}</output>
        </div>
        <input
          id="calc-viewers"
          v-model.number="viewersSlider"
          type="range"
          min="0"
          max="100"
          step="any"
          class="range"
          :style="{ '--fill': `${viewersSlider}%` }"
        />
      </div>

      <div class="slider-field">
        <div class="slider-head">
          <label for="calc-plays" class="field-label">Plays per viewer per month</label>
          <output for="calc-plays" class="mono">{{ formatCount(plays) }}</output>
        </div>
        <input
          id="calc-plays"
          v-model.number="plays"
          type="range"
          min="0"
          max="100"
          step="1"
          class="range"
          :style="{ '--fill': `${plays}%` }"
        />
      </div>

      <div class="requests">
        <span class="requests-label">License requests per month</span>
        <output class="requests-value">{{ formatCount(requests) }}</output>
      </div>

      <h2 class="group-title ruled">Your current vendor</h2>
      <div class="fields">
        <label v-for="(f, i) in vendorFields" :key="f.key" class="field">
          <span class="field-label">{{ f.label }}</span>
          <span class="input-box" :class="{ strong: i === 0 }">
            <input v-model="f.value" type="text" inputmode="decimal" class="mono" />
            <span class="unit">{{ f.unit }}</span>
          </span>
        </label>
      </div>

      <h2 class="group-title ruled">Running openDRM yourself</h2>
      <div class="fields">
        <label v-for="f in selfHostFields" :key="f.key" class="field">
          <span class="field-label">{{ f.label }}</span>
          <span class="input-box">
            <input v-model="f.value" type="text" inputmode="decimal" class="mono" />
            <span class="unit">{{ f.unit }}</span>
          </span>
        </label>
      </div>
    </div>

    <div class="results">
      <div class="result">
        <span class="result-label">Vendor, per year</span>
        <span class="result-value struck">{{ formatUsd(vendor) }}</span>
      </div>
      <div class="result">
        <span class="result-label">openDRM, per year</span>
        <span class="result-value">{{ formatUsd(ours) }}</span>
        <span class="breakdown">{{ formatUsd(serversYearly) }} servers + {{ formatUsd(opsYearly) }} ops time</span>
      </div>
      <div class="result kept">
        <span class="result-label">You keep, per year</span>
        <span class="result-value big">{{ formatUsd(kept) }}</span>
        <span class="kept-note">{{ percentLess }}% less. And no license fees that grow with your audience.</span>
        <span class="kept-caveat">
          Today openDRM gives software protection only (ClearKey and HLS AES-128), so it can replace a vendor only where
          that is acceptable for your content. Widevine and FairPlay are planned · phase 3.
        </span>
      </div>
    </div>
  </section>

  <CalculatorGrowthChart :groups="chartGroups" />

  <section class="calc-fine section">
    <p class="fine-text">
      Not included above: your CDN bill, which you pay either way, and, once FairPlay support arrives
      (planned · phase 3), Apple Developer Program membership at US$99 a year. Google charges no fee for Widevine
      credentials.
    </p>
    <button type="button" class="share" @click="share">Share this estimate</button>
    <!-- Screen-reader confirmation only; the design has no visible "copied" state. -->
    <span class="visually-hidden" aria-live="polite">{{ copied ? 'Link copied' : '' }}</span>
  </section>
</template>

<style scoped>
.calc {
  display: flex;
  overflow: clip;
  border: 3px solid var(--color-ink);
  border-radius: 4px;
}

.inputs {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 28px;
  padding: 40px;
  min-width: 0;
}

.group-title {
  color: var(--color-ink);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 16px;
  text-transform: uppercase;
}

.group-title.ruled {
  padding-top: 8px;
  border-top: 1px solid var(--color-rule);
}

.slider-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.slider-head {
  display: flex;
  justify-content: space-between;
  gap: 16px;
}

.field-label {
  color: var(--color-ink);
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

.mono {
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 14px;
  line-height: 18px;
}

/* Range: 8px rule-grey track with an ink fill up to the thumb (thumb as on the home teaser) */
.range {
  width: 100%;
  height: 8px;
  margin: 0;
  appearance: none;
  border-radius: 999px;
  background: linear-gradient(to right, var(--color-ink) var(--fill), var(--color-rule) var(--fill));
  cursor: pointer;
}

.range::-webkit-slider-thumb {
  width: 16px;
  height: 16px;
  appearance: none;
  border: 3px solid var(--color-ink);
  border-radius: 999px;
  background: var(--color-signal);
}

.range::-moz-range-thumb {
  width: 10px;
  height: 10px;
  border: 3px solid var(--color-ink);
  border-radius: 999px;
  background: var(--color-signal);
}

.requests {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 14px;
  background: var(--color-panel);
}

.requests-label {
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 18px;
}

.requests-value {
  color: var(--color-ink);
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 600;
  line-height: 18px;
}

.fields {
  display: flex;
  gap: 16px;
}

.field {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.input-box {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 40px;
  padding-inline: 12px;
  border: 1px solid var(--color-rule);
  border-radius: 2px;
}

.input-box.strong,
.input-box:focus-within {
  border-color: var(--color-ink);
}

.input-box input {
  width: 100%;
  min-width: 0;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
}

.unit {
  flex-shrink: 0;
  color: var(--color-ink-muted);
  font-size: 13px;
  line-height: 16px;
}

.results {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 480px;
  border-left: 3px solid var(--color-ink);
}

.result {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 32px 36px;
  border-bottom: 1px solid var(--color-rule);
  color: var(--color-ink);
}

.result-label {
  color: var(--color-ink-muted);
  font-size: 13px;
  font-weight: 600;
  line-height: 16px;
}

.result-value {
  font-family: var(--font-display);
  font-size: 60px;
  font-weight: 700;
  line-height: 60px;
}

.result-value.struck {
  text-decoration: line-through 4px var(--color-denied);
}

.breakdown {
  color: var(--color-ink-muted);
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 16px;
}

.kept {
  flex: 1 1 0%;
  justify-content: center;
  border-bottom: 0;
  background: var(--color-signal);
}

.kept .result-label {
  color: var(--color-ink);
  font-weight: 700;
}

.result-value.big {
  font-size: 76px;
  font-weight: 800;
  line-height: 76px;
}

.kept-note {
  font-size: 14px;
  line-height: 18px;
}

.kept-caveat {
  margin-top: 6px;
  font-size: 13px;
  line-height: 18px;
}

.calc-fine {
  display: flex;
  align-items: center;
  gap: 40px;
  padding-top: 24px;
  padding-bottom: 96px;
}

.fine-text {
  flex: 1 1 0%;
  color: var(--color-ink-muted);
  font-size: 14px;
  line-height: 21px;
}

.share {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  height: 44px;
  padding-inline: 18px;
  border: 2px solid var(--color-ink);
  border-radius: 2px;
  color: var(--color-ink);
  font-size: 15px;
  font-weight: 700;
  line-height: 18px;
  white-space: nowrap;
}

.share:hover {
  background: var(--color-ink);
  color: #FFFFFF;
}

@media (max-width: 1100px) {
  .calc {
    flex-direction: column;
  }

  .results {
    width: auto;
    border-left: 0;
    border-top: 3px solid var(--color-ink);
  }
}

@media (max-width: 720px) {
  .fields,
  .calc-fine {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
