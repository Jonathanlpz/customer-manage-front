import { useState } from 'react'
import { RefreshCw, ShieldCheck, X } from 'lucide-react'
import { formatStatusLabel } from '@/utils/formatters'
import type { ClientDto } from '@/types/clients'

interface StatusChangePanelProps {
  client: ClientDto
  isBusy: boolean
  onClose: () => void
  onSubmit: (newStatus: string) => Promise<void>
}

export const StatusChangePanel = ({
  client,
  isBusy,
  onClose,
  onSubmit,
}: StatusChangePanelProps) => {
  const [nextStatus, setNextStatus] = useState(client.allowedTransitions[0] ?? '')

  return (
    <section className="panel-card">
      <div className="panel-card__header">
        <div>
          <p className="eyebrow">Cambio de estado</p>
          <h2>Aplicar transición permitida</h2>
        </div>
        <button aria-label="Cerrar cambio de estado" className="icon-button" onClick={onClose} type="button">
          <X size={18} />
        </button>
      </div>

      <div className="status-panel__summary">
        <div>
          <strong>{client.name}</strong>
          <p>{client.rfc}</p>
        </div>
        <span className="status-panel__current">
          <ShieldCheck size={16} />
          Estado actual: {formatStatusLabel(client.status)}
        </span>
      </div>

      <label className="status-panel__select">
        <span>Siguiente estado</span>
        <select onChange={(event) => setNextStatus(event.target.value)} value={nextStatus}>
          {client.allowedTransitions.map((status) => (
            <option key={status} value={status}>
              {formatStatusLabel(status)}
            </option>
          ))}
        </select>
      </label>

      <p className="panel-card__hint">
        La API valida las reglas de transición. La UI muestra únicamente los estados permitidos para
        disminuir errores operativos.
      </p>

      <div className="form-grid__actions">
        <button className="ghost-button" onClick={onClose} type="button">
          Cancelar
        </button>
        <button
          className="primary-button"
          disabled={isBusy || !nextStatus}
          onClick={() => onSubmit(nextStatus)}
          type="button"
        >
          <RefreshCw size={16} />
          {isBusy ? 'Actualizando...' : 'Cambiar estado'}
        </button>
      </div>
    </section>
  )
}
