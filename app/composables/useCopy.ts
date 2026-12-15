// Copy text to the clipboard and expose a short-lived "copied" flag for UI feedback.
export function useCopy(resetAfter = 1600) {
  const copied = ref(false)
  let timer: ReturnType<typeof setTimeout> | undefined

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      copied.value = true
      clearTimeout(timer)
      timer = setTimeout(() => (copied.value = false), resetAfter)
    } catch {
      copied.value = false
    }
  }

  return { copied, copy }
}
