// src/shared/ui/Skeleton.jsx

import React from "react";

/**
 * Base primitive Skeleton component with pulsing animation
 */
export function Skeleton({ className = "", ...props }) {
  return (
    <div
      className={`animate-pulse rounded-2xl bg-slate-200/80 ${className}`}
      {...props}
    />
  );
}

/**
 * Skeleton placeholder for a single Tutor Card
 */
export function TutorCardSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-3xl lg:rounded-[34px] border border-slate-200 bg-white p-4 sm:p-5 lg:p-6 shadow-[0_10px_35px_rgba(15,23,42,0.04)]">
      {/* Top Section */}
      <div className="flex items-start gap-3 sm:gap-4">
        {/* Avatar skeleton */}
        <Skeleton className="h-16 w-16 sm:h-20 sm:w-20 lg:h-24 lg:w-24 shrink-0 rounded-2xl lg:rounded-[28px]" />

        {/* Info */}
        <div className="min-w-0 flex-1 space-y-2.5">
          <Skeleton className="h-6 w-3/4 rounded-lg" />
          <Skeleton className="h-4 w-1/2 rounded-md" />

          {/* Subjects Pills */}
          <div className="mt-2 flex flex-wrap gap-2 pt-1">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-14 rounded-full" />
          </div>
        </div>
      </div>

      {/* Bio text lines */}
      <div className="mt-5 space-y-2">
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-4/5 rounded-md" />
      </div>

      {/* Details 2-col Grid */}
      <div className="mt-5 grid grid-cols-2 gap-2 sm:gap-3">
        <Skeleton className="h-16 rounded-2xl bg-slate-100" />
        <Skeleton className="h-16 rounded-2xl bg-slate-100" />
      </div>

      {/* Pricing and Action Buttons */}
      <div className="mt-5 space-y-3 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-20 rounded-md" />
          <Skeleton className="h-6 w-28 rounded-lg" />
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-2">
          <Skeleton className="h-12 rounded-2xl" />
          <Skeleton className="h-12 rounded-2xl bg-slate-300/80" />
        </div>
      </div>
    </div>
  );
}

/**
 * Skeleton Grid for Tutors list
 */
export function TutorGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 2xl:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <TutorCardSkeleton key={index} />
      ))}
    </div>
  );
}

/**
 * Skeleton placeholder for a single Tuition Opportunity Card
 */
export function TuitionCardSkeleton() {
  return (
    <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <Skeleton className="h-6 w-24 rounded-full" />
          <div className="space-y-1.5 text-right">
            <Skeleton className="h-7 w-20 rounded-lg ml-auto" />
            <Skeleton className="h-3 w-14 rounded ml-auto" />
          </div>
        </div>

        {/* Title & Description */}
        <div className="mt-4 space-y-2">
          <Skeleton className="h-6 w-1/2 rounded-lg" />
          <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="h-4 w-3/4 rounded-md" />
        </div>

        {/* Attributes Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
          <div className="space-y-1">
            <Skeleton className="h-3 w-12 rounded" />
            <Skeleton className="h-5 w-20 rounded-md" />
          </div>
          <div className="space-y-1">
            <Skeleton className="h-3 w-16 rounded" />
            <Skeleton className="h-5 w-24 rounded-md" />
          </div>
          <div className="space-y-1">
            <Skeleton className="h-3 w-14 rounded" />
            <Skeleton className="h-5 w-20 rounded-md" />
          </div>
          <div className="space-y-1">
            <Skeleton className="h-3 w-12 rounded" />
            <Skeleton className="h-5 w-24 rounded-md" />
          </div>
        </div>

        {/* Location pill */}
        <div className="mt-5">
          <Skeleton className="h-11 w-full rounded-xl bg-slate-100" />
        </div>
      </div>

      {/* Button */}
      <div className="mt-6 pt-2">
        <Skeleton className="h-12 w-full rounded-2xl bg-slate-300/80" />
      </div>
    </div>
  );
}

/**
 * Skeleton Grid for Tuitions list
 */
export function TuitionGridSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, index) => (
        <TuitionCardSkeleton key={index} />
      ))}
    </div>
  );
}

/**
 * Full page skeleton for Tutor Profile Page
 */
