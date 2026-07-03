// src/modules/tutor/pages/AppliedTuitionDetailsPage.jsx

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {ArrowLeft,Phone,Mail,MapPin,CalendarDays,GraduationCap,IndianRupee,Clock3,UserRound,Coins,BookOpen,Home,CheckCircle2, BadgeCheck,User,MessageCircle} from "lucide-react";

import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../../services/api";

export default function AppliedTuitionDetailsPage() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => { 
    fetchDetails();
   }, [id]);

  const fetchDetails = async () => {
    try {
      const response = await api.get(`/tutor/applied-tuitions/${id}`);
      setData(response.data.data);
    } catch (error) {
      toast.error(error.response?.data?.message ||"Failed to load tuition details");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">

        <div className="space-y-3 text-center">

          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />

          <p className="text-slate-500">
            Loading Tuition...
          </p>

        </div>

      </div>
    );
  }

  if (!data) {

    return (
      <div className="flex min-h-screen items-center justify-center">

        <h2 className="text-xl font-bold">
          Tuition Not Found
        </h2>

      </div>
    );
  }

  const tuition = data.tuition;
  const application = data.application;
  const parent = tuition.parentId;

  return (

    <div className="min-h-screen bg-slate-50">

      <div className="mx-auto max-w-7xl p-6">

        {/* Back */}

        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 rounded-xl border border-slate-700 bg-gray-300 px-4 py-2 text-sm font-semibold shadow-sm text-black hover:bg-slate-50"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Hero */}

      <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
         className="relative overflow-hidden rounded-3xl border border-slate-700 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-5 sm:p-6 lg:p-8 shadow-2xl"
         >
  {/* Glow */}
  <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-blue-500/15 blur-3xl" />
  <div className="absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl" />

  <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

    {/* Left */}
    <div className="flex-1">

      <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
        📚 {tuition.subject}
      </span>

      <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
        {tuition.studentClass}
        <span className="mx-2 text-blue-400">•</span>
        {tuition.board}
      </h1>

      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
        {tuition.description}
      </p>

    </div>

    {/* Right */}
    <motion.div
      whileHover={{ y: -3 }}
      className="w-full rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl lg:max-w-xs"
    >
      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
        Monthly Budget
      </p>

      <h2 className="mt-2 text-3xl font-extrabold text-emerald-400 sm:text-4xl">
        ₹{tuition.fee}
      </h2>

      <div className="mt-5 flex items-center gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-3">
        <div className="rounded-lg bg-yellow-500/20 p-2">
          <Coins size={18} className="text-yellow-400" />
        </div>

        <div>
          <p className="text-xs text-slate-400">
            Coins Used
          </p>
          <p className="font-semibold text-white">
            {application.coinsUsed}
          </p>
        </div>
      </div>
    </motion.div>

  </div>
</motion.div>

        {/* Cards */}

        <div className="mt-8 grid gap-6 lg:grid-cols-3">

          {/* Left */}

          <div className="space-y-6 lg:col-span-2">

            {/* Tuition Overview */}

            <Card title="Tuition Overview">

              <GridItem
                icon={GraduationCap}
                label="Subject"
                value={tuition.subject}
              />

              <GridItem
                icon={BookOpen}
                label="Class"
                value={tuition.studentClass}
              />

              <GridItem
                icon={IndianRupee}
                label="Fee"
                value={`₹${tuition.fee}`}
              />

              <GridItem
                icon={Clock3}
                label="Teaching Mode"
                value={tuition.teachingMode}
              />

              <GridItem
                icon={UserRound}
                label="Preferred Tutor"
                value={tuition.preferredTutorGender}
              />

              <GridItem
                icon={CalendarDays}
                label="Start Date"
                value={ tuition.startDate? new Date(tuition.startDate).toLocaleDateString()
                    : "Flexible"
                }
              />

            </Card>

            {/* Student Details */}

            <Card title="Student Details">

              <GridItem
                icon={BookOpen}
                label="Board"
                value={tuition.board}
              />

              <GridItem
                icon={GraduationCap}
                label="Students"
                value={tuition.numberOfStudents}
              />

              <GridItem
                icon={Clock3}
                label="Classes / Week"
                value={tuition.classesPerWeek}
              />

              <GridItem
                icon={BadgeCheck}
                label="Experience"
                value={tuition.experienceRequired}
              />

            </Card>

                        {/* Address */}

                        <Card title="Location">

                     <GridItem
                          icon={MapPin}
                          label="City"
                          value={tuition.address?.city}
                        />

 <GridItem
  icon={MapPin}
  label="Area"
  value={tuition.address?.area}
/>

<GridItem
  icon={Home}
  label="Address"
  value={tuition.address?.fullAddress}
/>

<GridItem
  icon={MapPin}
  label="Pincode"
  value={tuition.address?.pincode}
/>

</Card>

</div>

{/* RIGHT SIDE */}

<div className="space-y-6">

{/* Parent */}

<Card title="Parent Details">
  <div className="space-y-5">

    {/* Parent Name */}
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100">
        <User className="h-5 w-5 text-blue-600" />
      </div>

      <div>
        <p className="text-xs uppercase tracking-wider text-slate-400">
          Parent Name
        </p>
        <h3 className="font-semibold text-slate-900">
          {parent?.name}
        </h3>
      </div>
    </div>

    {/* Phone */}
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100">
        <Phone className="h-5 w-5 text-green-600" />
      </div>

      <div>
        <p className="text-xs uppercase tracking-wider text-slate-400">
          Phone
        </p>
        <h3 className="font-medium text-slate-800">
          {parent?.phone}
        </h3>
      </div>
    </div>

    {/* Email */}
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100">
        <Mail className="h-5 w-5 text-purple-600" />
      </div>

      <div >
        <p className="text-xs uppercase tracking-wider text-slate-400">
          Email
        </p>

        <h3 className="font-medium text-slate-800">
          {parent?.email}
        </h3>
      </div>
    </div>


  </div>

  {/* Divider */}
  <div className="my-6 h-px bg-slate-200" />

  {/* Buttons */}
  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
  <a
    href={`tel:${parent?.phone}`}
    className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 font-medium text-white transition hover:bg-green-700"
  >
    <Phone size={18} />
    <span>Call</span>
  </a>

  <a
    href={`mailto:${parent?.email}`}
    className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 font-medium text-slate-800 transition hover:bg-slate-50"
  >
    <Mail size={18} />
    <span>Email</span>
  </a>

  <a
    href={`https://wa.me/91${parent?.phone}`}
    target="_blank"
    rel="noreferrer"
    className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-medium text-white transition hover:brightness-110"
  >
    <MessageCircle size={18} />
    <span>WhatsApp</span>
  </a>
</div>
</Card>

{/* Application */}

<Card title="Application Status">

<div className="space-y-5">

  <StatusItem
    label="Applied On"
    value={new Date(application.appliedAt).toLocaleDateString("en-IN")}
  />

  <StatusItem
    label="Coins Used"
    value={`${application.coinsUsed} Coins`}
  />

  <div>

    <p className="text-xs uppercase tracking-wide text-slate-400">
      Current Status
    </p>

    <span className="mt-2 inline-flex rounded-full bg-yellow-100 px-4 py-2 text-sm font-semibold capitalize text-yellow-700">

      {application.status}

    </span>

  </div>

</div>

</Card>

</div>
</div>
</div>
</div>

             );

              }

/* ---------------- COMPONENTS ---------------- */

function Card({title,children,}) {

return (
<motion.div
initial={{opacity: 0,y: 15,}}
animate={{opacity: 1,y: 0,}}

className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"

>

<h2 className="mb-6 text-xl font-bold text-slate-900">

{title}

</h2>

<div className="grid gap-4 md:grid-cols-2">

{children}

</div>

</motion.div>

);

}

function GridItem({

icon: Icon,

label,

value,

}) {

return (

<div className="rounded-2xl bg-slate-50 p-4">

<div className="flex items-center gap-2">

<Icon
size={16}
className="text-slate-500"
/>

<span className="text-xs uppercase tracking-wide text-slate-400">

{label}

</span>

</div>

<h4 className="mt-2 font-semibold capitalize text-slate-900">

{value || "N/A"}

</h4>

</div>

);

}

function StatusItem({

label,

value,

}) {

return (

<div>

<p className="text-xs uppercase tracking-wide text-slate-400">

{label}

</p>

<h4 className="mt-1 font-semibold text-slate-900">

{value}

</h4>

</div>

);

}