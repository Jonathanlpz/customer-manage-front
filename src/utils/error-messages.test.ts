import { describe, expect, it } from 'vitest'
import { ApiClientError } from '@/services/api-client'
import { getFieldErrors, getUserFacingErrorMessage } from '@/utils/error-messages'

describe('getUserFacingErrorMessage', () => {
  it('traduce conflictos de concurrencia a un mensaje accionable', () => {
    const error = new ApiClientError(409, {
      code: 'client.concurrency_conflict',
      message: 'conflict',
      traceId: 'abc',
    })

    expect(getUserFacingErrorMessage(error)).toContain('Otro operador modificó este cliente')
  })

  it('mantiene el mensaje de transición inválida cuando la API lo provee', () => {
    const error = new ApiClientError(422, {
      code: 'client.status.invalid_transition',
      message: 'La transición no está permitida.',
      traceId: 'abc',
    })

    expect(getUserFacingErrorMessage(error)).toBe('La transición no está permitida.')
  })

  it('traduce fallos de red a un mensaje útil para operación', () => {
    expect(getUserFacingErrorMessage(new TypeError('Failed to fetch'))).toContain(
      'No fue posible conectar con la API',
    )
  })
})

describe('getFieldErrors', () => {
  it('convierte detalles de validación en un diccionario consumible por formularios', () => {
    const fieldErrors = getFieldErrors({
      code: 'request.validation_error',
      message: 'validation',
      traceId: 'abc',
      details: [
        { propertyName: 'Email', errorMessage: 'Correo inválido' },
        { propertyName: 'Rfc', errorMessage: 'RFC inválido' },
      ],
    })

    expect(fieldErrors).toEqual({
      email: 'Correo inválido',
      rfc: 'RFC inválido',
    })
  })
})
