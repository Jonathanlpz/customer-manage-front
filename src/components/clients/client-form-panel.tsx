import { useEffect } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { X } from 'lucide-react'
import { ApiClientError } from '@/services/api-client'
import { getFieldErrors } from '@/utils/error-messages'
import { formatDateTime } from '@/utils/formatters'
import type {
  ClientDto,
  CreateClientPayload,
  UpdateClientPayload,
} from '@/types/clients'

const clientSchema = z.object({
  name: z.string().trim().min(3, 'El nombre debe tener al menos 3 caracteres.').max(120),
  rfc: z.string().trim().min(12, 'Captura un RFC válido.').max(13),
  email: z.string().trim().email('Captura un correo válido.'),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((value) => !value || /^\+?[0-9]{7,15}$/.test(value), 'Captura un teléfono válido.'),
})

type ClientFormValues = z.infer<typeof clientSchema>

interface ClientFormPanelProps {
  mode: 'create' | 'edit'
  client: ClientDto | null
  isBusy: boolean
  isLoading: boolean
  onClose: () => void
  onSubmit: (payload: CreateClientPayload | UpdateClientPayload) => Promise<void>
}

export const ClientFormPanel = ({
  mode,
  client,
  isBusy,
  isLoading,
  onClose,
  onSubmit,
}: ClientFormPanelProps) => {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ClientFormValues>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      name: '',
      rfc: '',
      email: '',
      phone: '',
    },
  })

  useEffect(() => {
    reset({
      name: client?.name ?? '',
      rfc: client?.rfc ?? '',
      email: client?.email ?? '',
      phone: client?.phone ?? '',
    })
  }, [client, reset])

  const submit = handleSubmit(async (values) => {
    try {
      if (mode === 'edit' && client) {
        await onSubmit({
          ...values,
          phone: values.phone || undefined,
          version: client.version,
        } as UpdateClientPayload)
      } else {
        await onSubmit({
          ...values,
          phone: values.phone || undefined,
        } as CreateClientPayload)
      }
    } catch (error) {
      if (error instanceof ApiClientError) {
        const fieldErrors = getFieldErrors(error.payload)

        Object.entries(fieldErrors).forEach(([field, message]) => {
          setError(field as keyof ClientFormValues, { message, type: 'server' })
        })
      }
    }
  })

  return (
    <section className="panel-card">
      <div className="panel-card__header">
        <div>
          <p className="eyebrow">{mode === 'create' ? 'Alta de cliente' : 'Edición de cliente'}</p>
          <h2>{mode === 'create' ? 'Registrar un nuevo cliente' : 'Editar información vigente'}</h2>
        </div>
        <button aria-label="Cerrar formulario" className="icon-button" onClick={onClose} type="button">
          <X size={18} />
        </button>
      </div>

      {mode === 'edit' && client ? (
        <div className="panel-card__meta">
          <span>Versión activa: v{client.version}</span>
          <span>Última actualización: {formatDateTime(client.updatedAtUtc)}</span>
        </div>
      ) : null}

      {isLoading ? <p className="panel-card__hint">Cargando detalle del cliente...</p> : null}

      <form className="form-grid" onSubmit={submit}>
        <label>
          <span>Nombre</span>
          <input {...register('name')} placeholder="Nombre completo" />
          <small>{errors.name?.message}</small>
        </label>

        <label>
          <span>RFC</span>
          <input {...register('rfc')} placeholder="ABCD010203EF1" />
          <small>{errors.rfc?.message}</small>
        </label>

        <label>
          <span>Correo electrónico</span>
          <input {...register('email')} placeholder="operador@empresa.com" type="email" />
          <small>{errors.email?.message}</small>
        </label>

        <label>
          <span>Teléfono</span>
          <input {...register('phone')} placeholder="+525512345678" />
          <small>{errors.phone?.message}</small>
        </label>

        <div className="form-grid__actions">
          <button className="ghost-button" onClick={onClose} type="button">
            Cancelar
          </button>
          <button className="primary-button" disabled={isBusy || isLoading} type="submit">
            {isBusy ? 'Guardando...' : mode === 'create' ? 'Crear cliente' : 'Guardar cambios'}
          </button>
        </div>
      </form>
    </section>
  )
}
