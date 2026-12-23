export function AgentsSkeleton() {
  return (
    <div className="mt-6" aria-busy="true">
      <p role="status" className="sr-only">
        Loading agents
      </p>

      <div className="solid-panel overflow-hidden rounded-panel">
        <div className="flex flex-col gap-4 border-b border-line p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="skeleton h-10 w-full max-w-xs rounded-control" />
          <div className="flex gap-2">
            <div className="skeleton h-10 w-16 rounded-control" />
            <div className="skeleton h-10 w-20 rounded-control" />
            <div className="skeleton h-10 w-20 rounded-control" />
          </div>
        </div>

        <div className="divide-y divide-line">
          {[0, 1, 2].map((item) => (
            <div key={item} className="flex items-center gap-4 px-4 py-4 sm:px-5">
              <div className="skeleton size-10 flex-none rounded-tile" />
              <div className="min-w-0 flex-1">
                <div className="skeleton h-4 w-2/5 min-w-32" />
                <div className="skeleton mt-2 h-3 w-28" />
              </div>
              <div className="skeleton h-6 w-16 flex-none rounded-full" />
              <div className="skeleton hidden h-10 w-16 flex-none rounded-control sm:block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
