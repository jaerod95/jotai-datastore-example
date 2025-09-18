export const RESET = Symbol('RESET');
// This symbol is used to refresh a singular atom, triggering a Suspense.
export const REFRESH_WITH_SUSPENSE = Symbol('REFRESH_WITH_SUSPENSE');
// This symbol is used to refresh a singular atom without triggering a Suspense.
export const REFRESH_SILENTLY = Symbol('REFRESH_SILENTLY');