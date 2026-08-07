// src/modules/auth/components/AuthInput.jsx
export default function AuthInput({ icon, type = "text", placeholder, name, value, onChange }) {
  return (
    <div className="flex items-center border border-slate-200 rounded-xl px-2 py-4 bg-white shadow-sm transition-all focus-within:border-black">
      {icon &&
       <div className="text-slate-400 mr-3 shrink-0">{icon}</div>}
      <input 
      type={type} 
      name={name} 
      value={value} 
      onChange={onChange} 
      placeholder={placeholder} 
      className="w-full bg-transparent text-[15px] sm:text-[17px] text-black outline-none" />
    </div>
  );
}