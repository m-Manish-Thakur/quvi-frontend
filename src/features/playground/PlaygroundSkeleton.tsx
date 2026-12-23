export function PlaygroundSkeleton() {
  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]" aria-busy="true">
      <p role="status" className="sr-only">
        Loading Playground
      </p>

      <div className="solid-panel flex h-[500px] flex-col overflow-hidden rounded-panel sm:h-[560px] xl:h-[640px]">
        <div className="flex items-center gap-3 border-b border-line px-5 py-4">
          <div className="skeleton size-9 flex-none rounded-tile" />
          <div className="min-w-0 flex-1">
            <div className="skeleton h-4 w-32" />
            <div className="skeleton mt-2 h-3 w-44 max-w-full" />
          </div>
          <div className="skeleton h-10 w-24 flex-none rounded-control" />
        </div>

        <div className="flex-1 space-y-5 p-5">
          <div className="flex items-start gap-3">
            <div className="skeleton size-7 flex-none rounded-lg" />
            <div className="skeleton h-20 w-3/4 max-w-md rounded-control" />
          </div>
          <div className="flex justify-end">
            <div className="skeleton h-12 w-1/2 max-w-xs rounded-control" />
          </div>
          <div className="flex items-start gap-3">
            <div className="skeleton size-7 flex-none rounded-tile" />
            <div className="skeleton h-24 w-4/5 max-w-lg rounded-control" />
          </div>
        </div>

        <div className="border-t border-line p-4">
          <div className="skeleton h-[42px] w-full rounded-control" />
        </div>
      </div>

      <div className="solid-panel overflow-hidden rounded-panel xl:self-start">
        <div className="border-b border-line px-5 py-4">
          <div className="skeleton h-4 w-28" />
          <div className="skeleton mt-2.5 h-3 w-48 max-w-full" />
        </div>
        <div className="space-y-5 p-5">
          {[0, 1].map((item) => (
            <div key={item}>
              <div className="skeleton h-3.5 w-40" />
              <div className="skeleton mt-2 h-3 w-28" />
              <div className="skeleton mt-3 h-14 w-full rounded-control" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
