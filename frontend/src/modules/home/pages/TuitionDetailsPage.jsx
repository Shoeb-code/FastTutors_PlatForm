import React, { useEffect, useState } from "react";
import {useNavigate,useParams,useLocation,} from "react-router-dom";

import {ArrowLeft,CalendarDays,Clock3,Coins,GraduationCap,IndianRupee,
  MapPin,Phone,UserRound,} from "lucide-react";

import { toast } from "react-hot-toast";

import { getTuitionById, unlockContact} from "../service/tuitionApi.js";
import { useAuth } from "../../../context/AuthContext";


const TuitionDetailsPage = () => {
  const { id } = useParams();

  const navigate = useNavigate();
  const location = useLocation();

  const { user, isAuthenticated } = useAuth();

  const [tuition, setTuition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [unlocking, setUnlocking] = useState(false);
  const [contactUnlocked, setContactUnlocked] = useState(false);


const fetchTuition = async () => {

    try {
        const res = await getTuitionById(id);
        setTuition({...res.data.tuition,
            parent: res.data.parent,
        });
        setContactUnlocked(res.data.contactUnlocked);
    } catch (error) {
        toast.error("Unable to load tuition.");
    } finally {
        setLoading(false);
    }

};
 useEffect(() => {
  fetchTuition();
}, [id]);



 const handleApply = async () => {
  if (!isAuthenticated) {
    toast.error("Please login first.");

    navigate("/login", {
      state: { redirectTo: location.pathname, },
    });

    return;
  }

  if (user?.role !== "tutor") {
    toast.error("Only tutors can unlock contact details.");
    return;
  }

  try {
   const res = await unlockContact(id);
   toast.success(res.message);
    setContactUnlocked(true);
     setTuition((prev) => ({ ...prev, parent: res.data.parent,}));
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Unable to unlock contact.");
  } finally {
    setUnlocking(false);
  }
};

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="rounded-3xl bg-white px-8 py-6 shadow">
          <p className="text-lg font-semibold text-gray-700">
            Loading Tuition...
          </p>
        </div>
      </div>
    );
  }

  if (!tuition) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <div className="rounded-3xl bg-white p-8 shadow">
          <h2 className="text-2xl font-bold text-gray-900">
            Tuition Not Found
          </h2>

          <button
            onClick={() => navigate(-1)}
            className="mt-6 rounded-xl bg-black px-6 py-3 text-white"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Top Navbar */}

      <div className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2 text-black transition hover:bg-gray-100"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <h1 className="hidden text-lg font-semibold text-black md:block">
            Tuition Details
          </h1>

        </div>

      </div>

      <div className="mx-auto max-w-7xl px-4 py-6">
                {/* Hero Section */}

        <div className="overflow-hidden rounded-[32px] bg-white shadow-sm">

          <div className="p-3  lg:p-6">

            <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">

              {/* Left */}

              <div className="flex-1">

                <div className="mb-3 flex flex-wrap gap-2">

                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs sm:text-sm text-gray-700">
                    Class {tuition.studentClass}
                  </span>

                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs sm:text-sm text-gray-700">
                    {tuition?.preferredTutorGender?.toUpperCase()} Tutor
                  </span>

                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs sm:text-sm text-gray-700">
                    {tuition.classesPerWeek} Classes / Week
                  </span>

                </div>

                <h1 className="text-2xl font-bold text-gray-700 lg:text-5xl">
                  {tuition.subject}
                </h1>

                <div className="mt-4 flex flex-col gap-2 text-gray-600 sm:flex-row sm:flex-wrap sm:gap-8">

                  <div className="flex items-center gap-2">
                    <MapPin size={25} className="text-blue-700"/>
                    <span>
                      {tuition?.address?.city},{" "}
                      {tuition?.address?.state}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <CalendarDays size={25}  className="text-violet-500"/>
                    <span>
                      Posted{" "}
                      {new Date(
                        tuition.createdAt
                      ).toLocaleDateString()}
                    </span>
                  </div>

                </div>

                {/* Contact */}

                <div className="mt-5 rounded-2xl border border-gray-200 bg-gray-50 p-3 lg:p-5">

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">

                      <Phone
                        size={35}
                        className="text-green-700"
                      />

                      <div>

                        <p className="text-sm text-gray-500">
                          Parent Contact
                        </p>

                        {contactUnlocked ? (
                          <p className="font-semibold text-black">
                            {tuition?.parent?.phone}
                          </p>
                        ) : (
                          <p className="font-semibold text-gray-800">
                            7890XXXXXX
                          </p>
                        )}

                      </div>

                    </div>

                    {!contactUnlocked && (
                      <span className="rounded-full bg-gray-400 px-3 py-1 text-xs font-semibold">
                        Locked
                      </span>
                    )}

                  </div>

                </div>

              </div>

              {/* Budget Card */}

              <div className="w-full rounded-2xl border border-gray-200 bg-gray-50 p-4 lg:p-6 lg:max-w-sm">

            <div className="flex justify-between  items-center ">
              <p className="text-xl font-bold uppercase tracking-wides text-gray-900">
                       Parents Budget :
                </p>

                <p className="text-2xl font-bold bg-amber-300 p-2 rounded-2xl uppercase tracking-wides text-gray-900">
                  ₹ {tuition.fee}
                </p>
            </div>
                

                <div className="mt-5 flex items-center gap-3">

                  <Coins
                    size={38}
                    className="text-yellow-600"
                  />

                  <div>

                    <h2 className="text-3xl font-bold text-black">
                      {tuition.fastCoins}
                    </h2>

                    <p className="text-sm text-gray-500">
                      FastCoins Required
                    </p>

                  </div>

                </div>

                <button
                  disabled={unlocking || contactUnlocked}
                  onClick={handleApply}
                  className={`mt-8 w-full rounded-2xl py-4 text-lg font-semibold transition ${
                    contactUnlocked
                      ? "cursor-not-allowed bg-gray-300 text-gray-600"
                      : "bg-black text-white hover:bg-gray-800"
                  }`}
                >
                  {unlocking
                    ? "Unlocking..."
                    : contactUnlocked
                    ? "Contact Unlocked"
                    : "Unlock Contact"}
                </button>

                <button
                  onClick={() => navigate(-1)}
                  className="mt-4 w-full rounded-2xl border border-gray-300 py-4 font-semibold text-black hover:bg-gray-100"
                >
                  Back
                </button>

              </div>

            </div>

          </div>

        </div>

        {/* Main Content */}

        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_380px]">

          {/* Left Side */}

          <div className="space-y-8"> 

      {/* Tuition Information */}

            <div className="rounded-[30px] bg-white p-3 shadow-sm">

              <div className="mb-6   flex items-center justify-between">

                <h2 className="text-xl   font-bold text-blue-700">
                  Tuition Information
                </h2>

                <span className="rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-gray-200">
                  Details
                </span>

              </div>

              <div className="grid grid-cols-3 gap-2 md:grid-cols-3">

                {/* Subject */}

                <div className="rounded-2xl border border-gray-200 p-3 transition hover:shadow-sm">

                  <GraduationCap size={18} className="mb-3 text-blue-600" />

                  <p className="text-xs uppercase tracking-wide text-gray-500">
                    Subject
                  </p>

                  <h3 className="mt-2 font-semibold text-gray-900">
                    {tuition.subject}
                  </h3>

                </div>

                {/* Class */}

                <div className="rounded-2xl border border-gray-200 p-4 transition hover:shadow-sm">

                  <GraduationCap size={18} className="mb-3 text-yellow-400" />

                  <p className="text-xs uppercase tracking-wide text-gray-500">
                    Class
                  </p>

                  <h3 className="mt-2 font-semibold text-gray-900">
                    {tuition.studentClass}
                  </h3>

                </div>

                {/* Preferred Tutor */}

                <div className="rounded-2xl border border-gray-200 p-4 transition hover:shadow-sm">

                  <UserRound size={18} className="mb-3 text-green-600" />

                  <p className="text-xs uppercase tracking-wide text-gray-500">
                    Tutor
                  </p>

                  <h3 className="mt-2 font-semibold text-gray-900">
                    {tuition?.preferredTutorGender?.toUpperCase()}
                  </h3>

                </div>

                {/* Classes */}

                <div className="rounded-2xl border border-gray-200 p-4 transition hover:shadow-sm">

                  <Clock3 size={18} className="mb-3 text-amber-900" />

                  <p className="text-xs uppercase tracking-wide text-gray-500">
                    Classes
                  </p>

                  <h3 className="mt-2 font-semibold text-gray-900">
                    {tuition.classesPerWeek} / Week
                  </h3>

                </div>

                {/* Budget */}

                <div className="rounded-2xl border border-gray-200 p-4 transition hover:shadow-sm">

                  <IndianRupee size={18} className="mb-3 text-indigo-600" />

                  <p className="text-xs uppercase tracking-wide text-gray-500">
                    Budget
                  </p>

                  <h3 className="mt-2 font-semibold text-gray-900">
                    ₹ {tuition.fee}
                  </h3>

                </div>

                {/* Pincode */}

                <div className="rounded-2xl border border-gray-200 p-4 transition hover:shadow-sm">

                  <MapPin size={18} className="mb-3 text-blue-600" />

                  <p className="text-xs uppercase tracking-wide text-gray-500">
                    Pincode
                  </p>

                  <h3 className="mt-2 font-semibold text-gray-900">
                    {tuition?.address?.pincode}
                  </h3>

                </div>

              </div>

            </div>

            {/* Description */}

            <div className="rounded-[30px] bg-white p-6 shadow-sm">

              <h2 className="text-1xl  font-bold text-gray-200">
                <span className="bg-gray-900 p-2  rounded-2xl">Description</span> 
              </h2>

              <div className="mt-5 h-px bg-gray-200"></div>

              <p className="mt-6 leading-8 text-gray-600 whitespace-pre-line">
                {tuition.description}
              </p>

            </div>

            {/* Address */}

            <div className="rounded-[30px] bg-white p-6 shadow-sm">

              <h2 className="text-1xl font-bold text-gray-100">
                 <span className="bg-gray-900 p-2 rounded-2xl">Address</span>
              </h2>

              <div className="mt-3 h-px bg-gray-200"></div>

              <div className="mt-4 grid grid-cols-2 gap-4">

  <div className="rounded-xl border border-gray-200 p-4">
    <p className="text-xs uppercase tracking-wide text-gray-500">
      City
    </p>
    <h3 className="mt-1 font-semibold text-gray-900">
      {tuition?.address?.city}
    </h3>
  </div>

  <div className="rounded-xl border border-gray-200 p-4">
    <p className="text-xs uppercase tracking-wide text-gray-500">
      State
    </p>
    <h3 className="mt-1 font-semibold text-gray-900">
      {tuition?.address?.state}
    </h3>
  </div>

  <div className="rounded-xl border border-gray-200 p-4">
    <p className="text-xs uppercase tracking-wide text-gray-500">
      Country
    </p>
    <h3 className="mt-1 font-semibold text-gray-900">
      {tuition?.address?.country}
    </h3>
  </div>

  <div className="rounded-xl border border-gray-200 p-4">
    <p className="text-xs uppercase tracking-wide text-gray-500">
      Pincode
    </p>
    <h3 className="mt-1 font-semibold text-gray-900">
      {tuition?.address?.pincode}
    </h3>
  </div>

</div>

            </div>

          </div>
                
        </div>

      </div>

      {/* Mobile Bottom Bar */}

      <div className="fixed bottom-0 left-0 right-0 border-t border-gray-200 bg-white p-4 shadow-2xl lg:hidden">

        <div className="flex items-center gap-3">

          <button
            onClick={handleApply}
            disabled={unlocking || contactUnlocked}
            className={`flex-1 rounded-xl py-3 font-semibold transition ${
              contactUnlocked
                ? "cursor-not-allowed bg-gray-300 text-gray-600"
                : "bg-black text-white hover:bg-gray-800"
            }`}
          >
            {unlocking
              ? "Unlocking..."
              : contactUnlocked
              ? "Unlocked"
              : `Unlock (${tuition.fastCoins} Coins)`}
          </button>

          <button
            onClick={() => navigate(-1)}
            className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-black hover:bg-gray-100"
          >
            Back
          </button>

        </div>

      </div>

    </div>
  );
};

export default TuitionDetailsPage;
