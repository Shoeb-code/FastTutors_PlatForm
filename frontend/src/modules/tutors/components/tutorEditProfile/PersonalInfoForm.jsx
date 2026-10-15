import { useState } from "react";
import { 
  User2, MapPin, Languages, Plus, X, Bell, Shield, Calendar, 
  Sparkles, AlertCircle, LocateFixed, Loader2, Navigation, CheckCircle2 
} from "lucide-react";
import toast from "react-hot-toast";

import {
  getCurrentLocation,
  reverseGeocode,
  parseMapboxAddress,
  getMapboxToken,
} from "../../../../services/mapboxLocation";

const inputClass = 
  "w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-base font-normal text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

const labelClass = 
  "mb-2 block text-sm font-semibold text-slate-700 tracking-tight";

const POPULAR_LANGUAGES = [
  "English", "Hindi", "Urdu", "Marathi", "Bengali", "French", "German", "Spanish", "Punjabi", "Tamil", "Telugu", "Gujarati"
];

export default function PersonalInfoForm({ tutor, setTutor }) {
  const [languageInput, setLanguageInput] = useState("");
  const [areaInput, setAreaInput] = useState("");
  const [locating, setLocating] = useState(false);
  const [liveLocationDetected, setLiveLocationDetected] = useState(null);

  const handleChange = (field, value) => {
    setTutor((prev) => ({ ...prev, [field]: value }));
  };

  const handleLocationChange = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      location: { ...(prev?.location || {}), [field]: value },
    }));
  };

  const handleNotificationChange = (field, value) => {
    setTutor((prev) => ({
      ...prev,
      notifications: {
        ...(prev?.notifications || { emailAlerts: true, cityWideAlerts: false }),
        [field]: value,
      },
    }));
  };

  /**
   * Auto-detect and fill location from browser GPS and Mapbox reverse geocode
   */
  const handleDetectLiveLocation = async () => {
    setLocating(true);
    const toastId = toast.loading("Detecting your live GPS location...");

    try {
      // 1. Get browser GPS coordinates
      const coords = await getCurrentLocation();
      const { latitude, longitude } = coords;

      let addressData = null;

      // 2. Try Mapbox reverse geocoding
      try {
        const token = getMapboxToken();
        if (token) {
          const mapboxResult = await reverseGeocode(latitude, longitude);
          const feature = mapboxResult?.features?.[0];
          if (feature) {
            addressData = parseMapboxAddress(feature);
          }
        }
      } catch (mapboxErr) {
        console.warn("Mapbox geocoding skipped, falling back to OSM:", mapboxErr?.message);
      }

      // 3. Fallback: OpenStreetMap Nominatim reverse geocode
      if (!addressData || (!addressData.city && !addressData.state)) {
        try {
          const osmRes = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          if (osmRes.ok) {
            const osmData = await osmRes.json();
            const addr = osmData.address || {};
            addressData = {
              country: addr.country || "India",
              state: addr.state || addr.region || "",
              city: addr.city || addr.town || addr.village || addr.suburb || "",
              area: addr.suburb || addr.neighbourhood || addr.road || "",
              address: osmData.display_name || "",
              pincode: addr.postcode || "",
            };
          }
        } catch (osmErr) {
          console.warn("OSM fallback geocoding failed:", osmErr?.message);
        }
      }

      if (!addressData || (!addressData.city && !addressData.state && !addressData.pincode)) {
        throw new Error("Could not determine location details from your coordinates. Please enter manually.");
      }

      // 4. Update tutor location state
      setTutor((prev) => {
        const prevLocation = prev?.location || {};
        const existingAreas = prevLocation.areas || [];
        const detectedArea = addressData.area?.trim();

        let updatedAreas = [...existingAreas];
        if (detectedArea && !existingAreas.some((a) => a.toLowerCase() === detectedArea.toLowerCase())) {
          updatedAreas.push(detectedArea);
        }

        const existingPincodes = prevLocation.pincodes || [];
        const detectedPincode = addressData.pincode?.trim();
        let updatedPincodes = [...existingPincodes];
        if (detectedPincode && !existingPincodes.includes(detectedPincode)) {
          updatedPincodes.push(detectedPincode);
        }

        return {
          ...prev,
          location: {
            ...prevLocation,
            city: addressData.city || prevLocation.city || "",
            state: addressData.state || prevLocation.state || "",
            country: addressData.country || prevLocation.country || "India",
            pincode: addressData.pincode || prevLocation.pincode || "",
            areas: updatedAreas,
            pincodes: updatedPincodes,
          },
        };
      });

      const summary = [addressData.area, addressData.city, addressData.state].filter(Boolean).join(", ");
      setLiveLocationDetected(summary || `${addressData.city || "Detected Location"}`);
      toast.success(`📍 Live location detected: ${summary || "Address fields updated!"}`, { id: toastId });
    } catch (error) {
      console.error("Live location error:", error);
      toast.error(error?.message || "Unable to detect your live location. Please allow location permissions.", { id: toastId });
    } finally {
      setLocating(false);
    }
  };

  const addArea = () => {
    const trimmed = areaInput.trim();
    if (!trimmed) return;
    const currentAreas = tutor?.location?.areas || [];
    if (currentAreas.some((a) => a.toLowerCase() === trimmed.toLowerCase())) {
      setAreaInput("");
      return;
    }
    setTutor((prev) => ({
      ...prev,
      location: {
        ...(prev?.location || {}),
        areas: [...currentAreas, trimmed],
      },
    }));
    setAreaInput("");
  };

  const removeArea = (areaToRemove) => {
    setTutor((prev) => ({
      ...prev,
      location: {
        ...(prev?.location || {}),
        areas: (prev?.location?.areas || []).filter((a) => a !== areaToRemove),
      },
    }));
  };

  const addLanguage = (langToAdd) => {
    const trimmed = (langToAdd || languageInput).trim();
    if (!trimmed) return;
    const current = tutor?.languages || [];
    if (current.some((l) => l.toLowerCase() === trimmed.toLowerCase())) {
      setLanguageInput("");
      return;
    }
    setTutor((prev) => ({ 
      ...prev, 
      languages: [...current, trimmed] 
    }));
    setLanguageInput("");
  };

  const removeLanguage = (language) => {
    setTutor((prev) => ({ 
      ...prev, 
      languages: (prev?.languages || []).filter((item) => item !== language) 
    }));
  };

  // Safely format date of birth to YYYY-MM-DD for date input
  const formattedDob = tutor?.dateOfBirth 
    ? new Date(tutor.dateOfBirth).toISOString().split("T")[0] 
    : "";

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div className="pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Personal Information
          </h2>
          <p className="text-sm sm:text-base font-normal text-slate-500 mt-1">
            Manage your public bio, professional headline, location, and communication preferences
          </p>
        </div>
      </div>

      {/* ACCOUNT DETAILS BADGE BAR */}
      <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-r from-slate-50 via-white to-slate-50 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl bg-slate-900 text-white font-bold flex items-center justify-center text-lg shadow-xs">
            {tutor?.name?.charAt(0)?.toUpperCase() || "T"}
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">{tutor?.name || "Tutor"}</h4>
            <p className="text-xs text-slate-500">{tutor?.email} &bull; {tutor?.phone || "No phone linked"}</p>
          </div>
        </div>
        <span className="text-xs text-slate-400 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
          Account identity verified
        </span>
      </div>

      {/* BASIC DETAILS CARD */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
            <User2 size={22} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Profile Overview
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              This information is displayed at the top of your public tutor page
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Professional Headline */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className={labelClass}>Professional Headline</label>
              <span className="text-xs font-mono text-slate-400">
                {(tutor?.headline || "").length}/120
              </span>
            </div>
            <input 
              type="text" 
              maxLength={120}
              value={tutor?.headline || ""} 
              onChange={(e) => handleChange("headline", e.target.value)} 
              className={inputClass} 
              placeholder="e.g. Senior CBSE & ICSE Mathematics Educator & IIT Foundation Coach" 
            />
            <p className="mt-1.5 text-xs text-slate-400">
              A catchy one-line summary displayed under your name on search cards.
            </p>
          </div>

          {/* Bio */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className={labelClass}>About You / Bio</label>
              <span className="text-xs font-mono text-slate-400">
                {(tutor?.bio || "").length}/1500
              </span>
            </div>
            <textarea 
              rows={5} 
              maxLength={1500}
              value={tutor?.bio || ""} 
              onChange={(e) => handleChange("bio", e.target.value)} 
              className={inputClass} 
              placeholder="Write an engaging overview of your teaching methodology, experience, achievements, and why students enjoy learning with you..." 
            />
            <p className="mt-1.5 text-xs text-slate-400 flex items-center gap-1">
              <Sparkles size={13} className="text-indigo-500" />
              Tip: Mention your teaching techniques, notes/materials provided, and real student success stories.
            </p>
          </div>

          {/* Gender & DOB */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
            <div>
              <label className={labelClass}>Gender</label>
              <div className="grid grid-cols-3 gap-2">
                {["male", "female", "other"].map((g) => {
                  const active = (tutor?.gender || "other") === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleChange("gender", g)}
                      className={`py-2.5 px-3 rounded-xl text-sm font-semibold capitalize transition-all border ${
                        active
                          ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className={labelClass}>Date of Birth</label>
              <div className="relative">
                <input 
                  type="date" 
                  value={formattedDob} 
                  onChange={(e) => handleChange("dateOfBirth", e.target.value)} 
                  className={inputClass} 
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LANGUAGES CARD */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 border border-purple-100">
            <Languages size={22} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Languages You Can Teach In
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Parents filter tutors who can communicate comfortably in their preferred language
            </p>
          </div>
        </div>

        {/* Input */}
        <div className="flex gap-2.5">
          <input 
            type="text" 
            value={languageInput} 
            onChange={(e) => setLanguageInput(e.target.value)} 
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addLanguage())}
            className={inputClass} 
            placeholder="Type a language (e.g. English, French, Telugu)..." 
          />
          <button 
            type="button"
            onClick={() => addLanguage()} 
            className="flex items-center justify-center px-5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors shrink-0 shadow-xs text-sm font-semibold"
          >
            <Plus size={18} className="mr-1" /> Add
          </button>
        </div>

        {/* Popular chips */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <p className="text-xs font-semibold text-slate-500 mb-2">Quick Add Suggestions:</p>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_LANGUAGES.map((lang) => {
              const alreadyAdded = (tutor?.languages || []).some(
                (l) => l.toLowerCase() === lang.toLowerCase()
              );
              return (
                <button
                  key={lang}
                  type="button"
                  disabled={alreadyAdded}
                  onClick={() => addLanguage(lang)}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                    alreadyAdded
                      ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-60"
                      : "bg-purple-50/60 hover:bg-purple-100 text-purple-700 border-purple-200/80 cursor-pointer"
                  }`}
                >
                  {alreadyAdded ? "✓ " : "+ "}{lang}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Badges */}
        <div className="mt-4 flex flex-wrap gap-2">
          {(tutor?.languages || []).length > 0 ? (
            tutor.languages.map((lang) => (
              <span 
                key={lang} 
                className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1.5 text-sm font-medium text-purple-900 animate-in zoom-in-95 duration-150"
              >
                {lang}
                <button 
                  type="button"
                  onClick={() => removeLanguage(lang)}
                  className="text-purple-400 hover:text-red-600 transition-colors p-0.5 rounded-full hover:bg-white"
                >
                  <X size={14} />
                </button>
              </span>
            ))
          ) : (
            <p className="text-sm text-slate-400 italic">No languages added yet. Add at least one language.</p>
          )}
        </div>
      </div>

      {/* LOCATION & SERVICED AREAS */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
              <MapPin size={22} />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Location & Serviced Localities
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                Enables parents in your locality to discover you and sends you matching tuition postings
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDetectLiveLocation}
            disabled={locating}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-98 text-white px-4 py-2.5 text-xs sm:text-sm font-semibold shadow-xs transition-all disabled:opacity-50 shrink-0 cursor-pointer"
          >
            {locating ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Detecting Location...</span>
              </>
            ) : (
              <>
                <LocateFixed size={16} />
                <span>Fill from Live Location</span>
              </>
            )}
          </button>
        </div>

        {liveLocationDetected && (
          <div className="mb-5 flex items-center justify-between gap-2 rounded-xl bg-emerald-50/80 border border-emerald-200/80 px-4 py-2.5 text-xs sm:text-sm text-emerald-900 animate-in fade-in duration-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
              <span>
                <strong>GPS Detected:</strong> {liveLocationDetected}
              </span>
            </div>
            <span className="text-[11px] font-semibold text-emerald-700 bg-white px-2 py-0.5 rounded border border-emerald-200">
              Auto-filled
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div>
            <label className={labelClass}>City</label>
            <input 
              type="text" 
              value={tutor?.location?.city || ""} 
              onChange={(e) => handleLocationChange("city", e.target.value)} 
              className={inputClass} 
              placeholder="e.g. New Delhi, Mumbai, Bengaluru" 
            />
          </div>

          <div>
            <label className={labelClass}>State</label>
            <input 
              type="text" 
              value={tutor?.location?.state || ""} 
              onChange={(e) => handleLocationChange("state", e.target.value)} 
              className={inputClass} 
              placeholder="e.g. Delhi NCR, Maharashtra, Karnataka" 
            />
          </div>

          <div>
            <label className={labelClass}>Postal / PIN Code</label>
            <input 
              type="text" 
              value={tutor?.location?.pincode || ""} 
              onChange={(e) => handleLocationChange("pincode", e.target.value)} 
              className={inputClass} 
              placeholder="e.g. 110025" 
            />
          </div>

          <div>
            <label className={labelClass}>Country</label>
            <input 
              type="text" 
              value={tutor?.location?.country || "India"} 
              onChange={(e) => handleLocationChange("country", e.target.value)} 
              className={inputClass} 
              placeholder="India" 
            />
          </div>
        </div>

        {/* Preferred Localities */}
        <div className="pt-5 border-t border-slate-100 space-y-3">
          <div>
            <label className={labelClass}>Specific Areas / Localities You Service</label>
            <p className="text-xs text-slate-500 mb-2.5">
              Add specific neighborhoods, sectors, or colonies you can travel to for offline tuitions (e.g., Koramangala, Indiranagar, Okhla, Andheri West).
            </p>
          </div>

          <div className="flex gap-2.5">
            <input 
              type="text" 
              value={areaInput} 
              onChange={(e) => setAreaInput(e.target.value)} 
              onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addArea())}
              className={inputClass} 
              placeholder="Type a locality name..." 
            />
            <button 
              type="button"
              onClick={addArea} 
              className="flex items-center justify-center px-5 rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors shrink-0 shadow-xs text-sm font-semibold"
            >
              <Plus size={18} className="mr-1" /> Add Area
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {(tutor?.location?.areas || []).length > 0 ? (
              tutor.location.areas.map((area) => (
                <span 
                  key={area} 
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 text-sm font-medium text-emerald-950 animate-in zoom-in-95 duration-150"
                >
                  <MapPin size={13} className="text-emerald-600" />
                  {area}
                  <button 
                    type="button"
                    onClick={() => removeArea(area)}
                    className="text-slate-400 hover:text-red-600 transition-colors p-0.5 rounded-full hover:bg-white"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))
            ) : (
              <p className="text-xs text-slate-400 italic">No specific localities added yet. Postings will match across your entire PIN code and city.</p>
            )}
          </div>
        </div>
      </div>

      {/* NOTIFICATIONS & ALERTS CARD */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-amber-50 text-amber-600 border border-amber-100">
            <Bell size={22} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Tuition Lead Alerts
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Configure how and when you receive instant email alerts for new student postings
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <label className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 hover:bg-slate-50/70 cursor-pointer transition-all">
            <input
              type="checkbox"
              checked={tutor?.notifications?.emailAlerts ?? true}
              onChange={(e) => handleNotificationChange("emailAlerts", e.target.checked)}
              className="mt-1 h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            />
            <div className="flex-1">
              <span className="block text-sm font-semibold text-slate-900">
                Receive New Matching Tuition Alerts
              </span>
              <span className="block text-xs text-slate-500 mt-0.5 leading-relaxed">
                Receive instant notifications when a parent posts a tuition requirement matching your subjects, PIN code, and preferred areas.
              </span>
            </div>
          </label>

          <label className="flex items-start gap-4 p-4 rounded-xl border border-slate-200 hover:bg-slate-50/70 cursor-pointer transition-all">
            <input
              type="checkbox"
              checked={Boolean(tutor?.notifications?.cityWideAlerts)}
              onChange={(e) => handleNotificationChange("cityWideAlerts", e.target.checked)}
              className="mt-1 h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            />
            <div className="flex-1">
              <span className="block text-sm font-semibold text-slate-900">
                Receive All City-Wide Tuition Alerts
              </span>
              <span className="block text-xs text-slate-500 mt-0.5 leading-relaxed">
                Notify me for any tuition posted anywhere across my entire city, even if it is outside my primary locality.
              </span>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
}