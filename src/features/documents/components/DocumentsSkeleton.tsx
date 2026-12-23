const SKELETON_ROWS = [
  { nameWidth: 'w-2/5', pillWidth: 'w-20' },
  { nameWidth: 'w-1/2', pillWidth: 'w-24' },
  { nameWidth: 'w-1/3', pillWidth: 'w-16' },
  { nameWidth: 'w-3/5', pillWidth: 'w-20' },
  { nameWidth: 'w-2/5', pillWidth: 'w-24' },
  { nameWidth: 'w-1/2', pillWidth: 'w-16' },
]

export function DocumentsSkeleton() {
  return (
    <div className="mt-6 space-y-5" aria-busy="true">
      <p role="status" className="sr-only">
        Loading documents
      </p>

      <div className="solid-panel overflow-hidden rounded-panel">
        <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="bg-[var(--glass-cell-bg)] px-4 py-3">
              <div className="skeleton h-3 w-20" />
              <div className="skeleton mt-2 h-5 w-12" />
            </div>
          ))}
        </div>
      </div>

      <div className="solid-panel overflow-hidden rounded-panel">
        <div className="flex flex-col gap-4 border-b border-line p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="skeleton h-10 w-full max-w-xs rounded-control" />
          <div className="flex gap-2">
            <div className="skeleton h-10 w-16 rounded-control" />
            <div className="skeleton h-10 w-20 rounded-control" />
            <div className="skeleton hidden h-10 w-24 rounded-control sm:block" />
            <div className="skeleton hidden h-10 w-20 rounded-control sm:block" />
          </div>
        </div>

        <div className="hidden border-b border-line bg-surface-2 px-5 py-3 md:block">
          <div className="skeleton h-3.5 w-full max-w-3xl" />
        </div>

        <div className="divide-y divide-line">
          {SKELETON_ROWS.map((row, index) => (
            <div key={index} className="flex items-center gap-4 px-4 py-4 sm:px-5">
              <div className="skeleton size-10 flex-none rounded-tile" />
              <div className="min-w-0 flex-1">
                <div className={`skeleton h-4 ${row.nameWidth} min-w-28`} />
                <div className="skeleton mt-2 h-3 w-24" />
              </div>
              <div className={`skeleton h-6 flex-none rounded-full ${row.pillWidth}`} />
              <div className="skeleton hidden size-8 flex-none rounded-control sm:block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
