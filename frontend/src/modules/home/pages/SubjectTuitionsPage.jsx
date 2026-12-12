import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { subjectConfig } from "../../../constants/subjectData.js";
import { usePageContent } from "../../../hooks/usePageContent";
import { getSubjectTuitions } from "../service/tuitionApi";
import TuitionGrid from "../components/recentTuitions/TuitionGrid";
import TuitionPagination from "../components/recentTuitions/TuitionPagination";
import SubjectHero from "../components/subjectTuitions/SubjectHero";
import SubjectFilterBar from "../components/subjectTuitions/SubjectFilterBar";
import SubjectCTA from "../components/subjectTuitions/SubjectCTA";

const PAGE_LIMIT = 12;

function SubjectTuitionsContent({ subject }) {
  const { content } = usePageContent("subject-tuitions");

  const normalizedSubjectKey = useMemo(() => {
    const raw = (subject || "").trim().toLowerCase();
    return Object.keys(subjectConfig).find((key) => key.toLowerCase() === raw);
  }, [subject]);

  const formattedSubject = useMemo(() => {
    if (normalizedSubjectKey) return normalizedSubjectKey;
    const raw = (subject || "").trim();
    if (!raw) return "Subject";
    return raw.charAt(0).toUpperCase() + raw.slice(1);
  }, [normalizedSubjectKey, subject]);

  const config = normalizedSubjectKey
    ? subjectConfig[normalizedSubjectKey]
    : undefined;

  const [tuitions, setTuitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);

  const [cityFilter, setCityFilter] = useState("");
  const [modeFilter, setModeFilter] = useState("");
  const [classFilter, setClassFilter] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchSubjectTuitions = async () => {
      try {
        const response = await getSubjectTuitions(subject, page, PAGE_LIMIT);
        if (cancelled) return;

        const list = response?.data?.tuitions || [];
        const paginationData =
          response?.data?.paginations || response?.data?.pagination || {};

        setTuitions(list);
        setTotalPages(Math.max(1, paginationData.totalPages || 1));
        setTotalItems(paginationData.totalItems ?? list.length);
        setError(null);
      } catch (err) {
        if (cancelled) return;
        setTuitions([]);
        setError(
          err?.response?.data?.message ||
            err?.message ||
            "Failed to load tuition opportunities."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchSubjectTuitions();

    return () => {
      cancelled = true;
    };
  }, [subject, page, refreshKey]);

  const cities = useMemo(() => {
    const set = new Set();
    tuitions.forEach((item) => {
      if (item?.address?.city) set.add(item.address.city.trim());
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [tuitions]);

  const classes = useMemo(() => {
    const set = new Set();
    tuitions.forEach((item) => {
      if (item?.studentClass) set.add(item.studentClass.trim());
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [tuitions]);

  const filteredTuitions = useMemo(() => {
    return tuitions.filter((item) => {
      const city = (item?.address?.city || "").toLowerCase();
      const mode = (item?.teachingMode || "").toLowerCase();
      const studentClass = (item?.studentClass || "").toLowerCase();

      if (cityFilter && city !== cityFilter.toLowerCase()) return false;
      if (modeFilter && mode !== modeFilter.toLowerCase()) return false;
      if (classFilter && studentClass !== classFilter.toLowerCase()) return false;
      return true;
    });
  }, [tuitions, cityFilter, modeFilter, classFilter]);

  const handleResetFilters = () => {
    setCityFilter("");
    setModeFilter("");
    setClassFilter("");
  };

  const handlePageChange = (nextPage) => {
    if (nextPage === page || nextPage < 1 || nextPage > totalPages) return;
    setLoading(true);
    setError(null);
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setRefreshKey((prev) => prev + 1);
  };

  const labels = content?.labels || {};
  const statesConfig = content?.states || {};

  return (
    <main className="min-h-screen bg-[#F8FAFC]">
      <SubjectHero
        subjectName={formattedSubject}
        config={config}
        labels={labels}
        totalItems={totalItems}
      />

      <section
        aria-labelledby="subject-tuitions-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="subject-tuitions-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              {labels.opportunitiesHeading || "Available Tuition Opportunities"}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Latest {formattedSubject} student and parent requirements open for
              educators.
            </p>
          </div>
        </div>

        <SubjectFilterBar
          cityFilter={cityFilter}
          modeFilter={modeFilter}
          classFilter={classFilter}
          cities={cities}
          classes={classes}
          onCityChange={setCityFilter}
          onModeChange={setModeFilter}
          onClassChange={setClassFilter}
          onReset={handleResetFilters}
          resetLabel={labels.resetFiltersLabel || "Reset filters"}
          filteredCount={filteredTuitions.length}
        />

        <div className="mt-8">
          <TuitionGrid
            tuitions={filteredTuitions}
            loading={loading}
            error={error}
            statesConfig={statesConfig}
            onResetFilters={handleResetFilters}
            onRetry={handleRetry}
          />
        </div>

        {!loading && !error && totalPages > 1 && (
          <div className="mt-10">
            <TuitionPagination
              page={page}
              totalPages={totalPages}
              totalItems={totalItems}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </section>

      <SubjectCTA subjectName={formattedSubject} ctaConfig={content?.cta} />
    </main>
  );
}

export default function SubjectTuitionsPage() {
  const { subject } = useParams();
  return <SubjectTuitionsContent key={subject || "default"} subject={subject} />;
}
