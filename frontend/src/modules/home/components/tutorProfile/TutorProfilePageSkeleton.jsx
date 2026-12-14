export default function TutorProfilePageSkeleton() {
  return (
    <div className="min-h-screen bg-white pt-6 pb-10 sm:pt-8 min-[1200px]:pt-9">
      <div className="profile-page-container">
        <div className="mb-7 h-4 w-56 rounded bg-[#F7F5F0]" />

        <div className="profile-hero-grid">
          <div className="profile-left-col">
            <div className="profile-portrait-frame profile-order-photo">
              <div className="h-full w-full bg-[#F3F1EC]" />
            </div>
            <div className="profile-credentials-panel profile-order-credentials h-40" />
          </div>

          <div className="profile-center-col profile-center-body space-y-5">
            <div className="h-10 w-56 rounded-lg bg-[#F7F5F0]" />
            <div className="h-6 w-48 rounded bg-[#F7F5F0]" />
            <div className="h-5 w-72 rounded bg-[#F7F5F0]" />
            <div className="flex flex-wrap gap-2.5 pt-2">
              <div className="h-9 w-24 rounded-full bg-[#F3F1EC]" />
              <div className="h-9 w-28 rounded-full bg-[#F3F1EC]" />
              <div className="h-9 w-24 rounded-full bg-[#F3F1EC]" />
            </div>
            <div className="mt-6 h-28 w-full rounded-xl bg-[#F7F5F0]" />
          </div>

          <div className="profile-right-col">
            <div className="profile-conversion-card">
              <div className="h-24 w-full bg-[#F7F5F0]" />
              <div className="space-y-4 p-6">
                <div className="h-5 w-full rounded bg-[#F7F5F0]" />
                <div className="h-5 w-full rounded bg-[#F7F5F0]" />
                <div className="h-5 w-full rounded bg-[#F7F5F0]" />
                <div className="mt-4 h-[58px] w-full rounded-[12px] bg-[#F7F5F0]" />
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="h-[50px] rounded-[12px] bg-[#F7F5F0]" />
                  <div className="h-[50px] rounded-[12px] bg-[#F7F5F0]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-6">
          <div className="h-12 w-full rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/60" />
          <div className="h-56 w-full rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/40" />
        </div>
      </div>
    </div>
  );
}
