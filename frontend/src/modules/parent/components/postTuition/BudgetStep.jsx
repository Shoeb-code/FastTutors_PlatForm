import { motion } from "framer-motion";

import { IndianRupee,BadgeDollarSign,FileText,CircleDollarSign,} from "lucide-react";

export default function BudgetStep({ formData, updateFormData,}) {
  const feeOptions = [ 1000, 2000, 3000, 5000, 7000, 10000, 15000,20000, ];

  return (
    <motion.div
      initial={{ opacity: 0,y: 15,}}
      animate={{opacity: 1,y: 0,}}
      transition={{ duration: 0.3,}}
      className="space-y-10"
    >

      {/* HEADER */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2">

          <BadgeDollarSign
            size={16}
            className="text-amber-600"
          />

          <span className="text-sm font-semibold text-amber-700">
            Budget & Expectations
          </span>
        </div>

        <h2 className="mt-5 text-3xl font-black text-slate-900">
          Set your tuition budget
        </h2>

        <p className="mt-3 max-w-2xl leading-7 text-slate-500">
          Tutors matching your budget are prioritized, 
          helping you receive better responses.
        </p>
      </div>

      {/* FEE INPUT */}
      <div>

        <label className="mb-3 block text-sm font-semibold text-slate-700">
          Monthly Tuition Fee
        </label>

        <div className="relative">

          <IndianRupee
            size={20}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="number"
            placeholder="Enter monthly budget"
            value={formData.fee }
            onChange={(e) => updateFormData("fee",e.target.value) }
            className="h-16 w-full rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-lg font-semibold text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white"
          />
        </div>
      </div>

      {/* QUICK FEE OPTIONS */}
      <div>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Quick Select
        </label>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

          {feeOptions.map(( amount) => {

              const isSelected = Number( formData.fee ) === amount;

              return (
                <motion.button
                  key={amount}
                  whileHover={{ y: -2, }}
                  whileTap={{ scale: 0.98, }}
                  onClick={() => updateFormData("fee",amount ) }
                  className={`rounded-[22px] border p-4 font-bold transition-all duration-300

                  ${
                    isSelected
                      ? "border-slate-900 bg-slate-900 text-white shadow-lg"

                      : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }
                  `}
                >
                  ₹{amount}
                </motion.button>
              );
            }
          )}
        </div>
      </div>

      {/* NEGOTIABLE */}
      <div>

        <label className="mb-4 block text-sm font-semibold text-slate-700">
          Budget Negotiable?
        </label>

        <div className="grid grid-cols-2 gap-4">

          {/* YES */}
          <motion.button
            whileHover={{ y: -2, }}
            whileTap={{scale: 0.98,}}
            onClick={() => updateFormData("isNegotiable",true)
            }
            className={`rounded-[26px] border p-6 transition duration-300

            ${
              formData.isNegotiable
                ? "border-slate-900 bg-slate-900 text-white shadow-lg"
                : "border-slate-200 bg-white text-slate-700"
            }
            `}
          >

            <div className="flex flex-col items-center text-center">

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-[20px]

                ${
                  formData.isNegotiable
                    ? "bg-white/10"
                    : "bg-slate-100"
                }
                `}
              >
                <CircleDollarSign size={24} />
              </div>

              <h3 className="mt-4 text-lg font-bold">
                Yes
              </h3>

              <p
                className={`mt-1 text-sm

                ${
                  formData.isNegotiable
                    ? "text-slate-300"
                    : "text-slate-500"
                }
                `}
              >
                Open to discussion
              </p>
            </div>
          </motion.button>

          {/* NO */}
          <motion.button
            whileHover={{ y: -2, }}
            whileTap={{ scale: 0.98, }}

            onClick={() => updateFormData("isNegotiable",false) }
            className={`rounded-[26px] border p-6 transition duration-300

            ${
              !formData.isNegotiable
                ? "border-slate-900 bg-slate-900 text-white shadow-lg"
                : "border-slate-200 bg-white text-slate-700"
            }
            `}
          >

            <div className="flex flex-col items-center text-center">

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-[20px]
                ${
                  !formData.isNegotiable ? "bg-white/10" : "bg-slate-100" } `}
              >
                <CircleDollarSign size={24} />
              </div>

              <h3 className="mt-4 text-lg font-bold">
                No
              </h3>

              <p
                className={`mt-1 text-sm
                ${ !formData.isNegotiable ? "text-slate-300" : "text-slate-500" } `}
              >
                Fixed budget
              </p>
            </div>
          </motion.button>
        </div>
      </div>

      {/* DESCRIPTION */}
      <div>

        <label className="mb-3 block text-sm font-semibold text-slate-700">
          Additional Notes
          <span className="ml-2 text-slate-400">
            (Optional)
          </span>
        </label>

        <div className="relative">

          <FileText
            size={20}
            className="absolute left-5 top-6 text-slate-400"
          />

          <textarea
            rows={6}
            placeholder="Example: Looking for an experienced tutor for CBSE Class 10 Maths board preparation..."
            value={ formData.description }
            onChange={(e) => updateFormData("description",e.target.value ) }
            className="w-full rounded-[28px] border border-slate-200 bg-slate-50 pl-14 pr-5 pt-5 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white"
          />
        </div>
      </div>

      {/* INFO CARD */}
      <motion.div
        whileHover={{ y: -3, }}
        className="rounded-[30px] border border-emerald-100 bg-emerald-50 p-5"
      >

        <div className="flex items-start gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-white">

            <BadgeDollarSign  size={22} className="text-emerald-600" />
          </div>

          <div>

            <h3 className="font-bold text-slate-900">
              Better budget = better matches
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Realistic budgets help experienced tutors
              respond faster and increase quality matches.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}