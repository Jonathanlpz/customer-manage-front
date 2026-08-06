import type { PropsWithChildren, ReactNode } from 'react'

interface AppShellProps extends PropsWithChildren {
  header: ReactNode
  sidebar?: ReactNode
}

export const AppShell = ({ header, sidebar, children }: AppShellProps) => {
  return (
    <div className="app-shell">
      <div className="app-shell__backdrop" />
      <div className="app-shell__container">
        <header className="app-shell__header">{header}</header>
        <main className="app-shell__content">
          <section className="app-shell__main">{children}</section>
          {sidebar ? <aside className="app-shell__sidebar">{sidebar}</aside> : null}
        </main>
      </div>
    </div>
  )
}
