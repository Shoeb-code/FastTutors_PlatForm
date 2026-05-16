// src/modules/tutors/components/TutorAvailability.jsx

import {CalendarDays, Clock3, Laptop, MapPin, Pencil,} from "lucide-react";
  
  export default function TutorAvailability({ availability = {},}) {
    const { 
        mode = "Online + Offline",
        timezone ="Asia/Kolkata",
  
      weeklySchedule = [
        {
          day: "Monday",
          time:"5:00 PM - 9:00 PM",
        },
  
        {
          day:"Tuesday",
          time:"5:00 PM - 9:00 PM",
        },
  
        {
          day:"Wednesday",
          time:"6:00 PM - 9:00 PM",
        },
  
        {
          day:"Thursday",
          time:"5:00 PM - 9:00 PM",
        },
  
        {
          day:"Friday",
          time:"5:00 PM - 9:00 PM",
        },
  
        {
          day:"Saturday",
          time:"10:00 AM - 2:00 PM",
        },
  
        {
          day:"Sunday",
          time:"Unavailable",
        },
      ],
    } = availability;
  
    return (
      <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
  
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-violet-50 p-3">
              <CalendarDays
                size={22}
                className="text-violet-600"
              />
            </div>
  
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Availability
              </h2>
  
              <p className="text-sm text-slate-500">
                Teaching schedule
              </p>
            </div>
          </div>
  
          <button className="flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
            <Pencil size={16} />
            Edit
          </button>
        </div>
  
        {/* Mode + Timezone */}
        <div className="mb-6 grid gap-4 md:grid-cols-2">
  
          {/* Mode */}
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Laptop
                size={18}
                className="text-blue-600"
              />
  
              <h4 className="font-semibold text-slate-900">
                Teaching Mode
              </h4>
            </div>
  
            <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              {mode}
            </span>
          </div>
  
          {/* Timezone */}
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
            <div className="mb-3 flex items-center gap-2">
              <MapPin
                size={18}
                className="text-emerald-600"
              />
  
              <h4 className="font-semibold text-slate-900">
                Timezone
              </h4>
            </div>
  
            <p className="font-medium text-slate-700">
              {timezone}
            </p>
          </div>
        </div>
  
        {/* Schedule */}
        <div>
          <div className="mb-4 flex items-center gap-2">
            <Clock3
              size={18}
              className="text-slate-700"
            />
  
            <h3 className="font-semibold text-slate-900">
              Weekly Schedule
            </h3>
          </div>
  
          <div className="space-y-3">
            {weeklySchedule.map(
              (item) => {
                const isAvailable =
                  item.time !==
                  "Unavailable";
  
                return (
                  <div
                    key={
                      item.day
                    }
                    className="flex items-center justify-between rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-4 transition hover:bg-white"
                  >
                    <div>
                      <h4 className="font-semibold text-slate-900">
                        {
                          item.day
                        }
                      </h4>
  
                      <p className="text-sm text-slate-500">
                        {
                          item.time
                        }
                      </p>
                    </div>
  
                    <span
                      className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                        isAvailable
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {isAvailable
                        ? "Available"
                        : "Unavailable"}
                    </span>
                  </div>
                );
              }
            )}
          </div>
        </div>
      </div>
    );
  }
