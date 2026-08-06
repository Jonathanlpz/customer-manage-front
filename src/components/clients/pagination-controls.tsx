import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationControlsProps {
  page: number
  totalPages: number
  totalCount: number
  pageSize: number
  onPageChange: (nextPage: number) => void
}

export const PaginationControls = ({
  page,
  totalPages,
  totalCount,
  pageSize,
  onPageChange,
}: PaginationControlsProps) => {
  return (
    <div className="pagination-controls">
      <div>
        <p className="pagination-controls__label">Resumen</p>
        <strong>
          {totalCount} registros · página {page} de {Math.max(totalPages, 1)} · {pageSize} por vista
        </strong>
      </div>

      <div className="pagination-controls__buttons">
        <button
          className="ghost-button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          type="button"
        >
          <ChevronLeft size={16} />
          Anterior
        </button>
        <button
          className="ghost-button"
          disabled={page >= totalPages || totalPages === 0}
          onClick={() => onPageChange(page + 1)}
          type="button"
        >
          Siguiente
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  )
}
