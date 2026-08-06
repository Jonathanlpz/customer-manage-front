export type ClientStatus = 'Active' | 'Inactive' | 'Suspended' | string

export interface ClientDto {
  id: string
  name: string
  rfc: string
  email: string
  phone?: string | null
  status: ClientStatus
  createdAtUtc: string
  updatedAtUtc: string
  version: number
  allowedTransitions: string[]
}

export interface PagedClientsResponse {
  items: ClientDto[]
  page: number
  pageSize: number
  totalPages: number
  totalCount: number
}

export interface CreateClientPayload {
  name: string
  rfc: string
  email: string
  phone?: string
}

export interface UpdateClientPayload extends CreateClientPayload {
  version: number
}

export interface ChangeStatusPayload {
  newStatus: string
  version: number
}

export interface ClientsQuery {
  search?: string
  page: number
  pageSize: number
}

export interface ApiErrorDetail {
  propertyName?: string
  errorMessage?: string
}

export interface ApiErrorPayload {
  code: string
  message: string
  traceId: string
  details?: ApiErrorDetail[]
}
