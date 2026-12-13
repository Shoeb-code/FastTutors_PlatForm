export default function TuitionDetailsSkeleton() {
  return (
    <div className="min-h-screen bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-center justify-between border-b border-[#E6E2DA] pb-4">
          <div className="h-4 w-56 rounded bg-[#F7F5F0]" />
          <div className="h-9 w-20 rounded-xl bg-[#F7F5F0]" />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_370px] xl:gap-12">
          <div className="space-y-8">
            <div className="flex flex-col gap-5 border-b border-[#E6E2DA] pb-7 sm:flex-row sm:items-start sm:gap-6">
              <div className="h-44 w-full shrink-0 rounded-2xl bg-[#F7F5F0] sm:h-44 sm:w-44 lg:h-48 lg:w-48" />
              <div className="flex-1 space-y-3.5 pt-1">
                <div className="flex items-center gap-2.5">
                  <div className="h-4 w-36 rounded bg-[#F7F5F0]" />
                  <div className="h-5 w-16 rounded-full bg-[#F7F5F0]" />
                </div>
                <div className="h-9 w-4/5 rounded-lg bg-[#F7F5F0]" />
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <div className="h-8 w-28 rounded-xl bg-[#F7F5F0]" />
                  <div className="h-8 w-28 rounded-xl bg-[#F7F5F0]" />
                  <div className="h-8 w-32 rounded-xl bg-[#F7F5F0]" />
                </div>
                <div className="h-4 w-44 rounded bg-[#F7F5F0]" />
              </div>
            </div>

            <div className="space-y-5 border-b border-[#E6E2DA] pb-7">
              <div className="flex items-center gap-3.5">
                <div className="h-11 w-11 rounded-2xl bg-[#F7F5F0]" />
                <div className="space-y-1.5">
                  <div className="h-3 w-24 rounded bg-[#F7F5F0]" />
                  <div className="h-5 w-44 rounded bg-[#F7F5F0]" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div key={index} className="flex items-center gap-3.5">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-[#F7F5F0]" />
                    <div className="space-y-1.5">
                      <div className="h-3 w-20 rounded bg-[#F7F5F0]" />
                      <div className="h-4 w-32 rounded bg-[#F7F5F0]" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-b border-[#E6E2DA] pb-7">
              <div className="h-6 w-40 rounded bg-[#F7F5F0]" />
              <div className="h-4 w-full max-w-2xl rounded bg-[#F7F5F0]" />
              <div className="h-4 w-4/5 max-w-xl rounded bg-[#F7F5F0]" />
            </div>
          </div>

          <div>
            <div className="overflow-hidden rounded-[20px] border border-[#E6E2DA] bg-white">
              <div className="border-b border-[#E6E2DA] bg-[#F7F5F0]/70 px-6 py-5">
                <div className="h-3 w-28 rounded bg-[#E6E2DA]/60" />
                <div className="mt-2.5 h-8 w-36 rounded bg-[#E6E2DA]/80" />
              </div>
              <div className="space-y-4 p-6">
                <div className="h-5 w-full rounded bg-[#F7F5F0]" />
                <div className="h-5 w-full rounded bg-[#F7F5F0]" />
                <div className="h-5 w-full rounded bg-[#F7F5F0]" />
                <div className="h-5 w-full rounded bg-[#F7F5F0]" />
                <div className="pt-4">
                  <div className="h-12 w-full rounded-xl bg-[#F7F5F0]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
