import type { ClientStatus } from '@/types/clients'

export const formatDateTime = (value?: string) => {
  if (!value) {
    return 'Sin dato'
  }

  return new Intl.DateTimeFormat('es-MX', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

export const formatPhone = (value?: string | null) => value || 'No capturado'

export const formatStatusLabel = (status: ClientStatus) => {
  const dictionary: Record<string, string> = {
    Active: 'Activo',
    Inactive: 'Inactivo',
    Suspended: 'Suspendido',
  }

  return dictionary[status] ?? status
}

export const getStatusTone = (status: ClientStatus) => {
  switch (status) {
    case 'Active':
      return 'success'
    case 'Inactive':
      return 'muted'
    case 'Suspended':
      return 'warning'
    default:
      return 'neutral'
  }
}
