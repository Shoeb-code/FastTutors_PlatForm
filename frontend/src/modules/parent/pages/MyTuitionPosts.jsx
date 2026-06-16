import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { Search, Filter,MapPin, Pencil, Trash2, Plus, GraduationCap, UserRound, X,
  IndianRupee,CalendarDays,} from "lucide-react";

import DashboardHeader from "../components/dashboard/DashboardHeader";

import { getMyEnquiries, deleteTuition,} from "../services/parentApi";

export default function MyTuitionPosts() {
const navigate = useNavigate();

  const [search, setSearch,] = useState("");
  const [ selectedStatus, setSelectedStatus,] = useState("All");
  const [tuitionPosts,setTuitionPosts,] = useState([]);
  const [loading,setLoading,] = useState(true);
  const [deleteModal,setDeleteModal,] = useState(false);
  const [selectedPostId,setSelectedPostId,] = useState(null);

  /* FETCH POSTS */
  useEffect(() => {
    const fetchPosts = async () => {
        try {
          const response = await getMyEnquiries();
          setTuitionPosts(response.data || []);
        } catch ( error) {
          toast.error( error.message ||"Failed to load tuition posts");
        } finally {
          setLoading(false
);
        }
      };

    fetchPosts();

  }, []);

  /* DELETE */
  const handleDelete = async () => {
      try {

        await deleteTuition(selectedPostId);

        setTuitionPosts((prev) => prev.filter(
              (post) =>post._id !== selectedPostId));
        toast.success( "Tuition deleted successfully" );
        setDeleteModal(false);
      } catch (error) {

        toast.error( error.message || "Delete failed");
      }
    };

  /* FILTER POSTS */
  const filteredPosts = useMemo(() => {

      return tuitionPosts.filter(
        (post) => {

          const matchesSearch =(post.subject||"").toLowerCase()
              .includes(search.toLowerCase());

          const matchesStatus = selectedStatus ==="All" ||
            ( post.status ||"Active") === selectedStatus;

          return (
            matchesSearch &&
            matchesStatus
          );
        }
      );

    }, [tuitionPosts,search,selectedStatus,]);

  const statusColors = {
    Active:"bg-emerald-50 text-emerald-600",
    Pending:"bg-amber-50 text-amber-600",
    Closed:"bg-red-50 text-red-500",
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="space-y-3 text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />

          <p className="text-slate-500">
            Loading tuition posts...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <DashboardHeader
           title="My Tuition Posts"
           subtitle="Manage all tuition enquiries."
           buttonText="Post Tuition"
           icon={Plus}
           onButtonClick={() =>
           navigate("/parent/post-tuition")
           }
              />

      {/* FILTER BAR */}
      <div className="rounded-[34px] border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* SEARCH */}
          <div className="relative w-full lg:max-w-lg">

            <Search
              size={18}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search tuition..."
              value={search}
              onChange={(e) =>setSearch(e.target.value)}

              className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-14 pr-4 text-slate-900 outline-none transition focus:border-slate-900 focus:bg-white"
            />
          </div>

          {/* FILTER */}
          <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">

            <Filter size={18} />
            <select value={selectedStatus} onChange={(e) =>setSelectedStatus(e.target.value ) }

              className="bg-transparent text-sm font-medium outline-none"
            >
              <option>
                All
              </option>
              <option>
                Active
              </option>
              <option>
                Pending
              </option>
              <option>
                Closed
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* POSTS */}
      {/* POSTS */}
<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

{filteredPosts.length === 0 ? (

  <div className="col-span-full rounded-[34px] border border-dashed border-slate-300 bg-white py-20 text-center shadow-sm">

    <h3 className="text-2xl font-black text-slate-900">
      No Tuition Posts
    </h3>

    <p className="mt-2 text-slate-500">
      Create your first tuition
      enquiry.
    </p>

    <button
      onClick={() =>
        navigate(
          "/parent/post-tuition"
        )
      }
      className="mt-6 rounded-2xl bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-800"
    >
      Post Tuition
    </button>
  </div>

) : (

  filteredPosts.map(
    (
      post,
      index
    ) => (

      <motion.div
        key={post._id}
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay:
            index * 0.05,
        }}
        whileHover={{
          y: -6,
        }}
        className="group overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm transition-all hover:shadow-xl"
      >

        {/* TOP BAR */}
        <div className="h-2 bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500" />

        <div className="p-5">

          {/* HEADER */}
          <div className="flex items-start justify-between gap-3">

            <div>

              <div className="flex items-center gap-2">

                <h2 className="text-xl font-black capitalize text-slate-900">
                  {post.subject}
                </h2>

                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    statusColors[
                      post.status
                    ] ||
                    "bg-emerald-50 text-emerald-600"
                  }`}
                >
                  {post.status ||
                    "Active"}
                </span>
              </div>

              <p className="mt-1 text-sm text-slate-500">
                {
                  post.studentClass
                }{" "}
                •{" "}
                {
                  post.board
                }
              </p>
            </div>
          </div>

          {/* DESCRIPTION */}
          {post.description && (
            <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-500">
              {
                post.description
              }
            </p>
          )}

          {/* INFO GRID */}
          <div className="mt-5 grid grid-cols-2 gap-3">

            <SmallCard
              icon={
                MapPin
              }
              value={
                post
                  .address
                  ?.city
              }
            />

            <SmallCard
              icon={
                IndianRupee
              }
              value={`₹${post.fee}`}
            />

            <SmallCard
              icon={
                GraduationCap
              }
              value={
                post.teachingMode
              }
            />

            <SmallCard
              icon={
                UserRound
              }
              value={
                post.preferredTutorGender
              }
            />
          </div>

          {/* DATE */}
          <div className="mt-4 rounded-2xl bg-slate-50 px-4 py-3">

            <div className="flex items-center gap-2 text-sm text-slate-500">

              <CalendarDays
                size={16}
              />

              Start:
              {" "}

              {new Date(
                post.startDate
              ).toLocaleDateString()}
            </div>
          </div>

          {/* ACTIONS */}
          <div className="mt-5 flex gap-3">

            <button
              onClick={() =>
                navigate(
                  `/parent/post-tuition/${post._id}`
                )
              }
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-50 py-3 font-semibold text-blue-600 transition hover:bg-blue-100"
            >
              <Pencil
                size={16}
              />
              Edit
            </button>

            <button
              onClick={() => {
                setSelectedPostId(
                  post._id
                );

                setDeleteModal(
                  true
                );
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-red-50 py-3 font-semibold text-red-500 transition hover:bg-red-100"
            >
              <Trash2
                size={16}
              />
              Delete
            </button>
          </div>
        </div>
      </motion.div>
    )
  )
)}
</div>

      {/* DELETE MODAL */}
      {deleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">

          <div className="w-full max-w-md rounded-[36px] bg-white p-8 shadow-2xl">

            <div className="flex items-center justify-between">

              <h3 className="text-2xl font-black text-slate-900">
                Delete Tuition
              </h3>

              <button
                onClick={() =>
                  setDeleteModal(
                    false
                  )
                }
              >
                <X />
              </button>
            </div>

            <p className="mt-3 text-slate-500">
              Are you sure you want
              to delete this
              tuition post?
            </p>

            <div className="mt-8 flex gap-3">

              <button
                onClick={() =>
                  setDeleteModal(
                    false
                  )
                }
                className="flex-1 rounded-2xl border border-slate-200 py-4 font-semibold"
              >
                Cancel
              </button>

              <button
                onClick={
                  handleDelete
                }
                className="flex-1 rounded-2xl bg-red-500 py-4 font-semibold text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* INFO CARD */
function SmallCard({
  icon: Icon,
  value,
}) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">

      <div className="flex items-center gap-2">

        <Icon
          size={16}
          className="text-slate-500"
        />

        <span className="truncate text-sm font-semibold capitalize text-slate-700">
          {value || "N/A"}
        </span>
      </div>
    </div>
  );
}