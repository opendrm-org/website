<script setup lang="ts">
const slider = ref(sliderFromRequests(1_500_000))
const requests = computed(() => requestsFromSlider(slider.value))
const rate = ref('0.0020')
const fee = ref('0')
const yearly = computed(() => yearlyToll(requests.value, Number.parseFloat(rate.value), Number.parseFloat(fee.value)))
</script>

<template>
  <section class="toll boxed" aria-labelledby="toll-title">
    <div class="inputs">
      <p class="eyebrow">The toll, calculated</p>
      <h2 id="toll-title" class="title">What does your current DRM vendor charge you?</h2>

      <div class="slider-field">
        <div class="slider-head">
          <label for="toll-requests" class="field-label">License requests per month</label>
          <output for="toll-requests" class="mono">{{ formatCount(requests) }}</output>
        </div>
        <input
          id="toll-requests"
          v-model.number="slider"
          type="range"
          min="0"
          max="100"
          step="0.5"
          class="range"
          :style="{ '--fill': `${slider}%` }"
        />
      </div>

      <div class="fields">
        <label class="field">
          <span class="field-label">Your rate per license</span>
          <span class="input-box strong">
            <input v-model="rate" type="text" inputmode="decimal" class="mono" />
            <span class="unit">USD</span>
          </span>
        </label>
        <label class="field">
          <span class="field-label">Monthly platform fee</span>
          <span class="input-box">
            <input v-model="fee" type="text" inputmode="decimal" class="mono" />
            <span class="unit">USD</span>
          </span>
        </label>
      </div>

      <p class="note">Enter the numbers from your own invoice. We don't guess vendor prices.</p>
    </div>

    <div class="results">
      <div class="result vendor">
        <span class="result-label">You pay a vendor each year</span>
        <span class="result-value struck">{{ formatUsd(yearly) }}</span>
      </div>
      <div class="result ours">
        <span class="result-label">With openDRM, per license</span>
        <span class="result-value">$0</span>
        <span class="result-note">
          You pay for the server you run it on. Today that buys software protection only (ClearKey and HLS AES-128),
          so it replaces a vendor only where that is enough. Widevine and FairPlay are planned for phase 3.
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.toll {
  display: flex;
  overflow: clip;
  border: 3px solid var(--color-ink);
  border-radius: 4px;
}

.inputs {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 20px;
  padding: 40px;
  min-width: 0;
}

.title {
  color: var(--color-ink);
  font-family: var(--font-display);
  font-size: 44px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 46px;
}

.slider-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.slider-head {
  display: flex;
  justify-content: space-between;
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

/* Range: 8px rule-grey track with an ink fill up to the thumb */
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

.fields {
  display: flex;
  gap: 16px;
}

.field {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  gap: 6px;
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

.note {
  color: var(--color-ink-muted);
  font-size: 13px;
  line-height: 19px;
}

.results {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  /* 460px at the 1280 design width; on narrower viewports (e.g. 1440 screens minus a scrollbar)
     this column gives up width first so the headline keeps its single line. */
  width: max(400px, calc(100% - 814px));
  border-left: 3px solid var(--color-ink);
}

.result {
  display: flex;
  flex: 1 1 0%;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  padding: 32px 36px;
  color: var(--color-ink);
}

.vendor {
  border-bottom: 1px solid var(--color-rule);
}

.ours {
  background: var(--color-signal);
}

.result-label {
  font-size: 13px;
  font-weight: 600;
  line-height: 16px;
}

.vendor .result-label {
  color: var(--color-ink-muted);
}

.ours .result-label {
  font-weight: 700;
}

.result-value {
  font-family: var(--font-display);
  font-size: 64px;
  font-weight: 800;
  line-height: 64px;
}

.result-value.struck {
  font-weight: 700;
  text-decoration: line-through 4px var(--color-denied);
}

.result-note {
  font-size: 13px;
  line-height: 16px;
}

@media (max-width: 1100px) {
  .toll {
    flex-direction: column;
  }

  .results {
    width: auto;
    border-left: 0;
    border-top: 3px solid var(--color-ink);
  }
}
</style>
