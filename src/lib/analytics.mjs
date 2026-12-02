/**
 * Steruje renderowaniem skryptów Vercel Analytics.
 * Wyłącza je wyłącznie wtedy, gdy zmienna NEXT_PUBLIC_DISABLE_ANALYTICS ma dokładnie wartość `'1'`.
 */
export function shouldRenderAnalytics(disableFlag = process.env.NEXT_PUBLIC_DISABLE_ANALYTICS) {
  return disableFlag !== '1';
}
