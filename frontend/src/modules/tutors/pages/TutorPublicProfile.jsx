// src/modules/tutors/pages/TutorPublicProfile.jsx

import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Star,
  MapPin,
  GraduationCap,
  Clock3,
  IndianRupee,
  ShieldCheck,
  Lock,
  Video,
  Home,
  Languages,
  BadgeCheck,
} from "lucide-react";

import { dummyTutors } from "../../home/data/dummyTutors.js";

export default function TutorPublicProfile() {

  const { id } =
    useParams();

  const tutor =
    useMemo(
      () =>
        dummyTutors.find(
          (
            item
          ) =>
            item.id ===
            Number(id)
        ),
      [id]
    );

  if (!tutor) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <h2 className="text-3xl font-bold">
          Tutor not found
        </h2>
      </div>
    );
  }

  const isOnline =
    tutor.teachingMode?.includes(
      "Online"
    );

  const isOffline =
    tutor.teachingMode?.includes(
      "Offline"
    );

  return (
    <div className="min-h-screen bg-[#f8fafc] py-10">

      <div className="mx-auto max-w-[1500px] px-4 md:px-8">

        <div className="grid gap-8 lg:grid-cols-[1fr_370px]">

          {/* LEFT */}
          <div className="space-y-8">

            {/* HERO */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="overflow-hidden rounded-[40px] border border-slate-200 bg-white shadow-sm"
            >

              <div className="p-8 md:p-10">

                <div className="flex flex-col gap-8 lg:flex-row">

                  {/* IMAGE */}
                  <motion.img
                    whileHover={{
                      scale: 1.03,
                    }}
                    src={
                      tutor.profilePhoto
                    }
                    alt={
                      tutor.name
                    }
                    className="h-44 w-44 rounded-[40px] object-cover ring-4 ring-slate-100"
                  />

                  {/* INFO */}
                  <div className="flex-1">

                    <div className="flex flex-wrap items-center gap-3">

                      <h1 className="text-4xl font-black text-slate-900">
                        {
                          tutor.name
                        }
                      </h1>

                      {tutor.premium && (
                        <div className="flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700">
                          <BadgeCheck
                            size={16}
                          />
                          Premium Tutor
                        </div>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap gap-4 text-slate-500">

                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        {
                          tutor.location
                        }
                      </div>

                      <div className="flex items-center gap-2">
                        <Star
                          size={16}
                          className="fill-yellow-400 text-yellow-400"
                        />
                        {
                          tutor.rating
                        }{" "}
                        (
                        {
                          tutor.reviews
                        }{" "}
                        Reviews)
                      </div>

                      <div className="flex items-center gap-2">
                        <Clock3 size={16} />
                        {
                          tutor.experience
                        }
                      </div>
                    </div>

                    {/* SUBJECTS */}
                    <div className="mt-6 flex flex-wrap gap-3">

                      {tutor.subjects?.map(
                        (
                          subject
                        ) => (
                          <span
                            key={
                              subject
                            }
                            className="rounded-full bg-slate-100 px-4 py-2 font-medium text-slate-700"
                          >
                            {
                              subject
                            }
                          </span>
                        )
                      )}
                    </div>

                    {/* BIO */}
                    <p className="mt-8 max-w-4xl text-lg leading-8 text-slate-600">
                      {
                        tutor.bio
                      }
                    </p>

                    {/* MODE */}
                    <div className="mt-8 flex flex-wrap gap-3">

                      {isOnline && (
                        <div className="flex items-center gap-2 rounded-full bg-blue-50 px-5 py-3 font-medium text-blue-700">

                          <Video
                            size={18}
                          />

                          Online Classes
                        </div>
                      )}

                      {isOffline && (
                        <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-5 py-3 font-medium text-emerald-700">

                          <Home
                            size={18}
                          />

                          Offline Classes
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ABOUT */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.1,
              }}
              className="rounded-[36px] border border-slate-200 bg-white p-8 shadow-sm"
            >

              <h2 className="text-2xl font-black text-slate-900">
                About Tutor
              </h2>

              <p className="mt-5 text-slate-600 leading-8">
                {
                  tutor.bio
                }{" "}
                Passionate educator
                focused on helping
                students achieve
                academic excellence
                through practical
                learning and
                personalized guidance.
              </p>
            </motion.div>

            {/* REVIEWS */}
            <motion.div
              className="rounded-[36px] border border-slate-200 bg-white p-8 shadow-sm"
            >

              <h2 className="text-2xl font-black text-slate-900">
                Student Reviews
              </h2>

              <div className="mt-6 space-y-5">

                {[1, 2, 3].map(
                  (
                    item
                  ) => (
                    <div
                      key={
                        item
                      }
                      className="rounded-[28px] bg-slate-50 p-5"
                    >

                      <div className="flex items-center gap-3">

                        <img
                          src={`https://i.pravatar.cc/100?img=${item}`}
                          className="h-12 w-12 rounded-full"
                        />

                        <div>
                          <h4 className="font-bold text-slate-900">
                            Parent{" "}
                            {
                              item
                            }
                          </h4>

                          <div className="flex text-yellow-400">
                            ★★★★★
                          </div>
                        </div>
                      </div>

                      <p className="mt-4 leading-7 text-slate-600">
                        Great tutor with
                        excellent teaching
                        skills. My child
                        improved
                        significantly.
                      </p>
                    </div>
                  )
                )}
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDEBAR */}
          <motion.div
            initial={{
              opacity: 0,
              x: 20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            className="lg:sticky lg:top-8 lg:h-fit"
          >

            <div className="rounded-[40px] border border-slate-200 bg-white p-7 shadow-sm">

              <div className="flex items-center gap-2 text-4xl font-black text-slate-900">

                <IndianRupee
                  size={32}
                />

                {
                  tutor.hourlyRate
                }

                <span className="text-base font-medium text-slate-500">
                  /hour
                </span>
              </div>

              {/* Hidden Contact */}
              <div className="mt-7 rounded-[28px] border border-slate-200 bg-slate-50 p-6">

                <div className="flex items-center gap-3">

                  <div className="rounded-2xl bg-slate-900 p-3 text-white">
                    <Lock
                      size={20}
                    />
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Contact Hidden
                    </h3>

                    <p className="text-sm text-slate-500">
                      Login to view
                      contact details
                    </p>
                  </div>
                </div>
              </div>

              <button className="mt-6 w-full rounded-[24px] bg-slate-900 px-6 py-4 font-semibold text-white transition hover:bg-black">
                Request Contact
              </button>

              <button className="mt-4 w-full rounded-[24px] border border-slate-200 bg-white px-6 py-4 font-semibold text-slate-700 transition hover:bg-slate-50">
                Book Demo Class
              </button>

              {/* EXTRA */}
              <div className="mt-8 space-y-5 border-t border-slate-100 pt-7">

                <div className="flex items-center gap-3 text-slate-600">
                  <Languages
                    size={18}
                  />
                  English, Hindi
                </div>

                <div className="flex items-center gap-3 text-slate-600">
                  <ShieldCheck
                    size={18}
                  />
                  Verified Tutor
                </div>

                <div className="flex items-center gap-3 text-slate-600">
                  <GraduationCap
                    size={18}
                  />
                  Demo Class Available
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}