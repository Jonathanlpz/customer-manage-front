import { Plus, RefreshCcw, Search, SlidersHorizontal } from 'lucide-react'

interface ClientsToolbarProps {
  search: string
  pageSize: number
  isBusy: boolean
  onSearchChange: (value: string) => void
  onSearchSubmit: () => void
  onReset: () => void
  onCreate: () => void
  onRefresh: () => void
  onPageSizeChange: (value: number) => void
}

export const ClientsToolbar = ({
  search,
  pageSize,
  isBusy,
  onSearchChange,
  onSearchSubmit,
  onReset,
  onCreate,
  onRefresh,
  onPageSizeChange,
}: ClientsToolbarProps) => {
  return (
    <section className="toolbar-card">
      <div className="toolbar-card__copy">
        <span className="eyebrow">Mantenimiento de clientes</span>
        <h1>Operación segura.</h1>
        <p>
          Busca por nombre, RFC o correo, crea nuevos clientes y ejecuta cambios de estado sin
          salir de la consola operativa.
        </p>
      </div>

      <div className="toolbar-card__actions">
        <button className="ghost-button" onClick={onRefresh} type="button">
          <RefreshCcw size={16} />
          Recargar
        </button>
        <button className="primary-button" onClick={onCreate} type="button">
          <Plus size={16} />
          Nuevo cliente
        </button>
      </div>

      <div className="toolbar-filters">
        <label className="search-field">
          <Search size={18} />
          <input
            aria-label="Buscar clientes"
            onChange={(event) => onSearchChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                onSearchSubmit()
              }
            }}
            placeholder="Buscar por nombre, RFC o correo"
            value={search}
          />
        </label>

        <label className="select-field">
          <SlidersHorizontal size={16} />
          <span>Filas</span>
          <select
            aria-label="Tamaño de página"
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            value={pageSize}
          >
            {[10, 20, 50].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </label>

        <button className="secondary-button" disabled={isBusy} onClick={onSearchSubmit} type="button">
          Buscar
        </button>
        <button className="ghost-button" onClick={onReset} type="button">
          Limpiar
        </button>
      </div>
    </section>
  )
}
