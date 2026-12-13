import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import fastTutorsLogo from "../../../assets/logo.svg";
import SubjectIcon from "./SubjectIcons";

export default function CircularSubjectOrbit({
  subjects = [],
  selectedIndex = 0,
  onSelectIndex,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [wheelSteps, setWheelSteps] = useState(0);
  const pointerStartX = useRef(null);
  const lastWheelAt = useRef(0);

  const count = subjects.length;
  if (count === 0) return null;

  const angleStep = 360 / count;
  const wheelAngle = wheelSteps * angleStep;

  const handleSelectNode = (targetIdx) => {
    if (targetIdx === selectedIndex) return;
    let diff = targetIdx - selectedIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    setWheelSteps((prev) => prev - diff);
    onSelectIndex(targetIdx);
  };

  const handleStep = (direction) => {
    const nextIdx = (selectedIndex + direction + count) % count;
    setWheelSteps((prev) => prev - direction);
    onSelectIndex(nextIdx);
  };

  const handlePointerDown = (e) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (pointerStartX.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(deltaX) > 36) {
      handleStep(deltaX < 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleStep(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handleStep(-1);
    }
  };

  const handleOrbitWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 18) {
      const now = Date.now();
      if (now - lastWheelAt.current < 260) return;
      lastWheelAt.current = now;
      handleStep(e.deltaX > 0 ? 1 : -1);
    }
  };

  return (
    <div
      onKeyDown={handleKeyDown}
      onWheel={handleOrbitWheel}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      tabIndex={0}
      role="region"
      aria-label="Interactive circular subject wheel. Use left or right arrow keys to rotate."
      className="relative select-none focus:outline-none"
    >
      {/* DESKTOP & TABLET CIRCULAR ORBIT */}
      <div className="hidden md:flex md:flex-col md:items-center">
        <div className="relative flex h-[410px] w-[410px] items-center justify-center lg:h-[470px] lg:w-[470px] xl:h-[500px] xl:w-[500px]">
          {/* Outer Dimensional Rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-full border border-[#E6E2DA] bg-white/35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[42px] rounded-full border border-dashed border-[#B9684D]/35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[84px] rounded-full border border-[#DDE5DC] bg-[#DDE5DC]/25"
          />

          {/* Top Focal Indicator Marker */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 z-10 -translate-x-1/2"
          >
            <span className="block h-2.5 w-2.5 rounded-full bg-[#B9684D] ring-4 ring-[#F7F5F0]" />
          </div>

          {/* Center Brand Hub */}
          <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-[#E6E2DA] bg-white p-4 text-center shadow-[0_20px_50px_-15px_rgba(25,43,58,0.16)] lg:h-40 lg:w-40">
            <img
              src={fastTutorsLogo}
              alt="FastTutors"
              width={41}
              height={28}
              loading="lazy"
              decoding="async"
              className="h-7 w-auto object-contain"
            />
            <span className="mt-2 h-[1.5px] w-7 bg-[#B9684D]/60" aria-hidden="true" />
            <p className="mt-2 text-[11px] font-semibold tracking-wide text-[#192B3A]">
              Explore. Learn. Grow.
            </p>
          </div>

          {/* Rotating Orbit Wheel */}
          <div
            style={{
              transform: `rotate(${wheelAngle}deg)`,
              transition: shouldReduceMotion
                ? "none"
                : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className="pointer-events-none absolute inset-0"
          >
            {subjects.map((subj, idx) => {
              const baseAngle = idx * angleStep;
              const isSelected = idx === selectedIndex;

              return (
                <div
                  key={subj.slug}
                  style={{
                    transform: `rotate(${baseAngle}deg)`,
                  }}
                  className="pointer-events-none absolute inset-0 flex items-start justify-center"
                >
                  {/* Counter-rotated upright interactive node */}
                  <button
                    type="button"
                    onClick={() => handleSelectNode(idx)}
                    aria-pressed={isSelected}
                    aria-label={`Select ${subj.name}`}
                    style={{
                      transform: `rotate(${-baseAngle - wheelAngle}deg)`,
                      transition: shouldReduceMotion
                        ? "none"
                        : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                    className="group pointer-events-auto -mt-3 flex cursor-pointer flex-col items-center focus:outline-none"
                  >
                    <div
                      className={`relative overflow-hidden rounded-full border-2 bg-white transition-all duration-200 ${
                        isSelected
                          ? "h-[76px] w-[76px] scale-110 border-[#B9684D] shadow-[0_14px_30px_-8px_rgba(185,104,77,0.4)] ring-4 ring-[#F7F5F0] lg:h-[82px] lg:w-[82px]"
                          : "h-[62px] w-[62px] border-white shadow-[0_8px_20px_-6px_rgba(25,43,58,0.18)] group-hover:-translate-y-0.5 group-hover:border-[#192B3A]/40 lg:h-[68px] lg:w-[68px]"
                      }`}
                    >
                      {subj.image ? (
                        <img
                          src={subj.image}
                          alt={subj.name}
                          width={82}
                          height={82}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#F7F5F0] p-2.5">
                          <SubjectIcon slug={subj.slug} className="h-full w-full" />
                        </div>
                      )}
                    </div>

                    <span
                      className={`mt-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                        isSelected
                          ? "border-[#192B3A] bg-[#192B3A] text-[#F7F5F0] shadow-xs"
                          : "border-[#E6E2DA] bg-white/95 text-[#192B3A] group-hover:border-[#192B3A]/40"
                      }`}
                    >
                      {subj.name}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Orbit Rotation Controls */}
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Rotate subjects counter-clockwise"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E2DA] bg-white text-[#192B3A] shadow-2xs transition-colors hover:border-[#192B3A]/40 hover:bg-[#EFECE5]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="text-xs font-medium text-[#65717C]">
            Drag, click, or rotate to explore
          </span>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Rotate subjects clockwise"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E2DA] bg-white text-[#192B3A] shadow-2xs transition-colors hover:border-[#192B3A]/40 hover:bg-[#EFECE5]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* MOBILE COMPACT CIRCULAR CAROUSEL */}
      <div className="md:hidden">
        <div className="relative overflow-hidden rounded-3xl border border-[#E6E2DA] bg-white/80 px-4 py-6">
          {/* Subtle curved arc behind mobile thumbnails */}
          <svg
            aria-hidden="true"
            viewBox="0 0 360 70"
            fill="none"
            className="pointer-events-none absolute top-5 right-0 left-0 h-16 w-full"
          >
            <path
              d="M 10 58 Q 180 6, 350 58"
              stroke="#E6E2DA"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
          </svg>

          <div className="relative flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous subject"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6E2DA] bg-white text-[#192B3A] shadow-2xs"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex flex-1 items-center justify-center gap-3 overflow-x-auto py-2 no-scrollbar">
              {[-1, 0, 1].map((offset) => {
                const idx = (selectedIndex + offset + count) % count;
                const subj = subjects[idx];
                const isCenter = offset === 0;

                return (
                  <button
                    key={`${subj.slug}-${offset}`}
                    type="button"
                    onClick={() => handleSelectNode(idx)}
                    aria-pressed={isCenter}
                    aria-label={`Select ${subj.name}`}
                    className={`flex shrink-0 flex-col items-center transition-all duration-200 ${
                      isCenter ? "scale-105" : "translate-y-2 opacity-75"
                    }`}
                  >
                    <div
                      className={`overflow-hidden rounded-full border-2 bg-white ${
                        isCenter
                          ? "h-16 w-16 border-[#B9684D] shadow-md"
                          : "h-[54px] w-[54px] border-white shadow-sm"
                      }`}
                    >
                      {subj.image ? (
                        <img
                          src={subj.image}
                          alt={subj.name}
                          width={64}
                          height={64}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#F7F5F0] p-2">
                          <SubjectIcon slug={subj.slug} className="h-full w-full" />
                        </div>
                      )}
                    </div>
                    <span
                      className={`mt-1.5 text-[11px] font-semibold ${
                        isCenter ? "text-[#192B3A]" : "text-[#65717C]"
                      }`}
                    >
                      {subj.name}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next subject"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6E2DA] bg-white text-[#192B3A] shadow-2xs"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
