// src/modules/home/pages/RecentTuitionsPage.jsx

import { useEffect, useMemo,useState,} from "react";
import { motion } from "framer-motion";
import { Search,MapPin,IndianRupee,Coins,Clock3,GraduationCap,Filter, X,} from"lucide-react";
import {useNavigate,useLocation,} from "react-router-dom";

import toast from "react-hot-toast";
import api from "../../../services/api";

import { useAuth, } from "../../../context/AuthContext";

export default function RecentTuitionsPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const {user,isAuthenticated,} = useAuth();

  const [loading,setLoading,] = useState(true);
  const [search,setSearch,] = useState("");
  const [selectedClass,setSelectedClass,] = useState("");
  const [selectedCity,setSelectedCity,] = useState("");
  const [selectedArea,setSelectedArea,] = useState("");
  const [tuitions, setTuitions,] = useState([]);
  const [showFilters,setShowFilters,] = useState(false);

  useEffect(() => {

    const fetchTuitions = async () => {
        try {
          const response = await api.get("/tuition/recent");
          setTuitions(response.data.data || [] );

        } catch (error ) {
          toast.error("Failed to load tuitions");
        } finally {
          setLoading(false);
        }
      };

    fetchTuitions();

  }, []);

  const classes = [...new Set(tuitions.map((item) => item.studentClass).filter(Boolean)),];
  const cities =[...new Set(tuitions.map((item) =>item ?.address?.city).filter(Boolean)),];
  const areas = [...new Set(tuitions.map((item) => item?.address?.area).filter(Boolean)),];

  const filteredTuitions = useMemo(() => {

      return tuitions.filter((tuition) => {

          const searchMatch =  tuition.subject?.toLowerCase().includes(search.toLowerCase());
          const classMatch = !selectedClass ||
          tuition.studentClass === selectedClass;

          const cityMatch = !selectedCity || tuition?.address?.city ===selectedCity;
          const areaMatch = !selectedArea || tuition?.address?.area === selectedArea;

          return ( searchMatch && classMatch && cityMatch && areaMatch );
        }
      );
    }, [ tuitions,  search, selectedClass,selectedCity, selectedArea,]);

  const groupedTuitions =
    useMemo(() => {

      return filteredTuitions.reduce((groups,tuition) => {

          const date = new Date(tuition.createdAt );
          const today =new Date();
          const yesterday = new Date();
          yesterday.setDate( yesterday.getDate() - 1);
          let key = "";

          if (date.toDateString() === today.toDateString() ) {
            key ="Today's Tuitions";

          } else if (date.toDateString() === yesterday.toDateString() ) {

            key = "Yesterday";

          } else {

            key = date.toLocaleDateString("en-IN",
                {
                  day:"numeric",
                  month:"long",
                  year:"numeric",
                }
              );
          }

          if (!groups[key]) { 
            groups[key] =[];
          }
          groups[key].push(tuition);
          return groups;
        },
        {}
      );
    }, [filteredTuitions,]);

  const handleApply = async (tuitionId) => {
      if (!isAuthenticated) {
        toast.error("Please login first");
        navigate("/login",
          { state: { redirectTo:location.pathname, tuitionId,},  }
        );

        return;
      }

      if (user?.role !=="tutor" ) {
        toast.error("Only tutors can apply");
        return;
      }

      if (user?.fastCoins <5) {
        toast.error("Not enough FastCoins");
        navigate("/tutors/fastcoins");
        return;
      }

      try {
        await api.post(`/tuition/apply/${tuitionId}`);
        toast.success("Applied successfully");
      } catch (error) {
        toast.error( error.response?.data?.message || "Apply failed" );
      }
    };

  if (loading) {

    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">

        <div className="space-y-3 text-center">

          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />

          <p className="text-sm text-slate-500">
            Loading tuition opportunities...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HERO */}
      <section className=" top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur-xl">

        <div className="mx-auto max-w-7xl px-4 py-5">

          <div className="flex items-center justify-between gap-4">

            <div>

              <h1 className="text-2xl font-black text-slate-900 md:text-4xl">
                Recent Tuitions
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Find tuition opportunities near you
              </p>
            </div>

            <button
              onClick={() => setShowFilters(!showFilters) }
              className="flex h-11 items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold shadow-sm md:hidden"
            >
              <Filter size={16} />
              Filters
            </button>
          </div>

          {/* SEARCH */}
          <div className="relative mt-5">

            <Search
              size={18}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search subject..."
              value={search}
              onChange={(e) =>setSearch(e.target.value) }
              className="h-14 w-full rounded-[22px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-sm text-black outline-none transition focus:border-slate-900 focus:bg-white"
            />
          </div>


                    {/* FILTERS */}
                    <div
            className={`${
              showFilters ? "mt-4 grid" : "hidden"} grid-cols-2 gap-3 md:mt-5 md:grid md:grid-cols-4`}
          >

            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="h-12 rounded-2xl border border-slate-200 bg-white text-black px-4 text-sm outline-none"
            >
              <option value="">
                All Classes
              </option>

              {classes.map(( item ) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                )
              )}
            </select>

            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="h-12 text-black rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none"
            >
              <option value="">
                City
              </option>

              {cities.map(( city) => (
                  <option
                    key={city}
                    value={city}
                  >
                    {city}
                  </option>
                )
              )}
            </select>

            <select
              value={ selectedArea }
              onChange={(e) =>setSelectedArea(e.target.value)}
              className="h-12 text-black rounded-2xl border border-slate-200 bg-white px-4 text-sm outline-none"
            >
              <option value="">
                Area
              </option>

              {areas.map( (area) => (
                  <option
                    key={area}
                    value={area}
                  >
                    {area}
                  </option>
                )
              )}
            </select>

            <button
              onClick={() => {setSearch("");
                setSelectedClass("" );
                setSelectedCity("");
                setSelectedArea( "");}}
              className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-slate-900 text-sm font-semibold text-white"
            >
              <X size={16} />
              Clear
            </button>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <div className="mx-auto max-w-7xl px-4 py-6">

        {!filteredTuitions.length ? (

          <div className="rounded-[32px] border border-slate-200 bg-white p-12 text-center shadow-sm">

            <h3 className="text-xl font-bold text-slate-900">
              No tuitions found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try changing filters
            </p>
          </div>

        ) : (

          Object.entries( groupedTuitions).map(
            ([section,items,]) => (
              <div
                key={section}
                className="mb-10"
              >

                <div className="mb-5 flex items-center justify-between">

                  <h2 className="text-xl font-black text-slate-900">
                    {section}
                  </h2>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    { items.length }{" "}
                    posts
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

                  {items.map((tuition,index) => (

           <motion.div
               key={tuition._id}
               initial={{opacity: 0,y: 15,}}
               animate={{opacity: 1,y: 0,}}
               transition={{delay:index * 0.03,}}
               whileHover={{y: -6,}}

               className="group relative overflow-hidden rounded-[30px] border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-slate-300 hover:shadow-[0_20px_50px_rgba(15,23,42,0.12)]"
                >

{/* Glow */}
<div className="absolute right-[-30px] top-[-30px] h-28 w-28 rounded-full bg-blue-100/40 blur-3xl transition group-hover:scale-125" />

{/* TOP */}
<div className="relative z-10 flex items-start justify-between">

  <div>

    <div className="flex items-center gap-2">

      <span className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-1 text-[11px] font-semibold text-white shadow-sm">

        {tuition.subject}
      </span>

      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">

        New
      </span>
    </div>

    <h3 className="mt-3 text-lg font-black text-slate-900">
      {tuition.studentClass} {" • "} {tuition.board}
    </h3>

    <p className="mt-1 text-sm text-slate-500">
      {tuition?.address?.area},
      {" "}
      {tuition?.address?.city}
    </p>
  </div>

  {/* PRICE */}
  <div className="rounded-[20px] bg-slate-900 px-4 py-3 text-center text-white shadow-lg">

    <p className="text-[10px] uppercase tracking-wider text-slate-300">
      Budget
    </p>

    <h2 className="mt-1 text-lg font-black">
      ₹{tuition.fee}
    </h2>
  </div>
</div>

{/* DESCRIPTION */}
{tuition.description && (

  <p className="relative z-10 mt-4 line-clamp-2 text-sm leading-6 text-slate-500">
    {tuition.description}
  </p>
)}

{/* INFO PILLS */}
<div className="relative z-10 mt-5 flex flex-wrap gap-2">

  <Pill
    icon={GraduationCap}
    text={tuition.teachingMode }
  />

  <Pill
    icon={Clock3}
    text={`${tuition.classesPerWeek || "N/A"} / week`}
  />

  <Pill
    icon={MapPin}
    text={tuition?.address?.city }
  />
</div>

{/* FOOTER */}
<div className="relative z-10 mt-5 border-t border-slate-100 pt-4">

  <div className="mb-4 flex items-center justify-between">

    <div>

      <p className="text-[10px] uppercase tracking-wide text-slate-400">
        Preferred Tutor
      </p>

      <h4 className="text-sm font-semibold capitalize text-slate-800">
         {tuition.preferredTutorGender}
      </h4>
    </div>

    <div className="text-right">

      <p className="text-[10px] uppercase tracking-wide text-slate-400">
        Posted
      </p>

      <h4 className="text-sm font-semibold text-slate-800">
        {new Date(tuition.createdAt).toLocaleDateString(
          "en-IN", {day:"numeric",month:"short",})}
      </h4>
    </div>
  </div>

             <button
                onClick={() => handleApply(tuition._id)}
                 className="flex h-12 w-full items-center justify-center gap-2 rounded-[20px] bg-gradient-to-r from-slate-900 to-slate-800 text-sm font-semibold text-white shadow-lg transition duration-300 hover:scale-[1.02]" >

                <Coins size={16} />
                Apply {tuition.fastCoins} FastCoins </button >  </div>
                </motion.div>))}
                </div>
              </div>
             )))}
      </div>
    </div>
  );
}

function Pill({ icon: Icon,text,}) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700">

      <Icon size={14} />
      {text}
    </div>
  );
}