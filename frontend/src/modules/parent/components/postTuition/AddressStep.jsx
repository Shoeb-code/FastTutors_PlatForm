import { useState } from "react";
import {
  Globe,
  MapPinned,
  Building2,
  MapPin,
  Home,
  Mailbox,
  LocateFixed,
  Loader2,
  Navigation,
} from "lucide-react";
import toast from "react-hot-toast";
import { AddressAutofill } from "@mapbox/search-js-react";

import {
  getCurrentLocation,
  reverseGeocode,
  parseMapboxAddress,
} from "../../../../services/mapboxLocation.js";

export default function AddressStep({
  formData,
  updateFormData,
  errors = {},
}) {
  const [locationLoading, setLocationLoading] = useState(false);
  const mapboxToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

  const applyLocationData = (addressData) => {
    updateFormData("country", addressData.country || "India");
    updateFormData("state", addressData.state || "");
    updateFormData("city", addressData.city || "");
    updateFormData("area", addressData.area || "");
    updateFormData("address", addressData.address || "");
    updateFormData("pincode", addressData.pincode || "");
    updateFormData("latitude", addressData.latitude ?? null);
    updateFormData("longitude", addressData.longitude ?? null);
  };

  const handleAddressRetrieve = (response) => {
    const feature = response?.features?.[0];
    if (!feature) return;
    applyLocationData(parseMapboxAddress(feature));
  };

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
        throw new Error("No address could be found for your current location.");
      }
      applyLocationData(parseMapboxAddress(feature));
      toast.success("Current location detected successfully");
    } catch (error) {
      toast.error(
        error?.message || "Unable to detect your current location."
      );
    } finally {
      setLocationLoading(false);
    }
  };

  const handlePincodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    updateFormData("pincode", value);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold tracking-tight text-[#192B3A] sm:text-xl">
          Tuition location &amp; neighbourhood
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-[#65717C]">
          Search your address or detect your location so nearby tutors can
          discover your requirement.
        </p>
      </div>

      {/* Address Search Box */}
      <div className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/75 p-4">
        <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <label
              htmlFor="tuition-address-input"
              className="block text-sm font-medium text-[#192B3A]"
            >
              Street Address / Landmark <span className="text-[#B9684D]">*</span>
            </label>
            <p className="mt-0.5 text-xs text-[#65717C]">
              Type to search or fill location details below.
            </p>
          </div>

          <button
            type="button"
            onClick={handleUseCurrentLocation}
            disabled={locationLoading}
            className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E6E2DA] bg-white px-3.5 text-xs font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]/40 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {locationLoading ? (
              <Loader2
                size={14}
                className="animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
            ) : (
              <LocateFixed
                size={14}
                className="text-[#B9684D]"
                aria-hidden="true"
              />
            )}
            <span>
              {locationLoading ? "Detecting..." : "Use current location"}
            </span>
          </button>
        </div>

        {mapboxToken ? (
          <AddressAutofill
            accessToken={mapboxToken}
            options={{ country: "IN", language: "en" }}
            onRetrieve={handleAddressRetrieve}
          >
            <div className="relative">
              <Home
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 z-10 -translate-y-1/2 text-[#65717C]"
              />
              <input
                id="tuition-address-input"
                type="text"
                name="address-line1"
                autoComplete="address-line1"
                placeholder="Search house, street, area, or pincode..."
                aria-invalid={Boolean(errors.address)}
                value={formData.address || ""}
                onChange={(e) => updateFormData("address", e.target.value)}
                className={`min-h-[46px] w-full rounded-xl border bg-white pr-4 pl-10 text-base text-[#192B3A] outline-none transition-colors placeholder:text-[#65717C]/65 sm:text-sm ${
                  errors.address
                    ? "border-rose-500 ring-2 ring-rose-500/10"
                    : "border-[#E6E2DA] focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
                }`}
              />
            </div>
          </AddressAutofill>
        ) : (
          <div className="relative">
            <Home
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#65717C]"
            />
            <input
              id="tuition-address-input"
              type="text"
              name="address-line1"
              autoComplete="address-line1"
              placeholder="Enter street address or landmark"
              aria-invalid={Boolean(errors.address)}
              value={formData.address || ""}
              onChange={(e) => updateFormData("address", e.target.value)}
              className={`min-h-[46px] w-full rounded-xl border bg-white pr-4 pl-10 text-base text-[#192B3A] outline-none transition-colors placeholder:text-[#65717C]/65 sm:text-sm ${
                errors.address
                  ? "border-rose-500 ring-2 ring-rose-500/10"
                  : "border-[#E6E2DA] focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
              }`}
            />
          </div>
        )}

        {errors.address && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.address}
          </p>
        )}

        {mapboxToken && (
          <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#65717C]">
            <Navigation size={11} aria-hidden="true" />
            <span>
              Choose an autocomplete suggestion to auto-fill city, state, and
              pincode.
            </span>
          </p>
        )}
      </div>

      {/* Country & State */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="tuition-country-input"
            className="mb-1.5 block text-sm font-medium text-[#192B3A]"
          >
            Country <span className="text-[#B9684D]">*</span>
          </label>
          <div className="relative">
            <Globe
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#65717C]"
            />
            <input
              id="tuition-country-input"
              type="text"
              name="country"
              autoComplete="country-name"
              placeholder="Country"
              aria-invalid={Boolean(errors.country)}
              value={formData.country || ""}
              onChange={(e) => updateFormData("country", e.target.value)}
              className={`min-h-[46px] w-full rounded-xl border bg-white pr-4 pl-10 text-base text-[#192B3A] outline-none transition-colors sm:text-sm ${
                errors.country
                  ? "border-rose-500 ring-2 ring-rose-500/10"
                  : "border-[#E6E2DA] focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
              }`}
            />
          </div>
          {errors.country && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.country}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="tuition-state-input"
            className="mb-1.5 block text-sm font-medium text-[#192B3A]"
          >
            State <span className="text-[#B9684D]">*</span>
          </label>
          <div className="relative">
            <MapPinned
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#65717C]"
            />
            <input
              id="tuition-state-input"
              type="text"
              name="state"
              autoComplete="address-level1"
              placeholder="State"
              aria-invalid={Boolean(errors.state)}
              value={formData.state || ""}
              onChange={(e) => updateFormData("state", e.target.value)}
              className={`min-h-[46px] w-full rounded-xl border bg-white pr-4 pl-10 text-base text-[#192B3A] outline-none transition-colors sm:text-sm ${
                errors.state
                  ? "border-rose-500 ring-2 ring-rose-500/10"
                  : "border-[#E6E2DA] focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
              }`}
            />
          </div>
          {errors.state && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.state}
            </p>
          )}
        </div>
      </div>

      {/* City, Area & Pincode */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="tuition-city-input"
            className="mb-1.5 block text-sm font-medium text-[#192B3A]"
          >
            City <span className="text-[#B9684D]">*</span>
          </label>
          <div className="relative">
            <Building2
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#65717C]"
            />
            <input
              id="tuition-city-input"
              type="text"
              name="city"
              autoComplete="address-level2"
              placeholder="City"
              aria-invalid={Boolean(errors.city)}
              value={formData.city || ""}
              onChange={(e) => updateFormData("city", e.target.value)}
              className={`min-h-[46px] w-full rounded-xl border bg-white pr-4 pl-10 text-base text-[#192B3A] outline-none transition-colors sm:text-sm ${
                errors.city
                  ? "border-rose-500 ring-2 ring-rose-500/10"
                  : "border-[#E6E2DA] focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
              }`}
            />
          </div>
          {errors.city && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.city}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="tuition-area-input"
            className="mb-1.5 block text-sm font-medium text-[#192B3A]"
          >
            Area / Locality <span className="text-[#B9684D]">*</span>
          </label>
          <div className="relative">
            <MapPin
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#65717C]"
            />
            <input
              id="tuition-area-input"
              type="text"
              name="address-level3"
              placeholder="Area or locality"
              aria-invalid={Boolean(errors.area)}
              value={formData.area || ""}
              onChange={(e) => updateFormData("area", e.target.value)}
              className={`min-h-[46px] w-full rounded-xl border bg-white pr-4 pl-10 text-base text-[#192B3A] outline-none transition-colors sm:text-sm ${
                errors.area
                  ? "border-rose-500 ring-2 ring-rose-500/10"
                  : "border-[#E6E2DA] focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
              }`}
            />
          </div>
          {errors.area && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.area}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="tuition-pincode-input"
            className="mb-1.5 block text-sm font-medium text-[#192B3A]"
          >
            Pincode <span className="text-[#B9684D]">*</span>
          </label>
          <div className="relative">
            <Mailbox
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#65717C]"
            />
            <input
              id="tuition-pincode-input"
              type="text"
              inputMode="numeric"
              maxLength={6}
              name="postal-code"
              autoComplete="postal-code"
              placeholder="6-digit pincode"
              aria-invalid={Boolean(errors.pincode)}
              value={formData.pincode || ""}
              onChange={handlePincodeChange}
              className={`min-h-[46px] w-full rounded-xl border bg-white pr-4 pl-10 text-base text-[#192B3A] outline-none transition-colors tabular-nums sm:text-sm ${
                errors.pincode
                  ? "border-rose-500 ring-2 ring-rose-500/10"
                  : "border-[#E6E2DA] focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
              }`}
            />
          </div>
          {errors.pincode && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.pincode}
            </p>
          )}
        </div>
      </div>

      {formData.latitude && formData.longitude && (
        <div className="flex items-center gap-3 rounded-xl border border-[#DDE5DC] bg-[#DDE5DC]/45 px-4 py-3 text-xs text-[#192B3A]">
          <LocateFixed size={15} className="shrink-0" aria-hidden="true" />
          <span className="font-medium">
            Map coordinates captured ({Number(formData.latitude).toFixed(4)},{" "}
            {Number(formData.longitude).toFixed(4)})
          </span>
        </div>
      )}
    </div>
  );
}
