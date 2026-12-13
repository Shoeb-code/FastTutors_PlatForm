export default function AuthLayout({ children, aside = null, topBar = null }) {
  return (
    <main className="min-h-[calc(100vh-80px)] bg-white py-8 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div
          className={
            aside
              ? "grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12"
              : "mx-auto max-w-lg"
          }
        >
          {/* Left Column: Registration / Verification Form (~58%) */}
          <div className={aside ? "order-1 min-w-0 lg:col-span-7" : "w-full"}>
            <div className="rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:p-8 lg:p-9">
              {topBar && <div className="mb-6">{topBar}</div>}
              {children}
            </div>
          </div>

          {/* Right Column: Realistic Educator Photography & Context (~42%) */}
          {aside && (
            <aside
              aria-label="Teaching with FastTutors"
              className="order-2 min-w-0 lg:col-span-5"
            >
              {aside}
            </aside>
          )}
        </div>
      </div>
    </main>
  );
}
