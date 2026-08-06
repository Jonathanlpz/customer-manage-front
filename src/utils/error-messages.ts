import { ApiClientError } from '@/services/api-client'
import type { ApiErrorPayload } from '@/types/clients'

const defaultMessage = 'No fue posible completar la operación. Intenta nuevamente.'
const normalizeFieldName = (fieldName: string) =>
  fieldName.length > 1 ? `${fieldName[0].toLowerCase()}${fieldName.slice(1)}` : fieldName.toLowerCase()

export const getFieldErrors = (payload?: ApiErrorPayload) => {
  return (payload?.details ?? []).reduce<Record<string, string>>((accumulator, detail) => {
    if (detail.propertyName && detail.errorMessage) {
      accumulator[normalizeFieldName(detail.propertyName)] = detail.errorMessage
    }

    return accumulator
  }, {})
}

export const getUserFacingErrorMessage = (error: unknown) => {
  if (error instanceof ApiClientError) {
    const code = error.payload?.code

    switch (code) {
      case 'client.concurrency_conflict':
        return 'Otro operador modificó este cliente. Refresca la información antes de guardar de nuevo.'
      case 'client.duplicate_rfc':
        return 'Ya existe un cliente con ese RFC.'
      case 'client.duplicate_email':
        return 'Ya existe un cliente con ese correo electrónico.'
      case 'client.duplicate_detected':
        return 'Se detectó una colisión de duplicidad. Revisa RFC y correo antes de reenviar.'
      case 'client.status.invalid_transition':
        return error.payload?.message ?? 'La transición de estado seleccionada no está permitida.'
      case 'security.unauthorized':
        return 'La API rechazó la autenticación. Revisa la API Key del frontend.'
      case 'request.validation_error':
        return 'La API rechazó el request por datos inválidos. Corrige los campos marcados.'
      default:
        return error.payload?.message ?? defaultMessage
    }
  }

  if (error instanceof TypeError) {
    return 'No fue posible conectar con la API. Verifica que el backend esté levantado y que CORS esté configurado.'
  }

  if (error instanceof Error) {
    return error.message || defaultMessage
  }

  return defaultMessage
}
