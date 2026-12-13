export default function AuthInput({
  id,
  label,
  required = false,
  icon = null,
  type = "text",
  placeholder,
  name,
  value,
  onChange,
  autoComplete,
  inputMode,
  helperText,
  rightElement = null,
}) {
  const inputId = id || (name ? `auth-field-${name}` : undefined);

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 flex items-center gap-1 text-[13px] font-medium text-[#192B3A]"
        >
          <span>{label}</span>
          {required && (
            <span className="text-[#B9684D]" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div className="flex min-h-[44px] items-center rounded-lg border border-[#E6E2DA] bg-white px-3.5 transition-colors focus-within:border-[#192B3A] focus-within:ring-1 focus-within:ring-[#192B3A] hover:border-[#65717C]/55">
        {icon && (
          <div className="mr-2.5 shrink-0 text-[#65717C]" aria-hidden="true">
            {icon}
          </div>
        )}

        <input
          id={inputId}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          required={required}
          className="min-h-[42px] w-full bg-transparent text-sm text-[#192B3A] placeholder:text-[#65717C]/65 focus:outline-none"
        />

        {rightElement && <div className="ml-2 shrink-0">{rightElement}</div>}
      </div>

      {helperText && (
        <p className="mt-1.5 text-xs text-[#65717C]">{helperText}</p>
      )}
    </div>
  );
}
