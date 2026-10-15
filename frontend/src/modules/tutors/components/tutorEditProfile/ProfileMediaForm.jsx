import { useState } from "react";
import { Camera, Trash2, Upload, Image as ImageIcon, Sparkles, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { uploadTutorMediaApi } from "../../services/tutorApi";

export default function ProfileMediaForm({ tutor, setTutor }) {
  const [uploading, setUploading] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [showUrlField, setShowUrlField] = useState(false);

  const handleProfileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file (PNG, JPG, or WEBP)");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB");
      return;
    }

    const formData = new FormData();
    formData.append("profilePhoto", file);

    const toastId = toast.loading("Uploading photo...");
    setUploading(true);

    try {
      const response = await uploadTutorMediaApi(formData);
      const photoUrl = response?.data?.profilePhoto;
      if (photoUrl) {
        setTutor((prev) => ({ ...prev, profilePhoto: photoUrl }));
        toast.success("Profile photo updated successfully!", { id: toastId });
      } else {
        throw new Error("No URL returned from server");
      }
    } catch (error) {
      console.error("Upload failed", error);
      toast.error(error.response?.data?.message || "Failed to upload image. Please try again.", { id: toastId });
    } finally {
      setUploading(false);
      // Reset input
      e.target.value = "";
    }
  };

  const removeProfilePhoto = () => {
    setTutor((prev) => ({ ...prev, profilePhoto: "" }));
    toast.success("Photo removed");
  };

  const applyCustomUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setTutor((prev) => ({ ...prev, profilePhoto: trimmed }));
    setUrlInput("");
    setShowUrlField(false);
    toast.success("Photo URL updated!");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div className="pb-2 border-b border-slate-100">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Profile Media & Photos
          </h2>
          <p className="text-sm sm:text-base font-normal text-slate-500 mt-1">
            A high-quality portrait dramatically increases trust and trial lesson requests
          </p>
        </div>
      </div>

      {/* AVATAR CARD */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xs">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
            <ImageIcon size={22} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Avatar / Profile Picture
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              Square aspect ratio recommended (1:1), 500x500px or larger
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8 py-4">
          {/* Avatar Container */}
          <div className="relative group shrink-0">
            {tutor?.profilePhoto ? (
              <div className="relative">
                <img
                  src={tutor.profilePhoto}
                  alt={tutor?.name || "Tutor Profile"}
                  className="h-36 w-36 sm:h-44 sm:w-44 rounded-full border-4 border-slate-100 object-cover shadow-md"
                />
                <button
                  type="button"
                  onClick={removeProfilePhoto}
                  title="Remove Photo"
                  className="absolute bottom-1 right-1 flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white shadow-md transition-all hover:bg-red-700 hover:scale-105 active:scale-95"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ) : (
              <div className="flex h-36 w-36 sm:h-44 sm:w-44 items-center justify-center rounded-full border-2 border-dashed border-slate-300 bg-slate-50/70 text-slate-400">
                <Camera size={44} className="stroke-[1.5]" />
              </div>
            )}

            {uploading && (
              <div className="absolute inset-0 rounded-full bg-slate-900/60 flex flex-col items-center justify-center text-white backdrop-blur-xs">
                <Loader2 size={32} className="animate-spin mb-1 text-white" />
                <span className="text-xs font-semibold">Uploading...</span>
              </div>
            )}
          </div>

          {/* Upload Controls & Guidelines */}
          <div className="flex-1 w-full space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <label
                className={`cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-xs transition-all hover:bg-slate-800 active:scale-98 ${
                  uploading ? "opacity-60 pointer-events-none" : ""
                }`}
              >
                {uploading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <Upload size={18} />
                    <span>{tutor?.profilePhoto ? "Upload New Photo" : "Upload Profile Photo"}</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  disabled={uploading}
                  onChange={handleProfileUpload}
                />
              </label>

              <button
                type="button"
                onClick={() => setShowUrlField(!showUrlField)}
                className="px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm sm:text-base font-medium text-slate-700 hover:bg-slate-100 transition-colors"
              >
                {showUrlField ? "Hide URL Input" : "Paste Image URL"}
              </button>

              {tutor?.profilePhoto && (
                <button
                  type="button"
                  onClick={removeProfilePhoto}
                  className="px-4 py-3 rounded-xl border border-red-200 bg-red-50 text-sm sm:text-base font-medium text-red-600 hover:bg-red-100 transition-colors"
                >
                  Remove Photo
                </button>
              )}
            </div>

            {/* Direct URL input accordion */}
            {showUrlField && (
              <div className="flex gap-2 pt-2 animate-in fade-in duration-200">
                <input
                  type="url"
                  placeholder="https://example.com/your-photo.jpg"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), applyCustomUrl())}
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-indigo-500 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={applyCustomUrl}
                  className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors shrink-0"
                >
                  Set URL
                </button>
              </div>
            )}

            <div className="rounded-xl bg-slate-50 border border-slate-100 p-4 space-y-2">
              <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Photo Best Practices:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  <span>Bright, clear, well-lit portrait</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  <span>Professional, friendly demeanor</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  <span>Plain or clean uncluttered background</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <AlertCircle size={14} className="text-amber-600 shrink-0" />
                  <span>PNG, JPG, WEBP (Max 5MB)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}