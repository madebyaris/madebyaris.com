/**
 * Remembers the page a visitor arrived on, for this tab only, so a contact form
 * message can say which page brought it in. No cookie, no identifier, and it is
 * only sent if the visitor submits the form.
 */
const KEY = 'mba:first-page'

export function rememberFirstPage() {
  try {
    if (sessionStorage.getItem(KEY)) return
    const from = document.referrer ? new URL(document.referrer).hostname : ''
    const external = from && from !== window.location.hostname ? ` (from ${from})` : ''
    sessionStorage.setItem(KEY, `${window.location.pathname}${external}`)
  } catch {
    // Storage can be blocked. The form works without it.
  }
}

export function readFirstPage(): string {
  try {
    return sessionStorage.getItem(KEY) ?? ''
  } catch {
    return ''
  }
}