export function TutorProfileSkeleton() {
  return (
    <div className="min-h-screen bg-slate-50/70 pb-20">
      {/* Cover / Header Skeleton */}
      <div className="relative border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            {/* Avatar */}
            <Skeleton className="h-28 w-28 sm:h-36 sm:w-36 rounded-3xl shrink-0" />

            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <Skeleton className="h-8 w-48 rounded-xl" />
                <Skeleton className="h-6 w-24 rounded-full" />
              </div>
              <Skeleton className="h-5 w-72 rounded-lg" />
              <div className="flex flex-wrap gap-2 pt-2">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-24 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
            </div>

            {/* Quick stats or CTA */}
            <div className="flex flex-col sm:items-end gap-2.5">
              <Skeleton className="h-10 w-36 rounded-2xl" />
              <Skeleton className="h-4 w-24 rounded" />
            </div>
          </div>
        </div>
      </div>

      {/* Body Content Skeleton */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* Main section */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-4">
              <Skeleton className="h-6 w-32 rounded-lg" />
              <Skeleton className="h-4 w-full rounded" />
              <Skeleton className="h-4 w-full rounded" />
              <Skeleton className="h-4 w-3/4 rounded" />
            </div>

            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-4">
              <Skeleton className="h-6 w-40 rounded-lg" />
              <div className="grid grid-cols-2 gap-4">
                <Skeleton className="h-20 rounded-2xl bg-slate-100" />
                <Skeleton className="h-20 rounded-2xl bg-slate-100" />
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200/80 bg-white p-6 space-y-4">
              <Skeleton className="h-7 w-28 rounded-lg" />
              <Skeleton className="h-12 w-full rounded-2xl" />
              <Skeleton className="h-12 w-full rounded-2xl bg-slate-900/10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Full page skeleton for Tuition Details Page
 */
export function TuitionDetailsSkeleton() {
  return (
    <div className="min-h-screen bg-[#f7f8fa] pb-20">
      {/* Top Header */}
      <div className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 px-4 py-4 sm:px-8">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          <Skeleton className="h-10 w-24 rounded-xl" />
          <Skeleton className="h-6 w-44 rounded-lg hidden sm:block" />
          <Skeleton className="h-10 w-24 rounded-xl" />
        </div>
      </div>

      {/* Main Container */}
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10">
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
          {/* Main Card */}
          <div className="space-y-6">
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <Skeleton className="h-6 w-28 rounded-full" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>

              <Skeleton className="h-8 w-3/4 rounded-xl" />
              <Skeleton className="h-5 w-1/3 rounded-lg" />

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 border-t border-slate-100 pt-6">
                <Skeleton className="h-16 rounded-2xl bg-slate-100" />
                <Skeleton className="h-16 rounded-2xl bg-slate-100" />
                <Skeleton className="h-16 rounded-2xl bg-slate-100" />
              </div>

              <div className="space-y-3 pt-4">
                <Skeleton className="h-5 w-32 rounded-lg" />
                <Skeleton className="h-4 w-full rounded" />
                <Skeleton className="h-4 w-4/5 rounded" />
              </div>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="space-y-6">
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 space-y-5">
              <Skeleton className="h-6 w-32 rounded-lg" />
              <Skeleton className="h-12 w-full rounded-2xl bg-slate-100" />
              <Skeleton className="h-12 w-full rounded-2xl" />
              <Skeleton className="h-12 w-full rounded-2xl bg-slate-900/10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Skeleton for Dashboard Home
 */
export function DashboardSkeleton() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 px-1 sm:px-2">
      {/* Banner */}
      <div className="rounded-[30px] border border-slate-200 bg-white p-6 space-y-3">
        <Skeleton className="h-8 w-56 rounded-xl" />
        <Skeleton className="h-5 w-96 max-w-full rounded-lg" />
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-3xl border border-slate-200 bg-white p-5 space-y-3">
            <div className="flex items-center justify-between">
              <Skeleton className="h-4 w-24 rounded" />
              <Skeleton className="h-9 w-9 rounded-xl" />
            </div>
            <Skeleton className="h-8 w-20 rounded-lg" />
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="rounded-[30px] border border-slate-200 bg-white p-6 space-y-4">
        <Skeleton className="h-6 w-44 rounded-lg" />
        <div className="space-y-3 pt-2">
          <Skeleton className="h-16 w-full rounded-2xl bg-slate-100" />
          <Skeleton className="h-16 w-full rounded-2xl bg-slate-100" />
          <Skeleton className="h-16 w-full rounded-2xl bg-slate-100" />
        </div>
      </div>
    </div>
  );
}
