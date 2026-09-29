import { useState } from "react";
import { motion } from "framer-motion";
import {
  Globe,
  MapPinned,
  Building2,
  MapPin,
  Home,
  Mailbox,
  ShieldCheck,
  LocateFixed,
  Loader2,
  Navigation,
} from "lucide-react";
import toast from "react-hot-toast";
import { AddressAutofill } from "@mapbox/search-js-react";

import {getCurrentLocation,reverseGeocode,parseMapboxAddress,} from "../../../../services/mapboxLocation.js";

export default function AddressStep({
  formData,
  updateFormData,
  errors = {},
}) {
  const [locationLoading, setLocationLoading] = useState(false);

  const mapboxToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

  // --------------------------------------------------
  // UPDATE ALL ADDRESS FIELDS
  // --------------------------------------------------
  const applyLocationData = (addressData) => {
    updateFormData(
      "country",
      addressData.country || "India"
    );

    updateFormData(
      "state",
      addressData.state || ""
    );

    updateFormData(
      "city",
      addressData.city || ""
    );

    updateFormData(
      "area",
      addressData.area || ""
    );

    updateFormData(
      "address",
      addressData.address || ""
    );

    updateFormData(
      "pincode",
      addressData.pincode || ""
    );

    updateFormData(
      "latitude",
      addressData.latitude ?? null
    );

    updateFormData(
      "longitude",
      addressData.longitude ?? null
    );
  };

  // --------------------------------------------------
  // MAPBOX ADDRESS SELECTED
  // --------------------------------------------------
  const handleAddressRetrieve = (response) => {
    const feature = response?.features?.[0];

    if (!feature) return;

    const addressData = parseMapboxAddress(feature);

    applyLocationData(addressData);
  };

  // --------------------------------------------------
  // CURRENT LOCATION
  // --------------------------------------------------
  const handleUseCurrentLocation = async () => {
    try {
      setLocationLoading(true);

      const location = await getCurrentLocation();

      const result = await reverseGeocode(
        location.latitude,
        location.longitude
      );

      const feature = result?.features?.[0];

      if (!feature) {
        throw new Error(
          "No address could be found for your current location."
        );
      }

      const addressData = parseMapboxAddress(feature);

      applyLocationData(addressData);

      toast.success("Current location detected successfully");
    } catch (error) {
      toast.error(
        error?.message ||
          "Unable to detect your current location."
      );
    } finally {
      setLocationLoading(false);
    }
  };

  // --------------------------------------------------
  // PINCODE HANDLER
  // --------------------------------------------------
  const handlePincodeChange = (e) => {
    const value = e.target.value
      .replace(/\D/g, "")
      .slice(0, 6);

    updateFormData("pincode", value);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      onSubmit={(e) => e.preventDefault()}
      className="space-y-5 sm:space-y-6"
    >
      {/* =====================================================
          HEADER
      ====================================================== */}
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1">
          <MapPin
            size={14}
            className="text-emerald-600"
          />

          <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-700 sm:text-xs">
            Tuition Location
          </span>
        </div>

        <h2 className="mt-3 text-xl font-black tracking-tight text-slate-900 sm:mt-4 sm:text-3xl">
          Where should tutoring happen?
        </h2>

        <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-slate-600 sm:text-sm">
          Search your address or use your current location.
          We'll automatically fill the location details to
          help match you with nearby tutors.
        </p>
      </div>

      {/* =====================================================
          LOCATION SEARCH CARD
      ====================================================== */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <label className="block text-sm font-bold text-slate-800">
              Search your address
              <span className="ml-1 text-red-500">*</span>
            </label>

            <p className="mt-0.5 text-[11px] text-slate-500 sm:text-xs">
              Start typing your house, street, area or
              pincode.
            </p>
          </div>

          {/* CURRENT LOCATION BUTTON */}
          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={locationLoading}
            className="
              inline-flex
              shrink-0
              items-center
              justify-center
              gap-2
              rounded-xl
              border
              border-slate-200
              bg-slate-50
              px-3.5
              py-2.5
              text-xs
              font-bold
              text-slate-700
              transition-all
              hover:border-blue-200
              hover:bg-blue-50
              hover:text-blue-700
              active:scale-[0.98]
              disabled:cursor-not-allowed
              disabled:opacity-60
              sm:text-sm
            "
          >
            {locationLoading ? (
              <Loader2
                size={15}
                className="animate-spin"
              />
            ) : (
              <LocateFixed
                size={15}
                className="text-blue-600"
              />
            )}

            {locationLoading
              ? "Detecting..."
              : "Use current location"}
          </button>
        </div>

        {/* MAPBOX ADDRESS AUTOCOMPLETE */}
        {mapboxToken ? (
          <AddressAutofill
            accessToken={mapboxToken}
            options={{
              country: "IN",
              language: "en",
            }}
            onRetrieve={handleAddressRetrieve}
          >
            <div className="relative">
              <Home
                size={18}
                className="
                  pointer-events-none
                  absolute
                  left-4
                  top-1/2
                  z-10
                  -translate-y-1/2
                  text-slate-400
                "
              />

              <input
                type="text"
                name="address-line1"
                autoComplete="address-line1"
                placeholder="Search house, street, area or pincode..."
                value={formData.address || ""}
                onChange={(e) =>
                  updateFormData(
                    "address",
                    e.target.value
                  )
                }
                className={`
                  h-12
                  w-full
                  rounded-xl
                  border
                  bg-slate-50
                  pl-11
                  pr-4
                  text-sm
                  font-semibold
                  text-slate-900
                  outline-none
                  transition-all
                  placeholder:font-normal
                  placeholder:text-slate-400
                  focus:bg-white
                  focus:ring-4
                  ${
                    errors.address
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/5"
                      : "border-slate-200 focus:border-slate-900 focus:ring-slate-900/5"
                  }
                `}
              />
            </div>
          </AddressAutofill>
        ) : (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
            Mapbox access token is not configured.
          </div>
        )}

        {errors.address && (
          <p className="mt-1.5 text-xs font-medium text-red-500">
            {errors.address}
          </p>
        )}

        <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500">
          <Navigation size={12} />
          <span>
            Select an address from the suggestions to
            automatically fill location details.
          </span>
        </div>
      </div>

      {/* =====================================================
          COUNTRY + STATE
      ====================================================== */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* COUNTRY */}
        <div>
          <label className="mb-1.5 block text-sm font-bold text-slate-700">
            Country
            <span className="ml-1 text-red-500">*</span>
          </label>

          <div className="relative">
            <Globe
              size={16}
              className="
                pointer-events-none
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="text"
              name="country"
              autoComplete="country-name"
              placeholder="Country"
              value={formData.country || ""}
              onChange={(e) =>
                updateFormData(
                  "country",
                  e.target.value
                )
              }
              className={`
                h-11
                w-full
                rounded-xl
                border
                bg-slate-50
                pl-10
                pr-4
                text-sm
                font-semibold
                text-slate-900
                outline-none
                transition-all
                placeholder:font-normal
                placeholder:text-slate-400
                focus:bg-white
                focus:border-slate-900
                ${
                  errors.country
                    ? "border-red-400"
                    : "border-slate-200"
                }
              `}
            />
          </div>

          {errors.country && (
            <p className="mt-1 text-xs font-medium text-red-500">
              {errors.country}
            </p>
          )}
        </div>

        {/* STATE */}
        <div>
          <label className="mb-1.5 block text-sm font-bold text-slate-700">
            State
            <span className="ml-1 text-red-500">*</span>
          </label>

          <div className="relative">
            <MapPinned
              size={16}
              className="
                pointer-events-none
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="text"
              name="state"
              autoComplete="address-level1"
              placeholder="State"
              value={formData.state || ""}
              onChange={(e) =>
                updateFormData(
                  "state",
                  e.target.value
                )
              }
              className={`
                h-11
                w-full
                rounded-xl
                border
                bg-slate-50
                pl-10
                pr-4
                text-sm
                font-semibold
                text-slate-900
                outline-none
                transition-all
                placeholder:font-normal
                placeholder:text-slate-400
                focus:bg-white
                focus:border-slate-900
                ${
                  errors.state
                    ? "border-red-400"
                    : "border-slate-200"
                }
              `}
            />
          </div>

          {errors.state && (
            <p className="mt-1 text-xs font-medium text-red-500">
              {errors.state}
            </p>
          )}
        </div>
      </div>

      {/* =====================================================
          CITY + AREA
      ====================================================== */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* CITY */}
        <div>
          <label className="mb-1.5 block text-sm font-bold text-slate-700">
            City
            <span className="ml-1 text-red-500">*</span>
          </label>

          <div className="relative">
            <Building2
              size={16}
              className="
                pointer-events-none
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="text"
              name="city"
              autoComplete="address-level2"
              placeholder="City"
              value={formData.city || ""}
              onChange={(e) =>
                updateFormData(
                  "city",
                  e.target.value
                )
              }
              className={`
                h-11
                w-full
                rounded-xl
                border
                bg-slate-50
                pl-10
                pr-4
                text-sm
                font-semibold
                text-slate-900
                outline-none
                transition-all
                placeholder:font-normal
                placeholder:text-slate-400
                focus:bg-white
                focus:border-slate-900
                ${
                  errors.city
                    ? "border-red-400"
                    : "border-slate-200"
                }
              `}
            />
          </div>

          {errors.city && (
            <p className="mt-1 text-xs font-medium text-red-500">
              {errors.city}
            </p>
          )}
        </div>

        {/* AREA */}
        <div>
          <label className="mb-1.5 block text-sm font-bold text-slate-700">
            Area / Locality
            <span className="ml-1 text-red-500">*</span>
          </label>

          <div className="relative">
            <MapPin
              size={16}
              className="
                pointer-events-none
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="text"
              name="address-level3"
              placeholder="Area or locality"
              value={formData.area || ""}
              onChange={(e) =>
                updateFormData(
                  "area",
                  e.target.value
                )
              }
              className={`
                h-11
                w-full
                rounded-xl
                border
                bg-slate-50
                pl-10
                pr-4
                text-sm
                font-semibold
                text-slate-900
                outline-none
                transition-all
                placeholder:font-normal
                placeholder:text-slate-400
                focus:bg-white
                focus:border-slate-900
                ${
                  errors.area
                    ? "border-red-400"
                    : "border-slate-200"
                }
              `}
            />
          </div>

          {errors.area && (
            <p className="mt-1 text-xs font-medium text-red-500">
              {errors.area}
            </p>
          )}
        </div>
      </div>

      {/* =====================================================
          PINCODE
      ====================================================== */}
      <div>
        <label className="mb-1.5 block text-sm font-bold text-slate-700">
          Pincode
          <span className="ml-1 text-red-500">*</span>
        </label>

        <div className="relative">
          <Mailbox
            size={17}
            className="
              pointer-events-none
              absolute
              left-4
              top-1/2
              -translate-y-1/2
              text-slate-400
            "
          />

          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            name="postal-code"
            autoComplete="postal-code"
            placeholder="Enter 6-digit pincode"
            value={formData.pincode || ""}
            onChange={handlePincodeChange}
            className={`
              h-11
              w-full
              rounded-xl
              border
              bg-slate-50
              pl-10
              pr-4
              text-sm
              font-semibold
              tracking-wide
              text-slate-900
              outline-none
              transition-all
              placeholder:font-normal
              placeholder:tracking-normal
              placeholder:text-slate-400
              focus:bg-white
              focus:border-slate-900
              ${
                errors.pincode
                  ? "border-red-400"
                  : "border-slate-200"
              }
            `}
          />
        </div>

        {errors.pincode && (
          <p className="mt-1 text-xs font-medium text-red-500">
            {errors.pincode}
          </p>
        )}
      </div>

      {/* =====================================================
          LOCATION STATUS
      ====================================================== */}
      {(formData.latitude && formData.longitude) && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="
            flex
            items-center
            gap-3
            rounded-xl
            border
            border-emerald-200
            bg-emerald-50
            px-4
            py-3
          "
        >
          <div className="
            flex
            h-8
            w-8
            shrink-0
            items-center
            justify-center
            rounded-lg
            bg-white
            text-emerald-600
            shadow-sm
          ">
            <LocateFixed size={16} />
          </div>

          <div className="min-w-0">
            <p className="text-xs font-bold text-emerald-800">
              Location coordinates captured
            </p>

            <p className="mt-0.5 truncate text-[10px] text-emerald-700">
              {formData.latitude.toFixed(6)},{" "}
              {formData.longitude.toFixed(6)}
            </p>
          </div>
        </motion.div>
      )}

      {/* =====================================================
          PRIVACY / TRUST CARD
      ====================================================== */}
      <motion.div
        whileHover={{ y: -1 }}
        className="
          rounded-2xl
          border
          border-blue-100
          bg-blue-50/60
          p-4
        "
      >
        <div className="flex items-start gap-3">
          <div
            className="
              flex
              h-9
              w-9
              shrink-0
              items-center
              justify-center
              rounded-lg
              border
              border-blue-100
              bg-white
              text-blue-600
            "
          >
            <ShieldCheck size={18} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Your location stays protected
            </h3>

            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Your address is used to find relevant local
              tutors. Precise contact and location details
              are handled securely through the platform.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.form>
  );
}