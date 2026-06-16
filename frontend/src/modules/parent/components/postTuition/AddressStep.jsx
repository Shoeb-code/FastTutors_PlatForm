import { motion } from "framer-motion";
import { Globe, MapPinned, MapPin, Building2, Home, Mailbox,ShieldCheck,} from "lucide-react";

export default function AddressStep({formData,updateFormData,}) {

  return (
    <motion.div
      initial={{opacity: 0, y: 15,}}
      animate={{ opacity: 1, y: 0,}}
      transition={{ duration: 0.3, }}
      className="space-y-10"
    >

      {/* HEADER */}
      <div>

        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2">

          <MapPin
            size={16}
            className="text-emerald-600"
          />

          <span className="text-sm font-semibold text-emerald-700">
            Tuition Location
          </span>
        </div>

        <h2 className="mt-5 text-3xl font-black text-slate-900">
          Where should tutoring happen?
        </h2>

        <p className="mt-3 max-w-2xl leading-7 text-slate-500">
          This helps tutors know the exact teaching location and improves
          local tutor matching.
        </p>
      </div>

      {/* COUNTRY + STATE */}
      <div className="grid gap-6 md:grid-cols-2">

        {/* Country */}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Country
          </label>

          <div className="group relative">

            <Globe
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Country"
              value={ formData.country }
              onChange={(e) => updateFormData("country", e.target.value)
              }
              className="h-16 w-full rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white"
            />
          </div>
        </div>

        {/* State */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            State
          </label>

          <div className="group relative">

            <MapPinned
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="State"
              value={formData.state}
              onChange={(e) => updateFormData("state", e.target.value )}
              className="h-16 w-full rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* CITY + AREA */}
      <div className="grid gap-6 md:grid-cols-2">

        {/* City */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            City
          </label>

          <div className="group relative">

            <Building2
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="City"
              value={formData.city }
              onChange={(e) =>updateFormData( "city", e.target.value)
              }
              className="h-16 w-full rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white"
            />
          </div>
        </div>

        {/* Area */}
        <div>

          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Area / Locality
          </label>

          <div className="group relative">

            <MapPin
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Area or locality"
              value={ formData.area }
              onChange={(e) => updateFormData( "area", e.target.value )
              }
              className="h-16 w-full rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white"
            />
          </div>
        </div>
      </div>

      {/* FULL ADDRESS */}
      <div>

        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Full Address
        </label>

        <div className="relative">

          <Home
            size={20}
            className="absolute left-5 top-6 text-slate-400"
          />

          <textarea
            rows={5}
            placeholder="House no, street, landmark..."
            value={ formData.address }
            onChange={(e) => updateFormData("address", e.target.value )
            }
            className="w-full rounded-[28px] border border-slate-200 bg-slate-50 pl-14 pr-5 pt-5 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white"
          />
        </div>
      </div>

      {/* PINCODE */}
      <div>

        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Pincode
        </label>

        <div className="group relative">

          <Mailbox
            size={20}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="number"
            placeholder="Enter pincode"
            value={ formData.pincode }
            onChange={(e) => updateFormData( "pincode", e.target.value )
            }
            className="h-16 w-full rounded-[24px] border border-slate-200 bg-slate-50 pl-14 pr-5 text-slate-900 outline-none transition duration-300 placeholder:text-slate-400 focus:border-slate-900 focus:bg-white"
          />
        </div>
      </div>

      {/* INFO CARD */}
      <motion.div whileHover={{ y: -3, }}
        className="rounded-[30px] border border-blue-100 bg-blue-50 p-5"
      >

        <div className="flex items-start gap-4">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[18px] bg-white">

            <ShieldCheck
              size={22}
              className="text-blue-600"
            />
          </div>

          <div>

            <h3 className="font-bold text-slate-900">
              Address stays private
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-600">
              Your exact location is only shown to matched
              tutors and helps us recommend nearby  educators.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}