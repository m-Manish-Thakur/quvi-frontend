export function OverviewSkeleton() {
  return (
    <div className="mt-6 space-y-6" aria-busy="true">
      <p role="status" className="sr-only">
        Loading overview
      </p>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
        <div className="solid-panel overflow-hidden rounded-panel">
          <div className="flex items-center justify-between gap-4 border-b border-line p-4 sm:px-5">
            <div>
              <div className="skeleton h-5 w-40" />
              <div className="skeleton mt-2 h-3.5 w-32" />
            </div>
            <div className="skeleton h-1.5 w-32 rounded-full" />
          </div>
          <div className="divide-y divide-line">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="flex items-center gap-4 px-4 py-4 sm:px-5">
                <div className="skeleton size-5 flex-none rounded-full" />
                <div className="min-w-0 flex-1">
                  <div className="skeleton h-4 w-1/3 min-w-36" />
                  <div className="skeleton mt-2 h-3 w-2/5 min-w-44" />
                </div>
                <div className="skeleton hidden h-9 w-28 rounded-control sm:block" />
              </div>
            ))}
          </div>
        </div>

        <div className="solid-panel overflow-hidden rounded-panel">
          <div className="divide-y divide-line">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="flex items-center justify-between gap-3 px-4 py-3">
                <div>
                  <div className="skeleton h-3 w-20" />
                  <div className="skeleton mt-2 h-5 w-12" />
                </div>
                <div className="skeleton size-4" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        {[0, 1].map((panel) => (
          <div key={panel} className="solid-panel overflow-hidden rounded-panel">
            <div className="border-b border-line px-4 py-3 sm:px-5">
              <div className="skeleton h-5 w-44" />
            </div>
            <div className="divide-y divide-line">
              {[0, 1, 2].map((row) => (
                <div key={row} className="flex items-center gap-3 px-4 py-4 sm:px-5">
                  <div className="skeleton size-8 flex-none rounded-full" />
                  <div className="min-w-0 flex-1">
                    <div className="skeleton h-3.5 w-2/3" />
                    <div className="skeleton mt-2 h-3 w-1/3" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
