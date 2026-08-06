import { create } from 'zustand'
import { clientsApi } from '@/services/clients-api'
import { getUserFacingErrorMessage } from '@/utils/error-messages'
import type {
  ChangeStatusPayload,
  ClientDto,
  CreateClientPayload,
  UpdateClientPayload,
} from '@/types/clients'

type PanelMode = 'create' | 'edit' | 'status' | null

interface ClientsState {
  items: ClientDto[]
  page: number
  pageSize: number
  totalPages: number
  totalCount: number
  search: string
  isLoading: boolean
  isSubmitting: boolean
  isPanelLoading: boolean
  feedbackMessage: string
  errorMessage: string
  panelMode: PanelMode
  selectedClient: ClientDto | null
  setSearch: (value: string) => void
  setPage: (value: number) => void
  setPageSize: (value: number) => void
  clearFeedback: () => void
  loadClients: () => Promise<void>
  openCreatePanel: () => void
  openEditPanel: (id: string) => Promise<void>
  openStatusPanel: (client: ClientDto) => void
  closePanel: () => void
  saveClient: (payload: CreateClientPayload | UpdateClientPayload) => Promise<void>
  submitStatusChange: (payload: ChangeStatusPayload) => Promise<void>
}

export const useClientsStore = create<ClientsState>((set, get) => ({
  items: [],
  page: 1,
  pageSize: 10,
  totalPages: 0,
  totalCount: 0,
  search: '',
  isLoading: false,
  isSubmitting: false,
  isPanelLoading: false,
  feedbackMessage: '',
  errorMessage: '',
  panelMode: null,
  selectedClient: null,

  setSearch: (value) => set({ search: value, page: 1 }),
  setPage: (value) => set({ page: value }),
  setPageSize: (value) => set({ pageSize: value, page: 1 }),
  clearFeedback: () => set({ feedbackMessage: '', errorMessage: '' }),

  async loadClients() {
    const { page, pageSize, search } = get()

    set({ isLoading: true, errorMessage: '' })

    try {
      const response = await clientsApi.list({ page, pageSize, search })

      set({
        items: response.items,
        totalPages: response.totalPages,
        totalCount: response.totalCount,
        isLoading: false,
      })
    } catch (error) {
      set({
        isLoading: false,
        errorMessage: getUserFacingErrorMessage(error),
      })
    }
  },

  openCreatePanel() {
    set({
      panelMode: 'create',
      selectedClient: null,
      errorMessage: '',
      feedbackMessage: '',
    })
  },

  async openEditPanel(id) {
    set({
      panelMode: 'edit',
      isPanelLoading: true,
      selectedClient: null,
      errorMessage: '',
      feedbackMessage: '',
    })

    try {
      const client = await clientsApi.getById(id)

      set({
        selectedClient: client,
        isPanelLoading: false,
      })
    } catch (error) {
      set({
        panelMode: null,
        selectedClient: null,
        isPanelLoading: false,
        errorMessage: getUserFacingErrorMessage(error),
      })
    }
  },

  openStatusPanel(client) {
    set({
      panelMode: 'status',
      selectedClient: client,
      errorMessage: '',
      feedbackMessage: '',
    })
  },

  closePanel() {
    set({
      panelMode: null,
      selectedClient: null,
      isPanelLoading: false,
    })
  },

  async saveClient(payload) {
    const { panelMode, selectedClient } = get()

    set({ isSubmitting: true, errorMessage: '' })

    try {
      if (panelMode === 'edit' && selectedClient) {
        await clientsApi.update(selectedClient.id, payload as UpdateClientPayload)
        set({ feedbackMessage: 'Cliente actualizado correctamente.' })
      } else {
        await clientsApi.create(payload as CreateClientPayload)
        set({ feedbackMessage: 'Cliente creado correctamente.' })
      }

      set({
        isSubmitting: false,
        panelMode: null,
        selectedClient: null,
      })

      await get().loadClients()
    } catch (error) {
      set({
        isSubmitting: false,
        errorMessage: getUserFacingErrorMessage(error),
      })

      throw error
    }
  },

  async submitStatusChange(payload) {
    const { selectedClient } = get()

    if (!selectedClient) {
      return
    }

    set({ isSubmitting: true, errorMessage: '' })

    try {
      await clientsApi.changeStatus(selectedClient.id, payload)

      set({
        isSubmitting: false,
        panelMode: null,
        selectedClient: null,
        feedbackMessage: 'Estado actualizado correctamente.',
      })

      await get().loadClients()
    } catch (error) {
      set({
        isSubmitting: false,
        errorMessage: getUserFacingErrorMessage(error),
      })

      throw error
    }
  },
}))
