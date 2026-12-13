export default function TutorProfilePageSkeleton() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="h-4 w-56 rounded bg-slate-200/80" />
          <div className="h-9 w-24 rounded-xl bg-slate-200/80" />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8">
            <div className="flex flex-col gap-6 sm:flex-row">
              <div className="h-36 w-36 shrink-0 rounded-2xl bg-slate-200/80" />
              <div className="flex-1 space-y-3">
                <div className="h-8 w-56 rounded-lg bg-slate-200/80" />
                <div className="h-5 w-72 rounded bg-slate-100" />
                <div className="flex flex-wrap gap-2 pt-2">
                  <div className="h-7 w-28 rounded-lg bg-slate-100" />
                  <div className="h-7 w-24 rounded-lg bg-slate-100" />
                  <div className="h-7 w-32 rounded-lg bg-slate-100" />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-4">
            <div className="h-4 w-24 rounded bg-slate-100" />
            <div className="mt-2 h-9 w-36 rounded-lg bg-slate-200/80" />
            <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
              <div className="h-11 w-full rounded-xl bg-slate-200/80" />
              <div className="h-11 w-full rounded-xl bg-slate-100" />
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <div className="h-12 w-full rounded-xl border border-slate-200 bg-white" />
          <div className="h-56 w-full rounded-2xl border border-slate-200 bg-white" />
        </div>
      </div>
    </div>
  );
}
