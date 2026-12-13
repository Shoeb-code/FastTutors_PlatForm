export default function SmallTutorCardSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex min-h-[340px] flex-col justify-between rounded-[20px] border border-slate-200/85 bg-white p-6"
        >
          <div>
            <div className="flex items-center gap-4">
              <div className="h-[76px] w-[76px] shrink-0 rounded-[18px] bg-slate-200/75 md:h-20 md:w-20 xl:h-24 xl:w-24" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-32 rounded bg-slate-200/80" />
                <div className="h-3.5 w-24 rounded bg-slate-100" />
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="h-3.5 w-full rounded bg-slate-100" />
              <div className="h-3.5 w-2/3 rounded bg-slate-100" />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <div className="h-6 w-20 rounded-lg bg-slate-100" />
              <div className="h-6 w-16 rounded-lg bg-slate-100" />
              <div className="h-6 w-20 rounded-lg bg-slate-100" />
            </div>
          </div>

          <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
            <div className="space-y-1.5">
              <div className="h-2.5 w-8 rounded bg-slate-100" />
              <div className="h-5 w-20 rounded bg-slate-200/75" />
            </div>
            <div className="h-9 w-28 rounded-xl bg-slate-200/75" />
          </div>
        </div>
      ))}
    </div>
  );
}
