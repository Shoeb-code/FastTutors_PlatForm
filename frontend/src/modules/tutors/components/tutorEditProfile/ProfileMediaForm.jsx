import { Camera, Trash2, Upload, Image as ImageIcon } from "lucide-react";
import { uploadTutorMediaApi } from "../../services/tutorApi";

export default function ProfileMediaForm({ tutor, setTutor }) {
  const handleProfileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profilePhoto", file);

    try {
      const response = await uploadTutorMediaApi(formData);
      setTutor((prev) => ({ ...prev, profilePhoto: response.data.profilePhoto }));
    } catch (error) {
      console.error("Upload failed", error);
    }
  };

  const removeProfilePhoto = () => {
    setTutor((prev) => ({ ...prev, profilePhoto: "" }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* SECTION HEADER */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 tracking-tight">
          Profile Photo
        </h2>
        <p className="text-base font-normal text-slate-500 mt-0.5">
          Upload a clear, professional photo to make a great first impression
        </p>
      </div>

      {/* FORM CARD */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs">
        {/* Card Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
            <ImageIcon size={20} />
          </div>
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Avatar & Photo Settings
            </h3>
            <p className="text-sm font-normal text-slate-500">
              High-resolution portrait recommended (square aspect ratio)
            </p>
          </div>
        </div>

        {/* Upload Container */}
        <div className="flex flex-col items-center justify-center py-4">
          {/* Avatar Container */}
          <div className="relative group">
            {tutor?.profilePhoto ? (
              <div className="relative">
                <img
                  src={tutor.profilePhoto}
                  alt="Profile"
                  className="h-36 w-36 sm:h-44 sm:w-44 rounded-full border-4 border-slate-100 object-cover shadow-xs"
                />
                <button
                  type="button"
                  onClick={removeProfilePhoto}
                  title="Remove Photo"
                  className="absolute bottom-1 right-1 flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white shadow-sm transition-all hover:bg-red-700 hover:scale-105 active:scale-95"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ) : (
              <div className="flex h-36 w-36 sm:h-44 sm:w-44 items-center justify-center rounded-full border-2 border-dashed border-slate-200 bg-slate-50/50">
                <Camera size={44} className="text-slate-300" />
              </div>
            )}
          </div>

          {/* Upload Button */}
          <label className="mt-8 cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-7 py-3 text-base font-medium text-white transition-all hover:bg-slate-800 shadow-xs active:scale-98">
            <Upload size={18} />
            <span>{tutor?.profilePhoto ? "Change Photo" : "Upload Photo"}</span>
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleProfileUpload}
            />
          </label>

          <p className="mt-3 text-sm font-normal text-slate-500 text-center">
            Supported formats: PNG, JPG, WEBP &bull; Max size: 5MB
          </p>
        </div>
      </div>
    </div>
  );
}