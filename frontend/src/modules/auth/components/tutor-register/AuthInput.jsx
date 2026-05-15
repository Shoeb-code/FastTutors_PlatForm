export default function AuthInput({
    icon,
    type = "text",
    placeholder,
    name,
    value,
    onChange,
  }) {
    return (
      <div className="
        flex
        items-center
        border
        border-slate-200
        rounded-2xl
        px-4
        py-4
      ">
  
        <div className="
          text-slate-400
          mr-3
        ">
          {icon}
        </div>
  
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="
            w-full
            outline-none text-black
            bg-transparent
          "
        />
      </div>
    );
  }