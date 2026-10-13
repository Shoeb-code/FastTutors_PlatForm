// src/modules/home/pages/FindTutorsPage.jsx

import React, { useMemo, useState, useEffect } from "react";
import TutorTopFilterBar from "../components/findTutors/TutorTopFilterBar";
import TutorGrid from "../components/findTutors/TutorGrid";
import Pagination from "../components/findTutors/Pagination";
import { TutorGridSkeleton } from "../../../shared/ui/Skeleton";
import { getAllTutorsApi } from "../service/tuitionApi";
import { ShieldCheck, Sparkles, GraduationCap } from "lucide-react";

const PAGE_SIZE = 9;

export default function FindTutorsPage() {
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [serverPagination, setServerPagination] = useState({ page: 1, totalPages: 1 });

  // Filters State
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [filters, setFilters] = useState({
    subject: "",
    teachingMode: "",
    rating: "",
    premium: false,
    sortBy: "",
  });

  const fetchTutors = async (page = 1) => {
    try {
      setLoading(true);
      const response = await getAllTutorsApi(page);

      if (Array.isArray(response?.tutors)) {
        setTutors(response.tutors);
      } else if (Array.isArray(response)) {
        setTutors(response);
      } else {
        setTutors([]);
      }

      if (response?.pagination) {
        setServerPagination(response.pagination);
      }
    } catch (error) {
      console.error("Failed to fetch tutors:", error);
      setTutors([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTutors(currentPage);
  }, []);

  // Reset to page 1 whenever search or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCity, filters]);

  const safeTutors = Array.isArray(tutors) ? tutors : [];

  /* ---------------- FILTERING & SORTING LOGIC ---------------- */
  const filteredTutors = useMemo(() => {
    let result = safeTutors.filter((tutor) => {
      if (!tutor) return false;

      const tutorName = tutor.userId?.name || tutor.name || "";
      const matchesSearch =
        !searchTerm ||
        tutorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tutor.subjects?.some(
          (subject) =>
            typeof subject === "string" &&
            subject.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const tutorCity = tutor.location?.city || tutor.city || "";
      const matchesCity =
        !selectedCity ||
        tutorCity.toLowerCase().includes(selectedCity.toLowerCase());

      const matchesSubject =
        !filters.subject || tutor.subjects?.includes(filters.subject);

      const matchesTeachingMode =
        !filters.teachingMode ||
        tutor.teachingModes?.includes(filters.teachingMode);

      const rating = Number(tutor.averageRating || tutor.rating || 0);
      const matchesRating =
        !filters.rating || rating >= Number(filters.rating);

      const matchesPremium = !filters.premium || Boolean(tutor.isVerified);

      return (
        matchesSearch &&
        matchesCity &&
        matchesSubject &&
        matchesTeachingMode &&
        matchesRating &&
        matchesPremium
      );
    });

    // Sorting
    if (filters.sortBy === "rating_high") {
      result = [...result].sort(
        (a, b) =>
          Number(b.averageRating || b.rating || 0) -
          Number(a.averageRating || a.rating || 0)
      );
    } else if (filters.sortBy === "price_low") {
      result = [...result].sort(
        (a, b) =>
          Number(a.pricing?.hourlyRate || a.hourlyRate || 0) -
          Number(b.pricing?.hourlyRate || b.hourlyRate || 0)
      );
    } else if (filters.sortBy === "price_high") {
      result = [...result].sort(
        (a, b) =>
          Number(b.pricing?.hourlyRate || b.hourlyRate || 0) -
          Number(a.pricing?.hourlyRate || a.hourlyRate || 0)
      );
    } else if (filters.sortBy === "exp_high") {
      result = [...result].sort(
        (a, b) => Number(b.experience || 0) - Number(a.experience || 0)
      );
    }

    return result;
  }, [safeTutors, searchTerm, selectedCity, filters]);

  /* ---------------- PAGINATION LOGIC ---------------- */
  // Determine if we should paginate client-side or server-side
  const totalFilteredCount = filteredTutors.length;
  const clientTotalPages = Math.ceil(totalFilteredCount / PAGE_SIZE) || 1;

  // Active paginated slice
  const paginatedTutors = useMemo(() => {
    // If client filtered count is greater than page size, slice client side
    if (totalFilteredCount > PAGE_SIZE) {
      const startIndex = (currentPage - 1) * PAGE_SIZE;
      return filteredTutors.slice(startIndex, startIndex + PAGE_SIZE);
    }
    return filteredTutors;
  }, [filteredTutors, currentPage, totalFilteredCount]);

  const effectivePagination = useMemo(() => {
    return {
      page: currentPage,
      totalPages: clientTotalPages,
      hasNextPage: currentPage < clientTotalPages,
      hasPrevPage: currentPage > 1,
    };
  }, [currentPage, clientTotalPages]);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedCity("");
    setFilters({
      subject: "",
      teachingMode: "",
      rating: "",
      premium: false,
      sortBy: "",
    });
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20">
      
      {/* COMPACT & CLEAN PREMIUM HEADER (NO HERO BANNER) */}
      <div className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 shadow-2xs mb-2.5">
                <Sparkles size={13} className="text-[#0606cc]" />
                <span>Verified Private Tutors</span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-slate-900 leading-tight">
                Find the right tutor for <span className="text-[#0606cc]">any subject</span>
              </h1>

              <p className="mt-1 text-xs sm:text-sm text-slate-500 font-normal max-w-xl">
                Connect with background-checked educators for 1-on-1 home tuitions or interactive online classes.
              </p>
            </div>

            {/* Quick Trust Highlights */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 px-4 py-2.5 text-left">
                <div className="text-sm font-bold text-slate-900">2,000+ Tutors</div>
                <div className="text-[11px] text-slate-500">100% Background Screened</div>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-slate-50/60 px-4 py-2.5 text-left">
                <div className="text-sm font-bold text-emerald-600">0% Commission</div>
                <div className="text-[11px] text-slate-500">Direct Parent Payments</div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* MAIN CONTAINER */}
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 mt-6 sm:mt-8 space-y-6">

        {/* UNIFIED TOP FILTER BAR (NO SIDEBAR) */}
        <TutorTopFilterBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCity={selectedCity}
          setSelectedCity={setSelectedCity}
          filters={filters}
          setFilters={setFilters}
          onResetFilters={handleResetFilters}
          totalResults={totalFilteredCount}
        />

        {/* TUTORS GRID / SKELETON */}
        <div className="pt-2">
          {loading ? (
            <TutorGridSkeleton count={9} />
          ) : (
            <>
              <TutorGrid
                tutors={paginatedTutors}
                onResetFilters={handleResetFilters}
              />

              {/* PAGINATION */}
              <Pagination
                pagination={effectivePagination}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>

      </div>

    </div>
  );
}