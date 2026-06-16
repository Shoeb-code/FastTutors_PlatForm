import { useEffect,useState,useMemo, } from "react";
import {useParams,useNavigate,} from "react-router-dom";
import toast from "react-hot-toast";
import { MapPin, IndianRupee,GraduationCap,CalendarDays,
    Clock3, Coins,UserRound,} from "lucide-react";
  
import { motion } from "framer-motion";
import { getSubjectTuitions, } from "../service/tuitionApi";
import { subjectConfig, } from "../../../constants/subjectData";

import { useAuth,} from "../../../context/AuthContext";

export default function SubjectTuitionsPage() {
  
const navigate =useNavigate();
const {user,isAuthenticated,} = useAuth();
const {subject,} = useParams();
const [loading,setLoading,] = useState(true);
const [tuitions,setTuitions,] = useState([]);
  
const [cityFilter,setCityFilter,] = useState("");  
const [modeFilter,setModeFilter,] = useState(""); 
const [classFilter,setClassFilter,] = useState("");
const config =subjectConfig[subject];
  
    useEffect(() => {
      const fetchTuitions =async () => {
          try {
            setLoading( true);
            const response =  await getSubjectTuitions(subject);
            console.log("response",response)
            setTuitions(response?.data|| []);
  
          } catch (error) {
            toast.error("Failed to fetch tuitions");
          } finally {
            setLoading(false);
          }
        };
      fetchTuitions();
    }, [subject]);
  
    /* FILTER OPTIONS */
    const cities =useMemo(() => [...new Set(tuitions.map((item) =>item?.address?.city).filter(Boolean)),],
        [tuitions]
      );
  
    const teachingModes = useMemo(() => [
          ...new Set(tuitions.map((item) =>item?.teachingMode).filter(Boolean)),
        ],[tuitions]);
  
    const classes =useMemo(() => [...new Set(tuitions.map((item) =>
                  item?.studentClass).filter(Boolean)),],
        [tuitions]
      );
  
    /* FILTERED DATA */
    const filteredTuitions =useMemo(() => {
  
        return tuitions.filter((tuition) => {
            const cityMatch =!cityFilter ||
  
            tuition?.address?.city ===cityFilter;
            const modeMatch =!modeFilter ||
            tuition?.teachingMode ===modeFilter;
            const classMatch =!classFilter ||
            tuition?.studentClass ===classFilter;
  
            return (cityMatch &&modeMatch &&classMatch);
          }
        );
  
      }, [ tuitions,cityFilter,modeFilter, classFilter,]);
  
    /* APPLY */
    const handleApply =async (tuitionId) => {
        if (!isAuthenticated) {
          toast.error( "Please login first" );
          navigate("/login");
          return;
        }
  
        if (user?.role !=="tutor") {
          toast.error("Only tutors can apply");
          return;
        }
  
        if (user?.fastCoins <5) {
          toast.error("Not enough FastCoins");
          return;
        }
  
        try {
          await api.post(`/tuition/apply/${tuitionId}`);
          toast.success("Applied successfully");
        } catch (error ) {
          toast.error(error.response?.data?.message || "Failed to apply");
        }
      };
  
    if (loading) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 text-slate-500">
          Loading...
        </div>
      );
    }
  
    return (
      <section className="min-h-screen bg-[#f8fafc] pb-14">
  
        {/* HERO */}
        <div className="overflow-hidden bg-[#f6eded]">
  
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 lg:grid-cols-2 lg:items-center">
  
            {/* LEFT */}
            <div>
  
              <h1 className="max-w-3xl text-4xl font-black leading-tight text-slate-900 md:text-6xl">
  
                {config?.title ||`${subject} Classes`}
              </h1>
  
              <p className="mt-5 max-w-2xl text-lg text-slate-600">
                {config?.subtitle}
              </p>
  
              <div className="mt-8 flex flex-wrap gap-3">
  
                {config?.stats?.map((item,index) => (
                    <div
                      key={index}
                      className="rounded-xl bg-blue-100 px-4 py-2 text-sm font-semibold text-slate-800"
                    >
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>
  
            {/* IMAGE */}
            <div className="flex justify-center lg:justify-end">
  
              <img
                src={config?.image}
                alt={subject}
                className="h-[320px] w-full max-w-[480px] rounded-[40px] object-cover shadow-2xl sm:h-[420px]"
              />
            </div>
          </div>
        </div>
  
        {/* CONTENT */}
        <div className="mx-auto mt-10 max-w-7xl px-4">
  
          <div className="mb-8">
  
            <h2 className="text-3xl font-black text-slate-900">
              Recent {subject}
              Enquiries
            </h2>
  
            <p className="mt-2 text-slate-500">
              Latest tuition posts
              for {subject}
            </p>
          </div>
  
          {/* FILTERS */}
          <div className="mb-8 rounded-[32px] border border-slate-200 bg-white p-5 shadow-sm">
  
            <div className="flex flex-col gap-4 lg:flex-row">
  
              <select
                value={cityFilter}
                onChange={(e) =>setCityFilter(e.target.value)}
                className="h-14 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-5 capitalize outline-none"
              >
                <option value="">
                  All Cities
                </option>
  
                {cities.map((city) => (
                    <option
                      key={city}
                      value={city}  >
                      {city}
                    </option>
                  )
                )}
              </select>
  
              <select
                value={modeFilter}
                onChange={(e) => setModeFilter(e.target.value)}
                className="h-14 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-5 capitalize outline-none"
              >
                <option value="">
                  Teaching Mode
                </option>
  
                {teachingModes.map((mode) => (
                    <option
                      key={ mode }
                      value={ mode}
                    >
                      {mode}
                    </option>
                  )
                )}
              </select>
  
              <select
                value={classFilter}
                onChange={(e) =>setClassFilter(e.target.value)}
                className="h-14 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-5 outline-none"
              >
                <option value="">
                  All Classes
                </option>
  
                {classes.map((item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}
              </select>
  
              <button
                onClick={() => {
                  setCityFilter("");
                  setModeFilter("");
                  setClassFilter("");
                }}
                className="h-14 rounded-2xl bg-slate-900 px-6 font-semibold text-white hover:bg-slate-800"
              >
                Clear
              </button>
            </div>
          </div>
  
          {/* GRID */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
  
            {filteredTuitions.length === 0 ? (
  
              <div className="col-span-full rounded-[32px] border border-dashed border-slate-300 bg-white p-12 text-center">
  
                <h3 className="text-2xl font-bold text-slate-900">
                  No tuition found
                </h3>
  
                <p className="mt-2 text-slate-500">
                  Try changing filters
                </p>
              </div>
  
            ) : (
  
              filteredTuitions.map((tuition,index) => (
                  <motion.div
                    key={tuition._id}
                    initial={{opacity: 0,y: 20,}}
                    animate={{opacity: 1,y: 0,}}
                    transition={{delay:index *0.04,}}
                    className="rounded-[32px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                  >
                    <h3 className="text-2xl font-black text-slate-900">
                      {tuition.subject}
                    </h3>
  
                    <div className="mt-5 grid grid-cols-2 gap-3">
  
                      <MiniCard
                        icon={MapPin}
                        label="City"
                        value={tuition?.address?.city}
                      />
  
                      <MiniCard
                        icon={IndianRupee}
                        label="Budget"
                        value={`₹${tuition.fee}`}
                      />
  
                      <MiniCard
                        icon={GraduationCap}
                        label="Mode"
                        value={ tuition.teachingMode }
                      />
  
                      <MiniCard
                        icon={ UserRound }
                        label="Tutor"
                        value={tuition.preferredTutorGender}
                      />
  
                      <MiniCard
                        icon={ CalendarDays}
                        label="Class"
                        value={tuition.studentClass}
                      />
  
                      <MiniCard
                        icon={ Clock3}
                        label="Posted"
                        value={new Date(tuition.createdAt).toLocaleDateString()}
                      />
                    </div>
  
                    <button
                      onClick={() => handleApply(tuition._id)}
                      className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-[20px] bg-slate-900 font-semibold text-white"
                    >
                      <Coins size={16} />
                      Apply (5 Coins)
                    </button>
                  </motion.div>
                )
              )
            )}
          </div>
        </div>
      </section>
    );
  }
  
  function MiniCard({icon: Icon,label,value,}) {
    return (
      <div className="rounded-2xl bg-slate-50 p-3">
  
        <div className="flex items-start gap-3">
  
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-sm">
  
            <Icon
              size={16}
              className="text-slate-700"
            />
          </div>
  
          <div>
  
            <p className="text-xs text-slate-400">
              {label}
            </p>
  
            <h4 className="font-semibold text-slate-800">
              {value || "N/A"}
            </h4>
          </div>
        </div>
      </div>
    );
  }