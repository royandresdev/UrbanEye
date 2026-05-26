import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ReportPanelHeader } from '../components/ReportPanelHeader'
import { CitizenStatsPanel } from '../components/CitizenStatsPanel'
import { ReportsList } from '../components/ReportsList'
import { ReportsMapPanel } from '../components/ReportsMapPanel'
import { UserSidebar } from '../components/UserSidebar'
import { categoryLabel, statusMarkerColor } from '../reportsUiConstants'
import { useReportsDashboardState } from '../useReportsDashboardState'
import { MdAddCircleOutline } from 'react-icons/md'

export function CitizenReportsPage() {
  const [showCitizenMap, setShowCitizenMap] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const {
    isLoading,
    isError,
    center,
    filteredReports,
    citizenRecentReports,
    citizenSummary,
    handleStatusChange,
    handleTakeReport,
    handleStartReport,
    handleResolveReport,
    handleVoteReport,
    isUpdatePendingForReport,
    isVotePendingForReport,
  } = useReportsDashboardState()

  return (
    <main className="min-h-screen bg-base md:flex">
      <UserSidebar
        isOpen={isSidebarOpen}
        onClose={() => {
          setIsSidebarOpen(false)
        }}
        roleLabel="Ciudadano"
      />

      <div className="flex-1 mx-auto w-full max-w-md md:max-w-5xl lg:max-w-7xl p-4 text-fg-primary md:px-6 lg:px-8">
        <ReportPanelHeader
          onOpenSidebar={() => {
            setIsSidebarOpen(true)
          }}
          roleUser="Ciudadano"
        />

        <CitizenStatsPanel
          newReportsCount={citizenSummary.newReports}
          inProgressReportsCount={citizenSummary.inProgressReports}
          resolvedReportsCount={citizenSummary.resolvedReports}
        />

        {/* Botón visible solo en móviles */}
        <Link
          to="/reports/new"
          className="text-lg btn-primary mb-6 inline-flex w-full items-center justify-center gap-2 md:hidden"
        >
          <span aria-hidden>
            <MdAddCircleOutline />
          </span>
          Reportar Problema
        </Link>

        <div className="md:grid md:grid-cols-3 md:gap-6 lg:gap-8 mt-6">
          {/* Columna Principal (Listado de Reportes) */}
          <section className="md:col-span-2">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-fg-primary">Reportes Recientes</h2>
              <button
                type="button"
                onClick={() => {
                  setShowCitizenMap((current) => !current)
                }}
                className="font-medium text-accent-500 md:hidden"
              >
                {showCitizenMap ? 'Ocultar mapa' : 'Ver Mapa'}
              </button>
            </div>

            {/* Mapa móvil: visible según el toggle */}
            {showCitizenMap ? (
              <div className="mb-4 md:hidden">
                <ReportsMapPanel
                  center={center}
                  reports={filteredReports}
                  categoryLabel={categoryLabel}
                  statusMarkerColor={statusMarkerColor}
                />
              </div>
            ) : null}

            <ReportsList
              reports={citizenRecentReports}
              isLoading={isLoading}
              isError={isError}
              isAuthority={false}
              emptyMessage="No hay reportes recientes para mostrar."
              loadingClassName="text-sm text-fg-secondary"
              errorClassName="text-sm text-error"
              emptyClassName="rounded-xl border border-field-border-secondary bg-field-bg-secondary p-4 text-sm text-fg-secondary"
              onStatusChange={handleStatusChange}
              onTake={handleTakeReport}
              onStart={handleStartReport}
              onResolve={handleResolveReport}
              onVote={handleVoteReport}
              isUpdatePendingForReport={isUpdatePendingForReport}
              isVotePendingForReport={isVotePendingForReport}
            />
          </section>

          {/* Columna Lateral (Sidebar en Desktop) */}
          <aside className="mt-6 md:mt-0 md:col-span-1 space-y-6">
            {/* Botón visible solo en pantallas grandes */}
            <Link
              to="/reports/new"
              className="text-lg btn-primary w-full items-center justify-center gap-2 hidden md:inline-flex"
            >
              <span aria-hidden>
                <MdAddCircleOutline />
              </span>
              Reportar Problema
            </Link>

            {/* Mapa fijo en Desktop */}
            <div className="hidden md:block">
              <ReportsMapPanel
                center={center}
                reports={filteredReports}
                categoryLabel={categoryLabel}
                statusMarkerColor={statusMarkerColor}
              />
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
