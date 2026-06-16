import { motion } from "framer-motion";
import {UserRound,Users,MonitorSmartphone,House,BadgeCheck,Briefcase,} from "lucide-react";

export default function TutorPreferenceStep({formData,updateFormData,}) {

  const tutorGender = [
    {
      label: "Male",
      value: "male",
      icon: UserRound,
    },

    {
      label: "Female",
      value: "female",
      icon: UserRound,
    },

    {
      label: "Any",
      value: "any",
      icon: Users,
    },
  ];

  const teachingModes = [
    {
      label: "Online",
      value: "online",
      icon:
        MonitorSmartphone,
    },

    {
      label: "Offline",
      value: "offline",
      icon: House,
    },

    {
      label: "Both",
      value: "both",
      icon:
        BadgeCheck,
    },
  ];

  const experienceLevels = [
    "0-1 Years",
    "1-3 Years",
    "3-5 Years",
    "5+ Years",
    "Expert",
  ];

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.3,
      }}
      className="space-y-10"
    >

      {/* HEADER */}
      <div>

        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2">

          <BadgeCheck
            size={16}
            className="text-emerald-600"
          />

          <span className="text-sm font-semibold text-emerald-700">
            Tutor Preferences
          </span>
        </div>

        <h2 className="mt-5 text-3xl font-black text-slate-900">
          What kind of tutor
          are you looking for?
        </h2>

        <p className="mt-3 max-w-2xl leading-7 text-slate-500">
          Select your preferred
          tutor type and teaching
          mode to get better
          matches.
        </p>
      </div>

      {/* GENDER */}
      <div>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Preferred Tutor Gender
        </label>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {tutorGender.map((item) => {
              const isSelected =formData.preferredTutorGender === item.value;
              const Icon = item.icon;

              return (
                <motion.button
                key={ item.value }
                whileHover={{ y: -4, }}
                whileTap={{scale: 0.98, }}
                onClick={() => updateFormData( "preferredTutorGender",item.value)}
                className={`rounded-[28px] border p-6 transition-all duration-300
                  ${
                    isSelected ? "border-slate-900 bg-slate-900 text-white shadow-xl"
                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300" }
                  `}
                >

                  <div className="flex flex-col items-center text-center">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-[20px]
                      ${ isSelected ? "bg-white/10" : "bg-slate-100" } `}
                    >
                      <Icon size={24} />
                    </div>

                    <h3 className="mt-4 text-lg font-bold">
                      { item.label  }
                    </h3>
                  </div>
                </motion.button>
              );
            }
          )}
        </div>
      </div>

      {/* TEACHING MODE */}
      <div>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Teaching Mode
        </label>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {teachingModes.map(( mode ) => {
              const isSelected = formData.teachingMode ===  mode.value;
              const Icon = mode.icon;

              return (
                <motion.button
                  key={ mode.value }
                  whileHover={{ y: -4, }}
                  whileTap={{ scale: 0.98, }}
                  onClick={() =>updateFormData("teachingMode", mode.value  )}
                  className={`rounded-[28px] border p-6 transition-all duration-300

                  ${
                    isSelected
                      ? "border-slate-900 bg-slate-900 text-white shadow-xl"

                      : "border-slate-200 bg-white text-slate-700"
                  }
                  `}
                >

                  <div className="flex flex-col items-center text-center">

                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-[20px]

                      ${ isSelected ? "bg-white/10" : "bg-slate-100"}
                      `}
                    >
                      <Icon
                        size={24}
                      />
                    </div>

                    <h3 className="mt-4 text-lg font-bold">
                      { mode.label }
                    </h3>
                  </div>
                </motion.button>
              );
            }
          )}
        </div>
      </div>

      {/* EXPERIENCE */}
      <div>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Preferred Experience
        </label>

        <div className="relative">

          <Briefcase
            size={20}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <select
            value={ formData.experienceRequired }
            onChange={(e) => updateFormData( "experienceRequired", e.target.value)
            }
            className="h-16 w-full appearance-none rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 font-medium text-slate-900 outline-none transition duration-300 focus:border-slate-900 focus:bg-white"
          >

            <option value="">
              Select preferred experience
            </option>

            {experienceLevels.map(( level ) => (
                <option key={level} value={level} > {level} </option> ) )}
          </select>
        </div>
      </div>
    </motion.div>
  );
}