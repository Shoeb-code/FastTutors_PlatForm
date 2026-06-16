import { useEffect,useMemo,useState, } from "react";
import {motion,} from "framer-motion";
import {Search,MapPin,IndianRupee,GraduationCap,
    UserRound,BookOpen,CalendarDays,Coins,Clock3,} from "lucide-react";
  
import {useNavigate,useLocation,} from "react-router-dom";
import toast from "react-hot-toast"; 
import api from "../../../services/api";
import { useAuth } from "../../../context/AuthContext";
  
export default function RecentTuitionsPage() {
  
const navigate = useNavigate();
const location =useLocation();
const { user, isAuthenticated,} = useAuth();
const [loading,setLoading,] = useState(true); 
const [search, setSearch,] = useState("");
const [tuitions,setTuitions,] = useState([]);
useEffect(() => {

const fetchTuitions = async () => {
  try {
    const response =await api.get("/tuition/recent");
    setTuitions(response.data.data || []);
          } 
          catch (error) {
               toast.error( "Failed to load tuitions" );
          } finally {
            setLoading(false);
          }
        };
  
      fetchTuitions();
  
    }, []);
  
    const filteredTuitions = useMemo(() => {
        return tuitions.filter((tuition) =>
            tuition.subject?.toLowerCase().includes(search.toLowerCase())
        );
  
      }, [tuitions,search,]);
  
      const handleApply =async (tuitionId) => {
        /* LOGIN */
        if (!isAuthenticated) {
          toast.error("Please login first");
           navigate("/login",{state: {redirectTo:location.pathname,tuitionId,},});
          return;
        }
    
        /* TUTOR CHECK */
        if (user?.role !=="tutor") {
          toast.error("Only tutors can apply");
          return;
        }
    
        /* FAST COIN CHECK */
        if (user?.fastCoins <5) {
          toast.error("Not enough FastCoins");
          navigate("/tutors/fastcoins");
    
          return;
        }
    
        try {
    
          await api.post(`/tuition/apply/${tuitionId}`);
          toast.success("Applied successfully");
    
        } catch ( error
        ) {
          toast.error( error.response?.data?.message ||"Apply failed");
        }
      };
  
    if (loading) {
  
      return (
        <div className="flex min-h-screen items-center justify-center">
  
          <div className="space-y-3 text-center">
  
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />
  
            <p className="text-sm text-slate-500">
              Loading recent tuitions...
            </p>
          </div>
        </div>
      );
    }
  
    return (
      <div className="min-h-screen bg-slate-50">
  
        {/* HERO */}
        <section className="border-b border-slate-200 bg-white">
  
          <div className="mx-auto max-w-7xl px-4 py-10">
  
            <div className="max-w-2xl">
  
              <h1 className="text-3xl font-black text-slate-900 sm:text-5xl">
                Recent Tuition Opportunities
              </h1>
  
              <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
                Discover tuition opportunities near  you and apply using FastCoins.
              </p>
            </div>
  
            {/* SEARCH */}
            <div className="relative mt-6 max-w-xl">
  
              <Search
                size={18}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
              />
  
              <input
                type="text"
                placeholder="Search subject..."
                value={search}
                onChange={(e) =>setSearch( e.target.value)
                }
                className="h-14 w-full rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-sm outline-none transition focus:border-slate-900 focus:bg-white"
              />
            </div>
          </div>
        </section>
  
      
{/* CONTENT */}
<div className="mx-auto max-w-7xl px-4 py-5 sm:py-6">

  {filteredTuitions.length === 0 ? (

    <div className="rounded-[28px] border border-slate-200 bg-white p-10 text-center shadow-sm">

      <h3 className="text-lg font-bold text-slate-900">
        No tuitions found
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Try another subject.
      </p>
    </div>

  ) : (

    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

      {filteredTuitions.map((tuition, index) => (

          <motion.div
            key={tuition._id}

            initial={{opacity: 0,y: 20,}}
            animate={{opacity: 1,y: 0, }}
            transition={{delay: index * 0.04, }}

            whileHover={{
              y: -4,
            }}

            className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm transition-all hover:shadow-xl"
          >

            {/* TOP STRIP */}
            <div className="h-1.5 bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500" />

            <div className="p-4">

              {/* HEADER */}
              <div className="flex items-start justify-between gap-3">

                <div className="min-w-0">

                  <h2 className="truncate text-lg font-black capitalize text-slate-900">
                    { tuition.subject  }
                  </h2>

                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    {tuition.studentClass}
                    {" • "}{tuition.board}
                  </p>
                </div>

                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-600">
                  Active
                </span>
              </div>

              {/* DESCRIPTION */}
              {tuition.description && (
                <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-500">
                  {tuition.description}
                </p>
              )}

              {/* INFO */}
              <div className="mt-4 grid grid-cols-2 gap-2">

                <MiniCard
                  icon={ MapPin}
                  label="City"
                  value={tuition?.address?.city}
                />

                <MiniCard
                  icon={ IndianRupee}
                  label="Budget"
                  value={`₹${tuition.fee}`}
                />

                <MiniCard
                  icon={GraduationCap}
                  label="Mode"
                  value={tuition.teachingMode}
                />

                <MiniCard
                  icon={UserRound}
                  label="Tutor"
                  value={tuition.preferredTutorGender}
                />

                <MiniCard
                  icon={ BookOpen}
                  label="Classes"
                  value={`${tuition.classesPerWeek || "N/A"}/week`}
                />

                <MiniCard
                  icon={CalendarDays}
                  label="Start"
                  value={tuition.startDate
                      ? new Date(tuition.startDate).toLocaleDateString("en-IN",
                          {day:"numeric",month:"short",}
                        )
                      : "Flexible"
                  }
                />
              </div>

              {/* FOOTER */}
              <div className="mt-4 border-t border-slate-100 pt-4">

                <div className="mb-3 flex items-center gap-2 text-xs text-slate-400">

                  <Clock3
                    size={14}
                  />

                  Posted{" "}

                  {new Date( tuition.createdAt).toLocaleDateString(
                    "en-IN",
                    { day: "numeric",
                      month:"short",})}
                </div>

                <button
                  onClick={() => handleApply(tuition._id) }
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-[18px] bg-slate-900 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  <Coins  size={16} />
                  Apply (5 Coins)
                </button>
              </div>
            </div>
          </motion.div>
        )
      )}
    </div>
  )}
</div>

      </div>
    );
  }
  
  



function MiniCard({icon: Icon,label,value,}) {
  
    return (
      <div className="rounded-[18px] bg-slate-50 p-2.5">
  
        <div className="flex items-start gap-2">
  
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
  
            <Icon
              size={14}
              className="text-slate-600"
            />
          </div>
  
          <div className="min-w-0">
  
            <p className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
              {label}
            </p>
  
            <h4 className="truncate text-xs font-semibold capitalize text-slate-800 sm:text-sm">
              {value || "N/A"}
            </h4>
          </div>
        </div>
      </div>
    );
  }