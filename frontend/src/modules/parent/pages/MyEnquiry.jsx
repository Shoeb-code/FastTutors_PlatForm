import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Filter,
  CalendarDays,
  MapPin,
  Eye,
  Trash2,
  Plus,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getMyEnquiries,
} from "../services/parentApi";

export default function MyEnquiry() {

  const navigate =
    useNavigate();

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    selectedStatus,
    setSelectedStatus,
  ] = useState("All");

  const [
    enquiries,
    setEnquiries,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  /* FETCH ENQUIRIES */
  useEffect(() => {

    const fetchEnquiries =
      async () => {

        try {

          const response =
            await getMyEnquiries();

          setEnquiries(
            response.data || []
          );

        } catch (
          error
        ) {

          toast.error(
            error.message ||
            "Failed to fetch enquiries"
          );

        } finally {

          setLoading(
            false
          );
        }
      };

    fetchEnquiries();

  }, []);

  /* FILTER */
  const filteredEnquiries =
    enquiries.filter(
      (item) => {

        const matchesSearch =
          (
            item.subject ||
            ""
          )
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

        const matchesStatus =
          selectedStatus ===
            "All" ||
          item.status ===
            selectedStatus;

        return (
          matchesSearch &&
          matchesStatus
        );
      }
    );

  /* STATUS COLORS */
  const statusStyles = {
    Open:
      "bg-emerald-50 text-emerald-600",

    Closed:
      "bg-red-50 text-red-500",

    Pending:
      "bg-amber-50 text-amber-600",

    Active:
      "bg-blue-50 text-blue-600",
  };

  /* LOADING */
  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center text-slate-500">
        Loading enquiries...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">

      <div className="mx-auto max-w-7xl space-y-8">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

          <div>

            <h1 className="text-3xl font-black text-slate-900">
              My Enquiries
            </h1>

            <p className="mt-2 text-slate-500">
              Track and manage all tuition enquiries.
            </p>
          </div>

          <button
            onClick={() =>
              navigate(
                "/post-tuition"
              )
            }
            className="flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-4 font-semibold text-white transition hover:bg-slate-800"
          >
            <Plus size={18} />
            Post Tuition
          </button>
        </div>

        {/* FILTER BAR */}
        <div className="rounded-[30px] border border-slate-200 bg-white p-5 shadow-sm">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            {/* SEARCH */}
            <div className="relative w-full lg:max-w-md">

              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search enquiry..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                className="h-14 w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 outline-none transition focus:border-slate-900 focus:bg-white"
              />
            </div>

            {/* STATUS FILTER */}
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">

              <Filter
                size={18}
              />

              <select
                value={
                  selectedStatus
                }
                onChange={(e) =>
                  setSelectedStatus(
                    e.target.value
                  )
                }
                className="bg-transparent outline-none"
              >
                <option>
                  All
                </option>

                <option>
                  Open
                </option>

                <option>
                  Pending
                </option>

                <option>
                  Closed
                </option>

                <option>
                  Active
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* ENQUIRIES */}
        <div className="space-y-5">

          {filteredEnquiries.length ===
          0 ? (

            <div className="rounded-[32px] border border-dashed border-slate-300 bg-white py-20 text-center">

              <h3 className="text-xl font-bold text-slate-900">
                No Enquiries Found
              </h3>

              <p className="mt-2 text-slate-500">
                You haven’t posted
                any tuition enquiry.
              </p>
            </div>

          ) : (

            filteredEnquiries.map(
              (
                enquiry,
                index
              ) => (

                <motion.div
                  key={
                    enquiry._id
                  }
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
                      index *
                      0.05,
                  }}
                  whileHover={{
                    y: -2,
                  }}
                  className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
                >

                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                    {/* LEFT */}
                    <div>

                      <div className="flex flex-wrap items-center gap-3">

                        <h2 className="text-2xl font-black text-slate-900">
                          {
                            enquiry.subject ||
                            "Subject"
                          }{" "}
                          Tutor
                        </h2>

                        <span
                          className={`rounded-full px-4 py-1 text-sm font-semibold ${
                            statusStyles[
                              enquiry
                                .status
                            ] ||
                            "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {
                            enquiry.status ||
                            "Open"
                          }
                        </span>
                      </div>

                      <p className="mt-2 text-slate-600">
                        {
                          enquiry.studentClass
                        }
                        {" • "}
                        {
                          enquiry.board
                        }
                      </p>

                      <div className="mt-4 flex flex-wrap gap-5 text-sm text-slate-500">

                        <div className="flex items-center gap-2">

                          <MapPin
                            size={16}
                          />

                          {
                            enquiry
                              .address
                              ?.city ||
                            "Location unavailable"
                          }
                        </div>

                        <span>
                          ₹
                          {
                            enquiry.fee ||
                            0
                          }
                          /month
                        </span>

                        <div className="flex items-center gap-2">

                          <CalendarDays
                            size={16}
                          />

                          {new Date(
                            enquiry.createdAt
                          ).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex flex-wrap gap-3">

                      <button className="flex items-center gap-2 rounded-2xl border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-100">

                        <Eye
                          size={18}
                        />

                        View
                      </button>

                      <button className="flex items-center gap-2 rounded-2xl border border-red-100 bg-red-50 px-5 py-3 font-semibold text-red-500 transition hover:bg-red-100">

                        <Trash2
                          size={18}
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
      </div>
    </div>
  );
}