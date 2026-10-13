import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  Mail,
  Phone,
  MapPin,
  Pencil,
  ShieldCheck,
  Globe,
  Building2,
  Hash,
  UserRound,
  Save,
  X,
  Loader2,
  CheckCircle2,
  Clock,
  LocateFixed,
  Bookmark,
  Navigation,
  Calendar,
  Check,
  Copy,
  Home,
  MapPinned,
} from "lucide-react";

import { useAuth } from "../../../context/AuthContext";
import { getCurrentParent, updateParentProfile } from "../services/parentApi";
import {
  getCurrentLocation,
  reverseGeocode,
  parseMapboxAddress,
  getMapboxToken,
} from "../../../services/mapboxLocation";

/**
 * Robust live location detection with Mapbox reverse-geocoding
 * and graceful OpenStreetMap fallback.
 */
const detectLiveLocation = async () => {
  // 1. Get browser GPS coordinates
  const coords = await getCurrentLocation();
  const { latitude, longitude, accuracy } = coords;

  // 2. Try Mapbox if token is present
  try {
    const token = getMapboxToken();
    if (token) {
      const data = await reverseGeocode(latitude, longitude);
      const feature = data.features?.[0];
      if (feature) {
        const parsed = parseMapboxAddress(feature);
        return {
          ...parsed,
          latitude,
          longitude,
          accuracy,
        };
      }
    }
  } catch (err) {
    console.warn("Mapbox geocoding skipped, falling back to OSM:", err?.message);
  }

  // 3. Fallback: OpenStreetMap Nominatim reverse geocoding
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
    );
    if (res.ok) {
      const data = await res.json();
      const addr = data.address || {};
      return {
        country: addr.country || "India",
        state: addr.state || addr.region || "",
        city: addr.city || addr.town || addr.village || addr.suburb || "",
        area: addr.suburb || addr.neighbourhood || addr.road || "",
        address: data.display_name || "",
        pincode: addr.postcode || "",
        latitude,
        longitude,
        accuracy,
      };
    }
  } catch (err) {
    console.warn("OSM fallback geocoding failed:", err?.message);
  }

  return {
    latitude,
    longitude,
    country: "India",
    accuracy,
  };
};

