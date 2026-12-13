import { IndianRupee, Check } from "lucide-react";

const FEE_OPTIONS = [2500, 3000, 3500, 4000, 4500, 5000, 6000, 7000, 8000];

export default function BudgetStep({
  formData,
  updateFormData,
  errors = {},
}) {
  const isNegotiable = formData.isNegotiable !== false;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold tracking-tight text-[#192B3A] sm:text-xl">
          Monthly budget &amp; learning notes
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-[#65717C]">
          Specify your expected monthly fee in INR and share any specific goals
          or timings tutors should know.
        </p>
      </div>

      {/* Monthly Budget Input */}
      <div className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/75 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="tuition-fee-input"
            className="text-sm font-medium text-[#192B3A]"
          >
            Monthly Tuition Budget <span className="text-[#B9684D]">*</span>
          </label>
          <span className="rounded-md border border-[#E6E2DA] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#65717C]">
            INR / month
          </span>
        </div>

        <div
          className={`mt-3 flex min-h-[52px] items-center overflow-hidden rounded-xl border bg-white transition-colors ${
            errors.fee
              ? "border-rose-500 ring-2 ring-rose-500/10"
              : "border-[#E6E2DA] focus-within:border-[#192B3A] focus-within:ring-2 focus-within:ring-[#192B3A]/10"
          }`}
        >
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border-r border-[#E6E2DA] bg-[#F7F5F0]/50 text-[#192B3A]">
            <IndianRupee size={17} aria-hidden="true" />
          </div>
          <input
            id="tuition-fee-input"
            type="number"
            inputMode="numeric"
            min="0"
            placeholder="Enter monthly budget"
            aria-invalid={Boolean(errors.fee)}
            value={formData.fee || ""}
            onChange={(e) =>
              updateFormData(
                "fee",
                e.target.value === "" ? "" : Number(e.target.value)
              )
            }
            className="h-12 w-full bg-transparent px-3.5 text-base font-semibold text-[#192B3A] outline-none tabular-nums placeholder:font-normal placeholder:text-[#65717C]/65"
          />
          <span className="mr-4 shrink-0 text-xs font-medium text-[#65717C]">
            / month
          </span>
        </div>

        {errors.fee && (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.fee}
          </p>
        )}

        {/* Quick Budget Presets */}
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-wider text-[#65717C] uppercase">
              Suggested Monthly Budgets
            </span>
            {formData.fee && (
              <button
                type="button"
                onClick={() => updateFormData("fee", "")}
                className="cursor-pointer text-xs font-medium text-[#65717C] hover:text-[#192B3A]"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {FEE_OPTIONS.map((amount) => {
              const isSelected = Number(formData.fee) === amount;
              return (
                <button
                  key={amount}
                  type="button"
                  onClick={() => updateFormData("fee", amount)}
                  className={`min-h-[38px] cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                    isSelected
                      ? "border-[#192B3A] bg-[#192B3A] text-[#F7F5F0]"
                      : "border-[#E6E2DA] bg-white text-[#192B3A] hover:border-[#192B3A]/40"
                  }`}
                >
                  ₹{amount.toLocaleString("en-IN")}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Budget Flexibility Segmented Toggle */}
      <div>
        <span className="mb-2 block text-sm font-medium text-[#192B3A]">
          Budget Flexibility
        </span>
        <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0] p-1.5">
          <button
            type="button"
            aria-pressed={isNegotiable}
            onClick={() => updateFormData("isNegotiable", true)}
            className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors ${
              isNegotiable
                ? "bg-[#192B3A] text-[#F7F5F0]"
                : "text-[#65717C] hover:text-[#192B3A]"
            }`}
          >
            {isNegotiable && <Check size={14} aria-hidden="true" />}
            <span>Flexible / Negotiable</span>
          </button>

          <button
            type="button"
            aria-pressed={!isNegotiable}
            onClick={() => updateFormData("isNegotiable", false)}
            className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors ${
              !isNegotiable
                ? "bg-[#192B3A] text-[#F7F5F0]"
                : "text-[#65717C] hover:text-[#192B3A]"
            }`}
          >
            {!isNegotiable && <Check size={14} aria-hidden="true" />}
            <span>Fixed budget</span>
          </button>
        </div>
      </div>

      {/* Requirement Description */}
      <div>
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <label
            htmlFor="tuition-description-input"
            className="block text-sm font-medium text-[#192B3A]"
          >
            Requirement Description <span className="text-[#B9684D]">*</span>
          </label>
          <span className="text-xs text-[#65717C] tabular-nums">
            {(formData.description || "").length}/500
          </span>
        </div>

        <textarea
          id="tuition-description-input"
          rows={4}
          maxLength={500}
          aria-invalid={Boolean(errors.description)}
          placeholder="Example: Looking for CBSE Class 10 Mathematics support in the evening, 4 days a week..."
          value={formData.description || ""}
          onChange={(e) => updateFormData("description", e.target.value)}
          className={`w-full rounded-xl border bg-white p-3.5 text-base leading-relaxed text-[#192B3A] outline-none transition-colors placeholder:text-[#65717C]/65 sm:text-sm ${
            errors.description
              ? "border-rose-500 ring-2 ring-rose-500/10"
              : "border-[#E6E2DA] focus:border-[#192B3A] focus:ring-2 focus:ring-[#192B3A]/10"
          }`}
        />

        {errors.description ? (
          <p className="mt-1.5 text-xs font-medium text-rose-600">
            {errors.description}
          </p>
        ) : (
          <p className="mt-1.5 text-xs text-[#65717C]">
            Share preferred days, timing, exam focus, or learning goals.
          </p>
        )}
      </div>
    </div>
  );
}
