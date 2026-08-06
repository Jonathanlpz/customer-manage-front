const trimTrailingSlash = (value: string) => value.replace(/\/+$/, '')

export const appConfig = {
  apiBaseUrl: trimTrailingSlash(import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080'),
  apiKey: import.meta.env.VITE_API_KEY ?? 'super-secret-local-key',
}
