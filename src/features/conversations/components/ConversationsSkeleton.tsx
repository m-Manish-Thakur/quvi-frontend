export function ConversationsSkeleton() {
  return (
    <div className="mt-6 space-y-5" aria-busy="true">
      <p role="status" className="sr-only">
        Loading conversations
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
        <div className="border-b border-line p-4 sm:p-5">
          <div className="skeleton h-10 w-full max-w-xs rounded-control" />
          <div className="mt-3 flex gap-2">
            <div className="skeleton h-10 w-14 rounded-control" />
            <div className="skeleton h-10 w-24 rounded-control" />
            <div className="skeleton h-10 w-28 rounded-control" />
          </div>
        </div>
        <div className="divide-y divide-line">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="px-4 py-4 sm:px-5">
              <div className="flex items-center justify-between gap-4">
                <div className="skeleton h-4 w-2/5 min-w-28" />
                <div className="skeleton h-3 w-14 flex-none" />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-4">
                <div className="skeleton h-3 w-32" />
                <div className="skeleton h-5 w-20 flex-none rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
