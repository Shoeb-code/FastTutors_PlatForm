export default function SmallTutorCardSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs animate-pulse space-y-4"
        >
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-slate-200 flex-shrink-0" />
                <div className="space-y-1.5">
                  <div className="h-4 w-28 rounded-md bg-slate-200" />
                  <div className="h-3 w-16 rounded-md bg-slate-100" />
                </div>
              </div>
              <div className="h-6 w-12 rounded-lg bg-slate-100" />
            </div>

            <div className="h-3 w-full rounded-md bg-slate-100" />

            <div className="flex gap-2">
              <div className="h-5 w-20 rounded-md bg-slate-200" />
              <div className="h-5 w-16 rounded-md bg-slate-100" />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-3">
            <div className="space-y-1">
              <div className="h-2.5 w-8 rounded-md bg-slate-100" />
              <div className="h-4 w-16 rounded-md bg-slate-200" />
            </div>
            <div className="h-8 w-24 rounded-xl bg-slate-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
