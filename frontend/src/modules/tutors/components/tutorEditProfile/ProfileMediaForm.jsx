import { Camera, Trash2, Upload } from "lucide-react";
import { uploadTutorMediaApi } from "../../services/tutorApi";

export default function ProfileMediaForm({ tutor, setTutor }) {
  const handleProfileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    // In a real app, you might want to add a loading state here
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
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900">Profile Photo</h2>
        <p className="text-sm text-slate-500 mt-1">Upload a professional photo to build trust.</p>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm transition-all hover:shadow-md">
        <div className="flex flex-col items-center">
          
          {/* Avatar Container */}
          <div className="relative group">
            {tutor?.profilePhoto ? (
              <div className="relative">
                <img
                  src={tutor.profilePhoto}
                  alt="profile"
                  className="h-32 w-32 sm:h-40 sm:w-40 rounded-full border-4 border-slate-50 object-cover shadow-inner"
                />
                <button
                  type="button"
                  onClick={removeProfilePhoto}
                  className="absolute bottom-0 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white shadow-lg transition-transform hover:scale-105 hover:bg-red-600"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ) : (
              <div className="flex h-32 w-32 sm:h-40 sm:w-40 items-center justify-center rounded-full border-2 border-dashed border-slate-200 bg-slate-50">
                <Camera size={40} className="text-slate-300" />
              </div>
            )}
          </div>

          {/* Upload Button */}
          <label className="mt-8 w-full sm:w-auto cursor-pointer flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-8 py-3.5 font-bold text-white transition-all hover:bg-slate-800 hover:shadow-lg active:scale-95">
            <Upload size={18} />
            {tutor?.profilePhoto ? "Change Photo" : "Upload Photo"}
            <input type="file" accept="image/*" hidden onChange={handleProfileUpload} />
          </label>

          <p className="mt-4 text-xs text-slate-400 text-center">
            Supported: PNG, JPG, WEBP (Max 5MB)
          </p>
        </div>
      </div>
    </div>
  );
}