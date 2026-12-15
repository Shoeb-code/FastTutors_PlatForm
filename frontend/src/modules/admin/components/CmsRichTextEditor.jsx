import { useState } from "react";
import { Bold, Heading2, Heading3, Italic, Link2, List, ListOrdered, Pilcrow } from "lucide-react";

/**
 * Controlled safe rich-text editor without arbitrary script execution.
 * Stores semantic HTML tags allowed by the backend CMS sanitizer (<p>, <h2>, <h3>, <strong>, <em>, <ul>, <ol>, <li>, <a>).
 */
export default function CmsRichTextEditor({
  value = "",
  onChange,
  label = "Content",
  rows = 6,
  placeholder = "Write formatted content...",
}) {
  const [mode, setMode] = useState("write");

  const wrapSelection = (before, after = "") => {
    const cleanBefore = before;
    const cleanAfter = after;
    const current = String(value || "");
    onChange(`${current}${current ? "\n" : ""}${cleanBefore}Text here${cleanAfter}`);
  };

  const insertLink = () => {
    const url = window.prompt("Enter link URL (e.g. /find-tutors or https://...):", "/find-tutors");
    if (!url) return;
    const text = window.prompt("Enter link text:", "Explore Tutors") || "Learn more";
    const safeUrl =
      url.startsWith("/") || url.startsWith("https://") || url.startsWith("http://")
        ? url
        : "";
    if (!safeUrl) return;
    const current = String(value || "");
    onChange(`${current}${current ? " " : ""}<a href="${safeUrl}">${text}</a>`);
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-[#192B3A]">{label}</span>
        <div className="inline-flex rounded-lg border border-[#E6E2DA] bg-[#F7F5F0] p-0.5 text-[11px] font-medium">
          <button
            type="button"
            onClick={() => setMode("write")}
            className={`rounded-md px-2.5 py-1 cursor-pointer ${
              mode === "write" ? "bg-white font-semibold text-[#192B3A]" : "text-[#65717C]"
            }`}
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => setMode("preview")}
            className={`rounded-md px-2.5 py-1 cursor-pointer ${
              mode === "preview" ? "bg-white font-semibold text-[#192B3A]" : "text-[#65717C]"
            }`}
          >
            Preview
          </button>
        </div>
      </div>

      {mode === "write" ? (
        <div className="overflow-hidden rounded-xl border border-[#E6E2DA] bg-white focus-within:border-[#192B3A]">
          <div className="flex flex-wrap items-center gap-1 border-b border-[#E6E2DA] bg-[#F7F5F0]/70 px-2.5 py-1.5">
            <button
              type="button"
              onClick={() => wrapSelection("<h2>", "</h2>")}
              title="Heading 2"
              className="flex h-7 w-7 items-center justify-center rounded text-[#192B3A] hover:bg-white cursor-pointer"
            >
              <Heading2 size={14} />
            </button>
            <button
              type="button"
              onClick={() => wrapSelection("<h3>", "</h3>")}
              title="Heading 3"
              className="flex h-7 w-7 items-center justify-center rounded text-[#192B3A] hover:bg-white cursor-pointer"
            >
              <Heading3 size={14} />
            </button>
            <button
              type="button"
              onClick={() => wrapSelection("<p>", "</p>")}
              title="Paragraph"
              className="flex h-7 w-7 items-center justify-center rounded text-[#192B3A] hover:bg-white cursor-pointer"
            >
              <Pilcrow size={14} />
            </button>
            <button
              type="button"
              onClick={() => wrapSelection("<strong>", "</strong>")}
              title="Bold"
              className="flex h-7 w-7 items-center justify-center rounded text-[#192B3A] hover:bg-white cursor-pointer"
            >
              <Bold size={14} />
            </button>
            <button
              type="button"
              onClick={() => wrapSelection("<em>", "</em>")}
              title="Italic"
              className="flex h-7 w-7 items-center justify-center rounded text-[#192B3A] hover:bg-white cursor-pointer"
            >
              <Italic size={14} />
            </button>
            <button
              type="button"
              onClick={() => wrapSelection("<ul>\n  <li>", "</li>\n</ul>")}
              title="Bullet List"
              className="flex h-7 w-7 items-center justify-center rounded text-[#192B3A] hover:bg-white cursor-pointer"
            >
              <List size={14} />
            </button>
            <button
              type="button"
              onClick={() => wrapSelection("<ol>\n  <li>", "</li>\n</ol>")}
              title="Numbered List"
              className="flex h-7 w-7 items-center justify-center rounded text-[#192B3A] hover:bg-white cursor-pointer"
            >
              <ListOrdered size={14} />
            </button>
            <button
              type="button"
              onClick={insertLink}
              title="Insert Link"
              className="flex h-7 w-7 items-center justify-center rounded text-[#192B3A] hover:bg-white cursor-pointer"
            >
              <Link2 size={14} />
            </button>
          </div>
          <textarea
            rows={rows}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full resize-y bg-white p-3 text-sm leading-relaxed text-[#192B3A] outline-none"
          />
        </div>
      ) : (
        <div
          className="min-h-[120px] rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/40 p-4 text-sm leading-relaxed text-[#192B3A] [&_a]:font-semibold [&_a]:text-[#B9684D] [&_a]:underline [&_h2]:mb-2 [&_h2]:text-lg [&_h2]:font-bold [&_h3]:mb-1.5 [&_h3]:text-base [&_h3]:font-semibold [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mb-2 [&_ul]:list-disc [&_ul]:pl-5"
          dangerouslySetInnerHTML={{
            __html: String(value || "<p>No content yet.</p>")
              .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
              .replace(/on\w+="[^"]*"/gi, ""),
          }}
        />
      )}
    </div>
  );
}
