export default function TuitionDetailsSkeleton() {
  return (
    <div className="min-h-screen bg-[#FAFAFB] py-8 sm:py-10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between border-b border-slate-200/80 pb-4">
          <div className="h-4 w-56 rounded bg-slate-200/70" />
          <div className="h-8 w-20 rounded-lg bg-slate-200/70" />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
          <div className="space-y-8">
            <div className="space-y-4 border-b border-slate-200/80 pb-8">
              <div className="flex items-center gap-2.5">
                <div className="h-4 w-36 rounded bg-slate-200/70" />
                <div className="h-5 w-16 rounded-md bg-slate-200/70" />
              </div>
              <div className="h-10 w-3/4 rounded-lg bg-slate-200/80" />
              <div className="flex flex-wrap gap-4 pt-1">
                <div className="h-4 w-28 rounded bg-slate-200/60" />
                <div className="h-4 w-24 rounded bg-slate-200/60" />
                <div className="h-4 w-32 rounded bg-slate-200/60" />
              </div>
              <div className="h-4 w-48 rounded bg-slate-100" />
            </div>

            <div className="space-y-5 border-b border-slate-200/80 pb-8">
              <div className="h-6 w-40 rounded bg-slate-200/80" />
              <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="h-9 w-9 shrink-0 rounded-lg bg-slate-200/70" />
                    <div className="space-y-1.5">
                      <div className="h-3 w-20 rounded bg-slate-200/60" />
                      <div className="h-4 w-32 rounded bg-slate-200/80" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-b border-slate-200/80 pb-8">
              <div className="h-6 w-44 rounded bg-slate-200/80" />
              <div className="h-4 w-full max-w-2xl rounded bg-slate-200/60" />
              <div className="h-4 w-4/5 max-w-xl rounded bg-slate-200/60" />
            </div>
          </div>

          <div>
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="h-3.5 w-20 rounded bg-slate-200/60" />
              <div className="mt-2 h-8 w-36 rounded bg-slate-200/80" />
              <div className="my-5 border-t border-slate-200/80" />
              <div className="space-y-3">
                <div className="h-4 w-full rounded bg-slate-100" />
                <div className="h-4 w-full rounded bg-slate-100" />
                <div className="h-4 w-full rounded bg-slate-100" />
                <div className="h-4 w-full rounded bg-slate-100" />
              </div>
              <div className="my-5 border-t border-slate-200/80" />
              <div className="h-12 w-full rounded-lg bg-slate-200/80" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
