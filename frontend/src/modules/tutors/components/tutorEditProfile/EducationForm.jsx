import { GraduationCap, School, Trash2, Plus } from "lucide-react";

// Consistent SaaS-level design tokens
const inputClass = "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10";
const labelClass = "mb-1 block text-[10px] font-bold uppercase tracking-wider text-slate-500";

export default function EducationForm({ tutor, setTutor }) {
  const handleChange = (index, field, value) => {
    setTutor((prev) => {
      const updated = [...(prev.education || [])];
      updated[index] = { ...(updated[index] || {}), [field]: value };
      return { ...prev, education: updated };
    });
  };

  const addEducation = () => {
    setTutor((prev) => ({
      ...prev,
      education: [
        ...(prev.education || []),
        { degree: "", institution: "", specialization: "", type: "", startYear: "", endYear: "" },
      ],
    }));
  };

  const removeEducation = (index) => {
    setTutor((prev) => ({
      ...prev,
      education: (prev.education || []).filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900">Education</h2>
        <p className="text-sm text-slate-500">Add your qualifications to build credibility.</p>
      </div>

      {/* Education List */}
      <div className="space-y-4">
        {tutor?.education?.map((item, index) => (
          <div key={index} className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-100 shadow-sm relative transition-all hover:shadow-md">
            
            {/* Header / Remove Action */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-xl"><GraduationCap size={20} /></div>
                <h3 className="font-bold text-slate-900 text-sm">Entry {index + 1}</h3>
              </div>
              {tutor?.education?.length > 1 && (
                <button type="button" onClick={() => removeEducation(index)} className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                  <Trash2 size={18} />
                </button>
              )}
            </div>

            {/* Form Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Degree</label>
                <input type="text" placeholder="B.Tech" value={item.degree || ""} onChange={(e) => handleChange(index, "degree", e.target.value)} className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>Institution</label>
                <input type="text" placeholder="University Name" value={item.institution || ""} onChange={(e) => handleChange(index, "institution", e.target.value)} className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>Specialization</label>
                <input type="text" placeholder="Mechanical Engineering" value={item.specialization || ""} onChange={(e) => handleChange(index, "specialization", e.target.value)} className={inputClass} />
              </div>

              {/* Education Type Select */}
              <div>
                <label className={labelClass}>Education Type</label>
                <div className="relative">
                  <School size={16} className="absolute left-3 top-3 text-slate-400" />
                  <select value={item.type || ""} onChange={(e) => handleChange(index, "type", e.target.value)} className={`${inputClass} pl-9`}>
                    <option value="">Select Type</option>
                    <option value="10th">10th</option>
                    <option value="12th">12th</option>
                    <option value="Diploma">Diploma</option>
                    <option value="UG">Undergraduate (UG)</option>
                    <option value="PG">Postgraduate (PG)</option>
                    <option value="PhD">PhD</option>
                    <option value="Certification">Certification</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Start Year</label>
                <input type="number" placeholder="2021" value={item.startYear || ""} onChange={(e) => handleChange(index, "startYear", e.target.value)} className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>End Year</label>
                <input type="number" placeholder="2025" value={item.endYear || ""} onChange={(e) => handleChange(index, "endYear", e.target.value)} className={inputClass} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Button */}
      <button
        type="button"
        onClick={addEducation}
        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-sm"
      >
        <Plus size={20} />
        Add Education
      </button>
    </div>
  );
}