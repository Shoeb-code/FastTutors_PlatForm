// src/modules/tutors/components/edit-profile/ProfileMediaForm.jsx

import { useState } from "react";
import { Camera,Upload,Trash2,ImageIcon,} from "lucide-react";

export default function ProfileMediaForm() {
  const [profilePreview,setProfilePreview,] = useState(null);
  const [coverPreview,setCoverPreview,] = useState(null);

  const handleProfileUpload =(e) => {
      const file = e.target.files[0];
      if (!file) return;
      setProfilePreview(URL.createObjectURL(file));
    };

  const handleCoverUpload =(e) => {
      const file = e.target.files[0];
      if (!file) return;
      setCoverPreview(URL.createObjectURL(file) );
    };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Media Settings
        </p>

        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          Profile Media
        </h2>

        <p className="mt-2 text-slate-500">
          Upload your profile and cover
          images to make your tutor
          profile more attractive.
        </p>
      </div>

      <div className="space-y-8">

        {/* Cover Photo */}
        <div className="rounded-[36px] border border-slate-200 bg-slate-50 p-6">

          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-violet-100 p-3">
              <ImageIcon
                className="text-violet-600"
                size={22}
              />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Cover Photo
              </h3>

              <p className="text-sm text-slate-500">
                Recommended: 1200 × 400
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[32px] border border-dashed border-slate-300 bg-white">

            {coverPreview ? (
              <div className="relative">
                <img
                  src={coverPreview}
                  alt="cover"
                  className="h-64 w-full object-cover"
                />

                <button
                  onClick={() =>
                    setCoverPreview(
                      null
                    )
                  }
                  className="absolute right-4 top-4 rounded-2xl bg-red-500 p-3 text-white shadow-lg transition hover:bg-red-600"
                >
                  <Trash2
                    size={18}
                  />
                </button>
              </div>
            ) : (
              <label className="flex h-64 cursor-pointer flex-col items-center justify-center gap-4 p-6 transition hover:bg-slate-50">

                <div className="rounded-full bg-blue-50 p-5">
                  <Upload
                    className="text-blue-600"
                    size={32}
                  />
                </div>

                <div className="text-center">
                  <h4 className="font-semibold text-slate-900">
                    Upload Cover Photo
                  </h4>

                  <p className="mt-1 text-sm text-slate-500">
                    PNG, JPG up to 5MB
                  </p>
                </div>

                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={
                    handleCoverUpload
                  }
                />
              </label>
            )}
          </div>
        </div>

        {/* Profile Photo */}
        <div className="rounded-[36px] border border-slate-200 bg-slate-50 p-6">

          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-2xl bg-blue-100 p-3">
              <Camera
                className="text-blue-600"
                size={22}
              />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Profile Photo
              </h3>

              <p className="text-sm text-slate-500">
                Recommended: 500 × 500
              </p>
            </div>
          </div>

          <div className="rounded-[32px] border border-dashed border-slate-300 bg-white p-8">

            <div className="flex flex-col items-center gap-5">

              {profilePreview ? (
                <div className="relative">
                  <img
                    src={
                      profilePreview
                    }
                    alt="profile"
                    className="h-40 w-40 rounded-full object-cover shadow-lg"
                  />

                  <button
                    onClick={() =>
                      setProfilePreview(
                        null
                      )
                    }
                    className="absolute bottom-2 right-2 rounded-full bg-red-500 p-2 text-white shadow-lg hover:bg-red-600"
                  >
                    <Trash2
                      size={16}
                    />
                  </button>
                </div>
              ) : (
                <div className="flex h-40 w-40 items-center justify-center rounded-full bg-slate-100">
                  <Camera
                    size={42}
                    className="text-slate-400"
                  />
                </div>
              )}

              <label className="cursor-pointer rounded-[22px] bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}