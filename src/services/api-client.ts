import { appConfig } from '@/services/config'
import type { ApiErrorPayload } from '@/types/clients'

export class ApiClientError extends Error {
  public readonly status: number
  public readonly payload?: ApiErrorPayload

  constructor(status: number, payload?: ApiErrorPayload) {
    super(payload?.message ?? 'Ocurrió un error inesperado al procesar la solicitud.')
    this.status = status
    this.payload = payload
  }
}

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown
  query?: Record<string, string | number | undefined>
}

const buildUrl = (path: string, query?: Record<string, string | number | undefined>) => {
  const url = new URL(`${appConfig.apiBaseUrl}${path}`)

  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        url.searchParams.set(key, String(value))
      }
    })
  }

  return url.toString()
}

export const apiClient = {
  async request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const { query, headers: userHeaders, body, method, ...rest } = options

    const hasBody = body !== undefined && body !== null
    const methodAllowsBody = !['GET', 'HEAD', 'OPTIONS'].includes((method ?? 'GET').toUpperCase())

    const requestHeaders: Record<string, string> = {
      'X-API-KEY': appConfig.apiKey,
      ...(userHeaders as Record<string, string> | undefined),
    }

    if (hasBody && methodAllowsBody) {
      requestHeaders['Content-Type'] = 'application/json'
    }

    const requestBody = hasBody && methodAllowsBody ? JSON.stringify(body) : undefined

    const response = await fetch(buildUrl(path, query), {
      ...rest,
      method,
      headers: requestHeaders,
      body: requestBody,
    })

    if (response.status === 204) {
      return undefined as T
    }

    const contentType = response.headers.get('content-type') ?? ''
    const payload = contentType.includes('application/json')
      ? ((await response.json()) as ApiErrorPayload | T)
      : undefined

    if (!response.ok) {
      throw new ApiClientError(response.status, payload as ApiErrorPayload | undefined)
    }

    return payload as T
  },
}
