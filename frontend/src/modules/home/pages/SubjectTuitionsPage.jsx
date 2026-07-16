
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

import { Search,MapPin,GraduationCap,BookOpen,RotateCcw, Coins, Clock3,} from "lucide-react";

import { getSubjectTuitions } from "../service/tuitionApi";
import { subjectConfig } from "../../../constants/subjectData";
import { useAuth } from "../../../context/AuthContext";

export default function SubjectTuitionsPage() {
  const navigate = useNavigate();
  const { subject } = useParams();
  const { user, isAuthenticated } = useAuth();

  const [loading, setLoading] = useState(true);
  const [tuitions, setTuitions] = useState([]);

  const [cityFilter, setCityFilter] = useState("");
  const [modeFilter, setModeFilter] = useState("");
  const [classFilter, setClassFilter] = useState("");

  const config = subjectConfig[subject];

  useEffect(() => {
    const fetchTuitions = async () => {
      try {
        setLoading(true);
        const response = await getSubjectTuitions(subject);

        setTuitions(response?.data || []);
      } catch (error) {
        toast.error("Failed to fetch tuitions");
      } finally {
        setLoading(false);
      }
    };

    fetchTuitions();
  }, [subject]);

  /* ================= FILTERS ================= */

  const cities = useMemo(() => [
      ...new Set(tuitions.map((item) => item?.address?.city)
          .filter(Boolean)),
    ],
    [tuitions]
  );

  const teachingModes = useMemo(() => [
      ...new Set( tuitions.map((item) => item?.teachingMode)
          .filter(Boolean)),],
    [tuitions]
  );

  const classes = useMemo( () => [...new Set(
        tuitions.map((item) => item?.studentClass).filter(Boolean)),],
    [tuitions]
  );

  const filteredTuitions = useMemo(() => {
    return tuitions.filter((tuition) => {
      const cityMatch = !cityFilter ||
        tuition?.address?.city === cityFilter;

      const modeMatch = !modeFilter ||
        tuition?.teachingMode === modeFilter;

      const classMatch = !classFilter ||
        tuition?.studentClass === classFilter;

      return cityMatch && modeMatch && classMatch;
    });
  }, [
    tuitions,
    cityFilter,
    modeFilter,
    classFilter,
  ]);

  /* ================= APPLY ================= */

  const handleApply = async (id) => {
    if (!isAuthenticated) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }

    if (user?.role !== "tutor") {
      toast.error("Only tutors can apply");
      return;
    }

    if (user?.fastCoins < tuitions.fastCoins) {
      toast.error("Not enough FastCoins");
      return;
    }

    toast.success("Ready to Apply");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        Loading...
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50">

<div className="border-b border-slate-200 bg-white">
  <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-10 px-5 py-10 md:flex-row md:justify-between">

    {/* Left */}

    <div className="flex-1">

      <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
        {subject.toUpperCase()} TUITIONS
      </span>

      <h1 className="mt-4 text-3xl font-bold text-slate-900 md:text-5xl">
        {config?.title || `${subject} Tuition`}
      </h1>

      <p className="mt-4 max-w-2xl text-slate-600">
        {config?.subtitle}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">

        {config?.stats?.map((item, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700"
          >
            {item}
          </div>
        ))}

      </div>

    </div>

    {/* Right */}

    <div className="flex justify-center">

      <img
        src={config?.image}
        alt={subject}
        className="h-56 w-full max-w-sm rounded-3xl object-cover shadow-lg md:h-72"
      />

    </div>

  </div>
</div>

{/* ================= FILTER SECTION ================= */}

<div className="mx-auto -mt-4 max-w-7xl px-5">
  <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="mb-5 flex items-center justify-between">

      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Find Tuition Jobs
        </h2>

        <p className="text-sm text-slate-500">
          {filteredTuitions.length} opportunities available
        </p>

      </div>

      <button
        onClick={() => {
          setCityFilter("");
          setModeFilter("");
          setClassFilter("");
        }}
        className="rounded-xl border border-slate-300 bg-gray-900 px-4 py-2 text-sm font-semibold hover:bg-slate-700"
      >
        Reset
      </button>

    </div>

    <div className=" text-black grid gap-4 md:grid-cols-3">

      <select
        value={cityFilter}
        onChange={(e) => setCityFilter(e.target.value)}
        className="h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-blue-500"
      >
        <option value="">All Cities</option>

        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>

      <select
        value={modeFilter}
        onChange={(e) => setModeFilter(e.target.value)}
        className="h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-blue-500"
      >
        <option value="">Teaching Mode</option>

        {teachingModes.map((mode) => (
          <option key={mode} value={mode}>
            {mode}
          </option>
        ))}
      </select>

      <select
        value={classFilter}
        onChange={(e) => setClassFilter(e.target.value)}
        className="h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-blue-500"
      >
        <option value="">All Classes</option>

        {classes.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

    </div>

  </div>
  <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

  {filteredTuitions.length === 0 ? (

    <div className="col-span-full rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">

      <h3 className="text-2xl font-bold text-slate-800">
        No Tuition Found
      </h3>

      <p className="mt-3 text-slate-500">
        Try changing the filters.
      </p>

    </div>

  ) : (

    filteredTuitions.map((tuition, index) => (

     <motion.div
  key={tuition._id}
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  whileHover={{ y: -5 }}
  transition={{ duration: 0.25 }}
  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all hover:border-blue-300 hover:shadow-xl"
>
  {/* ================= HEADER ================= */}

  <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">

    <div className="flex-1">

      <div className="flex flex-wrap items-center gap-2">

        <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
          {tuition.subject}
        </span>

        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
          New
        </span>

      </div>

      <h2 className="mt-4 text-2xl font-bold text-slate-900">
        Class {tuition.studentClass}
      </h2>

      <div className="mt-3 flex items-start gap-2">

        <MapPin
          size={18}
          className="mt-0.5 text-slate-500"
        />

        <p className="text-sm leading-6 text-slate-500">

          {tuition.address?.location},{" "}
          {tuition.address?.city},
          {" "}
          {tuition.address?.state}
          {" - "}
          {tuition.address?.pincode}

        </p>

      </div>

    </div>

    {/* Budget */}

    <div className="rounded-2xl bg-slate-900 px-6 py-4 text-center text-white sm:min-w-[150px]">

      <p className="text-xs uppercase tracking-widest text-slate-300">
        Budget
      </p>

      <h3 className="mt-2 text-3xl font-bold">
        ₹{tuition.fee}
      </h3>

    </div>

  </div>

  {/* ================= DESCRIPTION ================= */}

  <div className="px-5">

    <p className="line-clamp-2 text-sm leading-7 text-slate-600">

      {tuition.description ||
        "Looking for an experienced tutor who can help the student improve academic performance."}

    </p>

  </div>

  {/* ================= TAGS ================= */}

  <div className="mt-5 text-black  flex flex-wrap gap-3 px-5">

    <div className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2">

      <GraduationCap
        size={18}
        className="text-slate-500"
      />

      <span className="text-sm font-semibold">

        {tuition.teachingMode}

      </span>

    </div>

    <div className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2">

      <Clock3
        size={18}
        className="text-slate-500"
      />

      <span className="text-sm font-semibold">

        {tuition.classInWeek || "5/week"}

      </span>

    </div>

    <div className="flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2">

      <MapPin
        size={18}
        className="text-slate-500"
      />

      <span className="text-sm font-semibold">

        {tuition.address?.city}

      </span>

    </div>

  </div>

  {/* ================= FOOTER ================= */}

  <div className="mt-5 border-t p-5">

    <div className="flex items-center justify-between">

      <div>

        <p className="text-xs uppercase tracking-widest text-slate-400">
          Preferred Tutor
        </p>

        <h4 className="mt-1 text-lg font-bold capitalize text-slate-800">

          {tuition.preferredTutorGender}

        </h4>
      </div>

      <div className="text-right">

        <p className="text-xs uppercase tracking-widest text-slate-400">
          Posted
        </p>

        <h4 className="mt-1 text-lg font-bold text-slate-800">

          {new Date(tuition.createdAt).toLocaleDateString()}

        </h4>
      </div>
    </div>

    {/* BUTTONS */}

    <div className="mt-5 flex flex-col gap-3 sm:flex-row">

      <button
        onClick={() => navigate(`/tuition/${tuition._id}`)}
        className="flex-1 rounded-xl border border-slate-300 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
      >
        View Details
      </button>

      {/* <button
        onClick={() => handleApply(tuition._id)}
        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 font-semibold text-white transition hover:bg-slate-800"
      >
        <Coins size={18} />

        Apply ({tuition.fastCoins})

      </button> */}

    </div>
  </div>

</motion.div>

    ))

  )}

</div>

</div>

{/* ================= TUITION GRID ================= */}


    </section>


  );
}

function Info({ title, value }) {
    return (
        <div>
            <p className="text-xs uppercase tracking-wide text-slate-400">
                {title}
            </p>

            <p className="mt-1 font-semibold text-slate-800">
                {value || "N/A"}
            </p>
        </div>
    );
}