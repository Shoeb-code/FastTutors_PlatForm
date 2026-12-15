// src/modules/auth/components/login/LoginBanner.jsx

import educatorPhoto from "../../../../assets/about/audience-teachers.jpg";

const CAPABILITIES = [
  "Build your teaching profile",
  "Connect with tuition opportunities",
  "Manage your tutoring journey",
];

export default function LoginBanner() {
  return (
    <div className="mx-auto flex w-full max-w-[580px] flex-col">
      {/* Large, natural-daylight editorial photograph */}
      <figure className="overflow-hidden rounded-[20px] border border-[#E6E2DA] bg-white shadow-[0_18px_40px_-24px_rgba(25,43,58,0.18)]">
        <img
          src={educatorPhoto}
          alt="Indian educator mentoring a student with notes in a sunlit study room"
          width={1248}
          height={832}
          loading="eager"
          decoding="async"
          className="aspect-[16/11] w-full object-cover object-center"
        />
      </figure>

      {/* Editorial Brand Copy */}
      <div className="mt-7 lg:mt-8">
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="h-[2px] w-6 bg-[#B9684D]" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#65717C]">
            FOR EDUCATORS
          </p>
        </div>

        <h2 className="mt-3 text-[26px] font-bold leading-[1.16] tracking-[-0.025em] text-[#192B3A] lg:text-[32px] xl:text-[34px]">
          Great teaching creates lasting impact.
        </h2>

        <p className="mt-3 max-w-lg text-[15px] leading-[1.6] text-[#65717C] xl:text-[15.5px]">
          Manage your teaching journey, connect with learners, and make every lesson count.
        </p>

        {/* Grounded Platform Highlights */}
        <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[#E6E2DA] pt-5 sm:grid-cols-3 sm:gap-4">
          {CAPABILITIES.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[13px] font-medium leading-snug text-[#192B3A]">
              <span
                aria-hidden="true"
                className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#B9684D]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
