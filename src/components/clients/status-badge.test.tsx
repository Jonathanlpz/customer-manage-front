import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { StatusBadge } from '@/components/clients/status-badge'

describe('StatusBadge', () => {
  it('renderiza la etiqueta traducida para estados activos', () => {
    render(<StatusBadge status="Active" />)

    expect(screen.getByText('Activo')).toBeInTheDocument()
  })

  it('muestra estados no mapeados sin romper la UI', () => {
    render(<StatusBadge status="UnderReview" />)

    expect(screen.getByText('UnderReview')).toBeInTheDocument()
  })
})
