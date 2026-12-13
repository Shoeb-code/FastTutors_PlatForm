export default function LearningGallery({ id, content }) {
  if (!content) return null;
  const photos = (content.photos || []).slice(0, 3);

  return (
    <section
      id={id}
      aria-labelledby="home-gallery-heading"
      className="bg-white py-18 sm:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              {content.eyebrow}
            </p>
          )}
          <h2
            id="home-gallery-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950"
          >
            {content.title}
          </h2>
        </div>

        {/* Minimal Editorial Photography Triptych (Zero overlays, understated captions below) */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {photos.map((photo, idx) => {
            const colSpan =
              idx === 0 ? "md:col-span-6" : idx === 1 ? "md:col-span-3" : "md:col-span-3";
            const aspect = idx === 0 ? "aspect-[16/10]" : "aspect-[4/5]";

            return (
              <figure key={photo.caption || idx} className={`${colSpan} group`}>
                <div
                  className={`overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 ${aspect}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={1248}
                    height={832}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                {photo.caption && (
                  <figcaption className="mt-3 text-xs sm:text-sm text-slate-600">
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
