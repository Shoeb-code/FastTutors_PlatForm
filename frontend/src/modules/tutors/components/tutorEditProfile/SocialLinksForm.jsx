// src/modules/tutors/components/edit-profile/SocialLinksForm.jsx

import { useState } from "react";
import {
  Globe,
  ExternalLink,
  Link2,
} from "lucide-react";
import {
    FaLinkedin,
    FaYoutube,
  } from "react-icons/fa";

export default function SocialLinksForm() {
  const [socialLinks,
    setSocialLinks,
  ] = useState({
    linkedin: "",
    youtube: "",
    website: "",
  });

  const handleChange = (
    field,
    value
  ) => {
    setSocialLinks(
      (prev) => ({
        ...prev,
        [field]: value,
      })
    );
  };

  const socialFields = [
    {
      key: "linkedin",
      label:
        "LinkedIn Profile",
  
      placeholder:
        "https://linkedin.com/in/yourprofile",
  
      icon:
        FaLinkedin,
  
      bg:
        "bg-blue-100",
  
      color:
        "text-blue-600",
    },
  
    {
      key: "youtube",
      label:
        "YouTube Channel",
  
      placeholder:
        "https://youtube.com/@yourchannel",
  
      icon:
        FaYoutube,
  
      bg:
        "bg-red-100",
  
      color:
        "text-red-600",
    },
  
    {
      key: "website",
      label:
        "Personal Website",
  
      placeholder:
        "https://yourwebsite.com",
  
      icon:
        Globe,
  
      bg:
        "bg-emerald-100",
  
      color:
        "text-emerald-600",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Social Presence
        </p>

        <h2 className="mt-2 text-3xl font-bold text-slate-900">
          Social Links
        </h2>

        <p className="mt-2 text-slate-500">
          Add your professional
          links to build trust
          and improve profile
          credibility.
        </p>
      </div>

      <div className="space-y-6">

        {/* Form Card */}
        <div className="rounded-[36px] border border-slate-200 bg-slate-50 p-6">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-2xl bg-violet-100 p-3">
              <Link2
                className="text-violet-600"
                size={22}
              />
            </div>

            <div>
              <h3 className="font-bold text-slate-900">
                Professional Links
              </h3>

              <p className="text-sm text-slate-500">
                Showcase your online presence
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {socialFields.map(
              (field) => {
                const Icon =
                  field.icon;

                return (
                  <div
                    key={
                      field.key
                    }
                  >
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      {
                        field.label
                      }
                    </label>

                    <div className="relative">
                      <div
                        className={`absolute left-4 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-xl p-2 ${field.bg}`}
                      >
                        <Icon
                          size={
                            18
                          }
                          className={
                            field.color
                          }
                        />
                      </div>

                      <input
                        type="url"
                        placeholder={
                          field.placeholder
                        }
                        value={
                          socialLinks[
                            field.key
                          ]
                        }
                        onChange={(
                          e
                        ) =>
                          handleChange(
                            field.key,
                            e.target
                              .value
                          )
                        }
                        className="w-full rounded-[24px] border border-slate-200 bg-white py-4 pl-16 pr-5 outline-none transition focus:border-blue-500"
                      />
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>

        {/* Preview */}
        <div className="rounded-[36px] bg-slate-900 p-6 text-white">

          <h3 className="text-lg font-bold">
            Social Preview
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            This is how students
            will view your links.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-3">

            {/* LinkedIn */}
            <div className="rounded-[28px] bg-white/10 p-5 backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between">
              <FaLinkedin
                   className="text-blue-400"
                    size={24}
                 />

                <ExternalLink
                  size={16}
                  className="text-slate-400"
                />
              </div>

              <p className="text-sm text-slate-400">
                LinkedIn
              </p>

              <p className="mt-2 truncate font-medium">
                {socialLinks.linkedin ||
                  "Not Added"}
              </p>
            </div>

            {/* YouTube */}
            <div className="rounded-[28px] bg-white/10 p-5 backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between">
              <FaYoutube
                className="text-red-400"
                size={24}
                 />

                <ExternalLink
                  size={16}
                  className="text-slate-400"
                />
              </div>

              <p className="text-sm text-slate-400">
                YouTube
              </p>

              <p className="mt-2 truncate font-medium">
                {socialLinks.youtube ||
                  "Not Added"}
              </p>
            </div>

            {/* Website */}
            <div className="rounded-[28px] bg-white/10 p-5 backdrop-blur-xl">
              <div className="mb-4 flex items-center justify-between">
                <Globe
                  className="text-emerald-400"
                  size={24}
                />

                <ExternalLink
                  size={16}
                  className="text-slate-400"
                />
              </div>

              <p className="text-sm text-slate-400">
                Website
              </p>

              <p className="mt-2 truncate font-medium">
                {socialLinks.website ||
                  "Not Added"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}