import { apiClient } from '@/services/api-client'
import type {
  ChangeStatusPayload,
  ClientDto,
  ClientsQuery,
  CreateClientPayload,
  PagedClientsResponse,
  UpdateClientPayload,
} from '@/types/clients'

export const clientsApi = {
  list(query: ClientsQuery) {
    return apiClient.request<PagedClientsResponse>('/api/clients', {
      method: 'GET',
      query: {
        search: query.search,
        page: query.page,
        pageSize: query.pageSize,
      },
    })
  },

  getById(id: string) {
    return apiClient.request<ClientDto>(`/api/clients/${id}`, {
      method: 'GET',
    })
  },

  create(payload: CreateClientPayload) {
    return apiClient.request<ClientDto>('/api/clients', {
      method: 'POST',
      body: payload,
    })
  },

  update(id: string, payload: UpdateClientPayload) {
    return apiClient.request<ClientDto>(`/api/clients/${id}`, {
      method: 'PUT',
      body: payload,
    })
  },

  changeStatus(id: string, payload: ChangeStatusPayload) {
    return apiClient.request<ClientDto>(`/api/clients/${id}/status`, {
      method: 'PATCH',
      body: payload,
    })
  },
}
