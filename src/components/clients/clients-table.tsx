import { PencilLine, Workflow } from 'lucide-react'
import { StatusBadge } from '@/components/clients/status-badge'
import { formatDateTime, formatPhone } from '@/utils/formatters'
import type { ClientDto } from '@/types/clients'

interface ClientsTableProps {
  items: ClientDto[]
  onEdit: (id: string) => void
  onChangeStatus: (client: ClientDto) => void
}

export const ClientsTable = ({ items, onEdit, onChangeStatus }: ClientsTableProps) => {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p className="eyebrow">Sin coincidencias</p>
        <h2>No hay clientes para mostrar con el criterio actual.</h2>
        <p>Ajusta la búsqueda o crea un nuevo cliente desde la acción principal.</p>
      </div>
    )
  }

  return (
    <div className="table-card">
      <table className="clients-table">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Contacto</th>
            <th>Estado</th>
            <th>Versión</th>
            <th>Actualizado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {items.map((client) => (
            <tr key={client.id}>
              <td>
                <strong>{client.name}</strong>
                <span>{client.rfc}</span>
              </td>
              <td>
                <strong>{client.email}</strong>
                <span>{formatPhone(client.phone)}</span>
              </td>
              <td>
                <StatusBadge status={client.status} />
              </td>
              <td>
                <strong>v{client.version}</strong>
                <span>{client.allowedTransitions.length} transiciones</span>
              </td>
              <td>
                <strong>{formatDateTime(client.updatedAtUtc)}</strong>
                <span>Alta: {formatDateTime(client.createdAtUtc)}</span>
              </td>
              <td>
                <div className="table-actions">
                  <button className="ghost-button" onClick={() => onEdit(client.id)} type="button">
                    <PencilLine size={16} />
                    Editar
                  </button>
                  <button className="ghost-button" onClick={() => onChangeStatus(client)} type="button">
                    <Workflow size={16} />
                    Estado
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
