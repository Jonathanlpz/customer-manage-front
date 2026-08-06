import clsx from 'clsx'
import type { ClientStatus } from '@/types/clients'
import { formatStatusLabel, getStatusTone } from '@/utils/formatters'

interface StatusBadgeProps {
  status: ClientStatus
}

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const tone = getStatusTone(status)

  return (
    <span className={clsx('status-badge', `status-badge--${tone}`)}>
      {formatStatusLabel(status)}
    </span>
  )
}
