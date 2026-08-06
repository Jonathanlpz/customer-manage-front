import { AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react'
import clsx from 'clsx'

interface InlineNoticeProps {
  tone: 'success' | 'error' | 'info'
  title: string
  description: string
}

const icons = {
  success: CheckCircle2,
  error: AlertTriangle,
  info: ShieldAlert,
}

export const InlineNotice = ({ tone, title, description }: InlineNoticeProps) => {
  const Icon = icons[tone]

  return (
    <div className={clsx('inline-notice', `inline-notice--${tone}`)}>
      <Icon size={18} />
      <div>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
    </div>
  )
}
