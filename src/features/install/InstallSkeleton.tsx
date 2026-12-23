export function InstallSkeleton() {
  return (
    <div className="mt-6 grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,380px)]" aria-busy="true">
      <p role="status" className="sr-only">
        Loading install settings
      </p>

      <div className="space-y-5">
        <div className="solid-panel overflow-hidden rounded-panel">
          <div className="flex flex-col gap-4 border-b border-line px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5">
            <div>
              <div className="skeleton h-5 w-36" />
              <div className="skeleton mt-2.5 h-3.5 w-72 max-w-full" />
            </div>
            <div className="skeleton h-10 w-full rounded-control sm:w-36" />
          </div>
          <div className="px-5 py-5 sm:px-6 sm:py-6">
            <div className="skeleton h-12 w-full rounded-control" />
            <div className="skeleton mt-3.5 h-3 w-3/4 max-w-md" />
          </div>
        </div>
        <div className="solid-panel overflow-hidden rounded-panel">
          <div className="border-b border-line px-5 py-4 sm:px-6">
            <div className="skeleton h-5 w-28" />
          </div>
          <div className="space-y-4 p-5 sm:p-6">
            {[0, 1, 2].map((item) => (
              <div key={item} className="flex items-start gap-4">
                <div className="skeleton size-7 flex-none rounded-tile" />
                <div className="flex-1">
                  <div className="skeleton h-3.5 w-2/5 min-w-28" />
                  <div className="skeleton mt-2 h-3 w-4/5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {[0, 1].map((panel) => (
          <div key={panel} className="solid-panel overflow-hidden rounded-panel">
            <div className="border-b border-line px-5 py-4 sm:px-6">
              <div className="skeleton h-5 w-36" />
              <div className="skeleton mt-2.5 h-3.5 w-48 max-w-full" />
            </div>
            <div className="space-y-4 p-5 sm:p-6">
              <div className="skeleton h-10 w-full rounded-control" />
              <div className="skeleton h-10 w-full rounded-control" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
