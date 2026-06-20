import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {BookOpen,MapPin,IndianRupee,CalendarDays,Clock3,ChevronRight,} from "lucide-react";

import { useNavigate } from "react-router-dom";
import { getAppliedTuitions } from "../services/tutorApi";
import toast from "react-hot-toast";

export default function AppliedTuitions() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [tuitions, setTuitions] = useState([]);

  useEffect(() => {
    fetchAppliedTuitions();
  }, []);

  const fetchAppliedTuitions = async () => {
    try {
      const response = await getAppliedTuitions();
      console.log("Applied Tuitions--> ",response.data)
      setTuitions(response.data || []);
    } catch (error) {
      toast.error("Failed to load applied tuitions");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="space-y-3 text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />
          <p className="text-slate-500">
            Loading applied tuitions...
          </p>
        </div>
      </div>
    );
  }

  if (!tuitions.length) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">

        <div className="max-w-md rounded-[32px] border border-slate-200 bg-white p-10 text-center shadow-sm">

          <BookOpen
            size={60}
            className="mx-auto text-slate-300"
          />

          <h2 className="mt-5 text-2xl font-bold text-slate-900">
            No Applied Tuitions
          </h2>

          <p className="mt-3 text-slate-500">
            Browse tuition opportunities and apply using FastCoins.
          </p>

          <button
            onClick={() => navigate("/recent-tuitions")}
            className="mt-7 rounded-2xl bg-slate-900 px-6 py-3 font-semibold text-white"
          >
            Browse Tuitions
          </button>
        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <div className="mx-auto max-w-7xl p-5">

        <div className="mb-8">

          <h1 className="text-3xl font-black text-slate-900">
            Applied Tuitions
          </h1>

          <p className="mt-2 text-slate-500">
            Track all tuition applications in one place.
          </p>

        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">

          {tuitions.map((item, index) => {

            const tuition = item.tuitionId;

            return (

              <motion.div
  key={tuition._id}
  initial={{ opacity: 0, y: 15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: index * 0.04 }}
  whileHover={{ y: -6 }}
  onClick={() =>
    navigate(`/tutors/applied-tuitions/${tuition._id}`)
  }
  className="group cursor-pointer overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-slate-300 hover:shadow-[0_20px_45px_rgba(15,23,42,0.12)]"
>

  <div className="h-1.5 bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500" />

  <div className="p-5">

    <div className="flex items-start justify-between">

      <div>

        <div className="flex items-center gap-2">

          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {tuition.subject}
          </span>

          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Applied
          </span>

        </div>

        <h2 className="mt-3 text-xl font-black text-slate-900">
          {tuition.studentClass}
          {" • "}
          {tuition.board}
        </h2>

      </div>

      <div className="rounded-2xl bg-slate-900 px-4 py-3 text-center text-white">

        <p className="text-[10px] uppercase tracking-wider">
          Budget
        </p>

        <h3 className="text-xl font-bold">
          ₹{tuition.fee}
        </h3>

      </div>

    </div>

    <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-500">
      {tuition.description}
    </p>

    <div className="mt-5 grid grid-cols-2 gap-3">

      <Info
        icon={MapPin}
        title="Location"
        value={`${tuition.address.area}, ${tuition.address.city}`}
      />

      <Info
        icon={Clock3}
        title="Mode"
        value={tuition.teachingMode}
      />

      <Info
        icon={BookOpen}
        title="Tutor"
        value={tuition.preferredTutorGender}
      />
      
      
      <Info
        icon={CalendarDays}
        title="Start"
        value={
          tuition.startDate
            ? new Date(tuition.startDate).toLocaleDateString()
            : "Flexible"
        }
      />

    </div>

    <div className="mt-5 border-t border-slate-100 pt-4">

      <div className="grid grid-cols-3 gap-3 text-center">

        <div>

          <p className="text-[10px] uppercase tracking-wide text-slate-500">
            Applied
          </p>

          <h4 className="mt-1 text-sm text-black font-semibold">
            {new Date(item.appliedAt).toLocaleDateString()}
          </h4>

        </div>

        <div>

          <p className="text-[10px] uppercase tracking-wide text-slate-500">
            Coins
          </p>

          <h4 className="mt-1 text-sm text-black font-semibold">
            {item.coinsUsed}
          </h4>

        </div>

        <div>

          <p className="text-[10px] uppercase tracking-wide text-slate-400">
            Status
          </p>

          <span className="mt-1 inline-flex rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-yellow-600">
            {item.status|| "j"}
          </span>

        </div>

      </div>

      <button className="mt-5 flex h-11 w-full items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold text-white transition hover:bg-slate-800">

        View Full Details

        <ChevronRight
          size={18}
          className="ml-2 transition group-hover:translate-x-1"
        />

      </button>

    </div>

  </div>

</motion.div>

            );

          })}

        </div>

      </div>

    </div>
  );
}

function Badge({
  icon: Icon,
  text,
}) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700">

      <Icon size={14} />

      {text}

    </div>
  );
}

function Info({ icon: Icon, title, value }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">

      <div className="flex items-center gap-2">

        <Icon
          size={15}
          className="text-slate-500"
        />

        <span className="text-xs text-slate-400">
          {title}
        </span>

      </div>

      <p className="mt-2 truncate text-sm font-semibold capitalize text-slate-800">
        {value || "N/A"}
      </p>

    </div>
  );
}