// src/modules/tutors/components/edit-profile/ProfileMediaForm.jsx

import { Camera, Trash2 } from "lucide-react";
import { uploadTutorMediaApi } from "../../services/tutorApi";

export default function ProfileMediaForm({tutor, setTutor,}) {

  const handleProfileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData =new FormData();
    formData.append( "profilePhoto",file);
    const response = await uploadTutorMediaApi(formData);
   
    setTutor((prev) => ({...prev, profilePhoto:response.data.profilePhoto,}));

  };

  const removeProfilePhoto =() => {
      setTutor((prev) => ({...prev, profilePhoto:"",}));
    };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Profile Settings
        </p>

        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          Profile Photo
        </h2>

        <p className="mt-2 text-slate-500">
          Upload a professional
          profile photo to
          build trust with
          parents and
          students.
        </p>
      </div>

      {/* Card */}
      <div className="rounded-[36px] border border-slate-200 bg-slate-50 p-8">
        <div className="flex flex-col items-center">
          {/* Avatar */}
          <div className="relative">

            {tutor?.profilePhoto ? (
              <>
                <img
                  src={
                    tutor.profilePhoto
                  }
                  alt="profile"
                  className="h-44 w-44 rounded-full border-4 border-white object-cover shadow-[0_10px_30px_rgba(15,23,42,0.12)]"
                />

                <button
                  type="button"
                  onClick={
                    removeProfilePhoto
                  }
                  className="absolute bottom-2 right-2 flex h-12 w-12 items-center justify-center rounded-full bg-red-500 text-white shadow-lg transition hover:bg-red-600"
                >
                  <Trash2
                    size={18}
                  />
                </button>
              </>
            ) : (
              <div className="flex h-44 w-44 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm">
                <Camera
                  size={50}
                  className="text-slate-400"
                />
              </div>
            )}
          </div>

          {/* Upload Button */}
          <label className="mt-8 cursor-pointer rounded-[24px] bg-slate-900 px-7 py-4 font-semibold text-white transition hover:bg-slate-800">
            Upload Profile Photo

            <input
              type="file"
              accept="image/*"
              hidden
              onChange={
                handleProfileUpload
              }
            />
          </label>

          <p className="mt-4 text-sm text-slate-500">
            PNG, JPG or WEBP
            (max 5MB)
          </p>
        </div>
      </div>
    </div>
  );
}