export default function ParentProfile() {
  const { user, setUser } = useAuth();

  const [parent, setParent] = useState(user || {});
  const [pageLoading, setPageLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    state: "",
    country: "",
    pincode: "",
    area: "",
    address: "",
    coordinates: null, // [longitude, latitude]
  });

  // Fetch freshest parent profile data from backend on mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setPageLoading(true);
        const res = await getCurrentParent();
        if (res?.parent) {
          setParent(res.parent);
          setUser(res.parent);
          populateForm(res.parent);
        } else if (user) {
          setParent(user);
          populateForm(user);
        }
      } catch (err) {
        console.warn("Could not fetch parent from API, using auth state:", err);
        if (user) {
          setParent(user);
          populateForm(user);
        }
      } finally {
        setPageLoading(false);
      }
    };

    loadProfile();
  }, []);

  const populateForm = (data) => {
    const coords = data?.location?.coordinates || null;
    setFormData({
      name: data?.name || "",
      phone: data?.phone || "",
      city: data?.city || "",
      state: data?.state || "",
      country: data?.country || "India",
      pincode: data?.pincode || "",
      area: data?.area || "",
      address: data?.address || data?.formattedAddress || "",
      coordinates: coords && coords.length === 2 ? coords : null,
    });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCancel = () => {
    populateForm(parent);
    setIsEditing(false);
  };

  const handleCopyId = () => {
    if (!parent?._id) return;
    navigator.clipboard.writeText(parent._id);
    setCopiedId(true);
    toast.success("Account ID copied to clipboard!");
    setTimeout(() => setCopiedId(false), 2000);
  };

  // Live Location Trigger for Address Section
  const handleDetectLiveLocation = async () => {
    try {
      setLocating(true);
      toast.loading("Detecting your GPS location...", { id: "gps" });

      const detected = await detectLiveLocation();

      setFormData((prev) => ({
        ...prev,
        city: detected.city || prev.city,
        state: detected.state || prev.state,
        country: detected.country || prev.country || "India",
        pincode: detected.pincode || prev.pincode,
        area: detected.area || prev.area,
        address: detected.address || prev.address,
        coordinates:
          detected.longitude && detected.latitude
            ? [detected.longitude, detected.latitude]
            : prev.coordinates,
      }));

      // Ensure editing mode is on so fields can be reviewed and saved
      setIsEditing(true);

      toast.success(
        `Location filled: ${detected.city || detected.area || "GPS coordinates acquired"}!`,
        { id: "gps" }
      );
    } catch (err) {
      toast.error(err?.message || "Unable to acquire GPS location", { id: "gps" });
    } finally {
      setLocating(false);
    }
  };

  // Save changes to backend
  const handleSave = async () => {
    try {
      setSaveLoading(true);
      const res = await updateParentProfile(formData);
      const updated = res.parent || { ...parent, ...formData };

      setParent(updated);
      setUser(updated);
      populateForm(updated);
      setIsEditing(false);
      toast.success(res.message || "Parent profile updated successfully!");
    } catch (err) {
      toast.error(err.message || "Failed to update profile");
    } finally {
      setSaveLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-10 h-10 text-indigo-600 animate-spin" />
        <p className="text-sm font-semibold text-slate-500">Loading your profile details...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-7 bg-slate-50/60 p-4 sm:p-6 lg:p-8 min-h-screen">
      
      {/* 1. TOP HEADER ACTION BAR */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200/80 pb-5">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Parent Profile
            </h1>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 border border-indigo-200/60 shadow-xs">
              Portal Account
            </span>
          </div>
          <p className="mt-1 text-sm text-slate-500">
            Manage your personal credentials, contact info, and tuition matching address.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md shadow-slate-900/10 transition-all hover:bg-slate-800 active:scale-95"
            >
              <Pencil size={15} />
              Edit Profile
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={handleCancel}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-600 transition-all hover:bg-slate-50 hover:text-slate-900 active:scale-95"
              >
                <X size={15} />
                Cancel
              </button>

              <button
                disabled={saveLoading}
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-5 py-2 text-xs sm:text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition-all hover:bg-indigo-700 active:scale-95 disabled:opacity-70"
              >
                {saveLoading ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={15} />
                    Save Changes
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. HERO CARD (WHITE BACKGROUND ONLY) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 text-slate-900 shadow-sm"
      >
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between z-10">
          <div className="flex items-start sm:items-center gap-5">
            <div className="relative shrink-0">
              <div className="flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50/80 text-3xl font-black text-indigo-700 shadow-xs">
                {parent?.name ? (
                  parent.name.charAt(0).toUpperCase()
                ) : (
                  <UserRound className="text-indigo-400" size={32} />
                )}
              </div>

              {parent?.isEmailVerified && (
                <div
                  className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white shadow-md ring-2 ring-white"
                  title="Verified Parent"
                >
                  <ShieldCheck size={16} />
                </div>
              )}
            </div>

            <div className="space-y-1.5 min-w-0">
              {isEditing ? (
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Full Name
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="w-full sm:w-80 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-1.5 text-lg font-bold text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/10"
                  />
                </div>
              ) : (
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 truncate">
                  {parent?.name || "Parent User"}
                </h2>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-0.5 text-xs text-slate-500 font-medium">
                <span>Parent & Student Guardian</span>
                <span className="text-slate-300">•</span>
                <span className="truncate text-slate-700 font-semibold">{parent?.email}</span>
                {parent?.phone && (
                  <>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-700 font-semibold">+91 {parent.phone}</span>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Calendar size={13} className="text-indigo-600" />
                  Joined{" "}
                  {parent?.createdAt
                    ? new Date(parent.createdAt).toLocaleDateString("en-IN", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "Recently"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-700 border border-blue-200/70">
              <CheckCircle2 size={15} /> Active Parent
            </div>

            <button
              type="button"
              onClick={handleCopyId}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-600 border border-slate-200 transition-colors"
              title="Copy MongoDB Account ID"
            >
              {copiedId ? <Check size={14} className="text-blue-600" /> : <Copy size={14} />}
              <span className="font-mono text-[11px]">
                ID: {parent?._id ? `${parent._id.slice(0, 6)}...${parent._id.slice(-4)}` : "N/A"}
              </span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* 3. ADDRESS SECTION */}
      <div className="space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <MapPinned size={17} className="text-indigo-600" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                Address & Location
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Accurate area and PIN code ensure tutors in your neighborhood receive your tuition requirements.
            </p>
          </div>

          {/* Show "Use Current Location" when editing address */}
          {isEditing ? (
            <button
              type="button"
              onClick={handleDetectLiveLocation}
              disabled={locating}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-50 hover:bg-indigo-100/80 border border-indigo-200/90 px-3.5 py-2 text-xs font-bold text-indigo-700 shadow-xs transition-all active:scale-95 disabled:opacity-60 self-start sm:self-auto"
              title="Auto-detect and fill address using GPS"
            >
              {locating ? (
                <>
                  <Loader2 size={14} className="animate-spin text-indigo-600" />
                  <span>Detecting Location...</span>
                </>
              ) : (
                <>
                  <LocateFixed size={14} className="text-indigo-600" />
                  <span>Use Current Location</span>
                </>
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all self-start sm:self-auto"
            >
              <Pencil size={13} />
              Edit Address
            </button>
          )}
        </div>

        {/* SMALL DIVS LOCATION GRID */}
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Area / Locality */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all hover:border-slate-300 space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Area / Locality</span>
              <div className="p-1.5 rounded-lg bg-sky-50 text-sky-600">
                <Navigation size={14} />
              </div>
            </div>
            {isEditing ? (
              <input
                name="area"
                value={formData.area}
                onChange={handleChange}
                placeholder="e.g. Jamia Nagar, Okhla"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/10"
              />
            ) : (
              <p className="text-sm sm:text-base font-bold text-slate-900 break-words pt-0.5">
                {formData.area || <span className="text-slate-400 font-normal italic text-xs">Not specified</span>}
              </p>
            )}
          </div>

          {/* City */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all hover:border-slate-300 space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">City</span>
              <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
                <Building2 size={14} />
              </div>
            </div>
            {isEditing ? (
              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="e.g. Delhi"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/10"
              />
            ) : (
              <p className="text-sm sm:text-base font-bold text-slate-900 break-words pt-0.5">
                {formData.city || <span className="text-slate-400 font-normal italic text-xs">Not specified</span>}
              </p>
            )}
          </div>

          {/* PIN Code */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all hover:border-slate-300 space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Postal PIN Code</span>
              <div className="p-1.5 rounded-lg bg-amber-50 text-amber-600">
                <Hash size={14} />
              </div>
            </div>
            {isEditing ? (
              <input
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="e.g. 110025"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/10"
              />
            ) : (
              <p className="text-sm sm:text-base font-bold text-slate-900 break-words pt-0.5">
                {formData.pincode || <span className="text-slate-400 font-normal italic text-xs">Not specified</span>}
              </p>
            )}
          </div>

          {/* State */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all hover:border-slate-300 space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">State / Region</span>
              <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                <MapPin size={14} />
              </div>
            </div>
            {isEditing ? (
              <input
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="e.g. New Delhi"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/10"
              />
            ) : (
              <p className="text-sm sm:text-base font-bold text-slate-900 break-words pt-0.5">
                {formData.state || <span className="text-slate-400 font-normal italic text-xs">Not specified</span>}
              </p>
            )}
          </div>

          {/* Country */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all hover:border-slate-300 space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Country</span>
              <div className="p-1.5 rounded-lg bg-purple-50 text-purple-600">
                <Globe size={14} />
              </div>
            </div>
            {isEditing ? (
              <input
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="e.g. India"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/10"
              />
            ) : (
              <p className="text-sm sm:text-base font-bold text-slate-900 break-words pt-0.5">
                {formData.country || "India"}
              </p>
            )}
          </div>

          {/* Complete Street Address */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all hover:border-slate-300 space-y-1 sm:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Complete Address</span>
              <div className="p-1.5 rounded-lg bg-rose-50 text-rose-600">
                <Home size={14} />
              </div>
            </div>
            {isEditing ? (
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="House / Street / Apartment details"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/10"
              />
            ) : (
              <p className="text-sm font-bold text-slate-900 break-words pt-0.5 line-clamp-2">
                {formData.address || <span className="text-slate-400 font-normal italic text-xs">No street address saved</span>}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 4. PERSONAL CREDENTIALS & ACCOUNT METADATA (SMALL DIVS) */}
      <div className="space-y-3.5">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
          Account Credentials & Details
        </h3>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Email Address */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Email Address</span>
              <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200/70">
                Verified
              </span>
            </div>
            <div className="flex items-center gap-2 pt-0.5">
              <Mail size={15} className="text-indigo-600 shrink-0" />
              <p className="text-sm font-bold text-slate-900 truncate">{parent?.email}</p>
            </div>
          </div>

          {/* Phone Number */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Phone Number</span>
              <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                <Phone size={13} />
              </div>
            </div>
            {isEditing ? (
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone number"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-bold text-slate-900 outline-none transition focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/10"
              />
            ) : (
              <p className="text-sm sm:text-base font-bold text-slate-900 pt-0.5">
                {formData.phone ? `+91 ${formData.phone}` : "Not provided"}
              </p>
            )}
          </div>

          {/* Account Role */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">System Role</span>
              <div className="p-1.5 rounded-lg bg-indigo-50 text-indigo-600">
                <UserRound size={13} />
              </div>
            </div>
            <p className="text-sm sm:text-base font-bold text-slate-900 capitalize pt-0.5">
              {parent?.role || "Parent"}
            </p>
          </div>

          {/* Shortlisted / Saved Tutors */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Saved Tutors</span>
              <div className="p-1.5 rounded-lg bg-amber-50 text-amber-600">
                <Bookmark size={13} />
              </div>
            </div>
            <p className="text-sm sm:text-base font-bold text-slate-900 pt-0.5">
              {(parent?.savedTutors || []).length} Tutors Shortlisted
            </p>
          </div>

          {/* Registration Date */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Member Since</span>
              <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600">
                <Calendar size={13} />
              </div>
            </div>
            <p className="text-sm sm:text-base font-bold text-slate-900 pt-0.5">
              {parent?.createdAt
                ? new Date(parent.createdAt).toLocaleDateString("en-IN", {
                    month: "long",
                    year: "numeric",
                  })
                : "2026"}
            </p>
          </div>

          {/* Last Profile Update Timestamp */}
          <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs space-y-1">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Last Profile Update</span>
              <div className="p-1.5 rounded-lg bg-purple-50 text-purple-600">
                <Clock size={13} />
              </div>
            </div>
            <p className="text-sm sm:text-base font-bold text-slate-900 pt-0.5">
              {parent?.updatedAt
                ? new Date(parent.updatedAt).toLocaleDateString("en-IN", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })
                : "Just now"}
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}