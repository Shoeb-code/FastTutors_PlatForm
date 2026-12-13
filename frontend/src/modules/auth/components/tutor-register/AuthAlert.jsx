import { AlertCircle, CheckCircle2 } from "lucide-react";

export default function AuthAlert({ type = "error", message }) {
  if (!message) return null;

  const isSuccess = type === "success";

  return (
    <div
      role="alert"
      className={`rounded-xl border px-3.5 py-3 text-xs sm:text-sm font-medium leading-relaxed ${
        isSuccess
          ? "border-[#DDE5DC] bg-[#DDE5DC]/45 text-[#192B3A]"
          : "border-[#B9684D]/35 bg-[#F7F5F0] text-[#9A4329]"
      }`}
    >
      <div className="flex items-start gap-2.5">
        {isSuccess ? (
          <CheckCircle2
            size={16}
            className="mt-0.5 shrink-0 text-[#192B3A]"
            aria-hidden="true"
          />
        ) : (
          <AlertCircle
            size={16}
            className="mt-0.5 shrink-0 text-[#B9684D]"
            aria-hidden="true"
          />
        )}
        <span className="flex-1">{message}</span>
      </div>
    </div>
  );
}
