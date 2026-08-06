import { useEffect, useMemo, useState } from 'react'
import { Activity, DatabaseZap, Shield } from 'lucide-react'
import { AppShell } from '@/components/layout/app-shell'
import { InlineNotice } from '@/components/feedback/inline-notice'
import { LoadingSkeleton } from '@/components/feedback/loading-skeleton'
import { ClientFormPanel } from '@/components/clients/client-form-panel'
import { ClientsTable } from '@/components/clients/clients-table'
import { ClientsToolbar } from '@/components/clients/clients-toolbar'
import { PaginationControls } from '@/components/clients/pagination-controls'
import { StatusChangePanel } from '@/components/clients/status-change-panel'
import { useClientsStore } from '@/store/use-clients-store'

export const ClientsPage = () => {
  const {
    items,
    page,
    pageSize,
    totalPages,
    totalCount,
    search,
    isLoading,
    isSubmitting,
    isPanelLoading,
    feedbackMessage,
    errorMessage,
    panelMode,
    selectedClient,
    setSearch,
    setPage,
    setPageSize,
    clearFeedback,
    loadClients,
    openCreatePanel,
    openEditPanel,
    openStatusPanel,
    closePanel,
    saveClient,
    submitStatusChange,
  } = useClientsStore()

  const [draftSearch, setDraftSearch] = useState(search)

  useEffect(() => {
    void loadClients()
  }, [loadClients, page, pageSize, search])

  useEffect(() => {
    setDraftSearch(search)
  }, [search])

  const sidebar = useMemo(() => {
    if (panelMode === 'create' || panelMode === 'edit') {
      return (
        <ClientFormPanel
          client={selectedClient}
          isBusy={isSubmitting}
          isLoading={isPanelLoading}
          mode={panelMode}
          onClose={closePanel}
          onSubmit={saveClient}
        />
      )
    }

    if (panelMode === 'status' && selectedClient) {
      return (
        <StatusChangePanel
          client={selectedClient}
          isBusy={isSubmitting}
          onClose={closePanel}
          onSubmit={(newStatus) =>
            submitStatusChange({ newStatus, version: selectedClient.version })
          }
        />
      )
    }

    return (
      <section className="insight-card">
        <p className="eyebrow">Centro de control</p>
        <h2>Realiza tus operaciones en esta area.</h2>
        <ul>
          <li>
            <Shield size={16} />
            Autenticación por API Key y errores controlados.
          </li>
          <li>
            <DatabaseZap size={16} />
            El cambio de estado usa solo transiciones permitidas por la API.
          </li>
        </ul>
      </section>
    )
  }, [
    closePanel,
    isPanelLoading,
    isSubmitting,
    panelMode,
    saveClient,
    selectedClient,
    submitStatusChange,
  ])

  return (
    <AppShell
      header={
        <ClientsToolbar
          isBusy={isLoading}
          onCreate={openCreatePanel}
          onPageSizeChange={setPageSize}
          onRefresh={() => void loadClients()}
          onReset={() => {
            setDraftSearch('')
            setSearch('')
          }}
          onSearchChange={setDraftSearch}
          onSearchSubmit={() => setSearch(draftSearch.trim())}
          pageSize={pageSize}
          search={draftSearch}
        />
      }
      sidebar={sidebar}
    >
      {feedbackMessage ? (
        <InlineNotice description={feedbackMessage} title="Operación exitosa" tone="success" />
      ) : null}
      {errorMessage ? (
        <InlineNotice description={errorMessage} title="Atención operativa" tone="error" />
      ) : null}

      <div className="clients-overview">
        <div>
          <p className="eyebrow">Estado del tablero</p>
          <h2>{totalCount} clientes disponibles en la consulta actual</h2>
        </div>
        <button className="ghost-button" onClick={clearFeedback} type="button">
          Limpiar mensajes
        </button>
      </div>

      {isLoading ? (
        <LoadingSkeleton />
      ) : (
        <>
          <ClientsTable
            items={items}
            onChangeStatus={(client) => openStatusPanel(client)}
            onEdit={(id) => void openEditPanel(id)}
          />
          <PaginationControls
            onPageChange={setPage}
            page={page}
            pageSize={pageSize}
            totalCount={totalCount}
            totalPages={totalPages}
          />
        </>
      )}
    </AppShell>
  )
}
