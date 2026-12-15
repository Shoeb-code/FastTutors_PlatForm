import { useEffect, useState } from "react";
import { Check, Image as ImageIcon, Loader2, Search, Upload, X } from "lucide-react";
import toast from "react-hot-toast";
import {
  listMediaAssetsApi,
  uploadMediaAssetApi,
} from "../services/cmsAdminApi.js";

export default function CmsMediaPickerModal({ open, onClose, onSelect }) {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState("");

  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setSelectedUrl("");
      setLoading(true);
    }
  }

  const fetchMedia = async (query = "") => {
    setLoading(true);
    try {
      const res = await listMediaAssetsApi({ search: query, limit: 36 });
      setAssets(res?.assets || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load media library");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!open) return;
    let active = true;
    listMediaAssetsApi({ search: "", limit: 36 })
      .then((res) => {
        if (active) setAssets(res?.assets || []);
      })
      .catch((err) => {
        if (active) {
          toast.error(err?.response?.data?.message || "Failed to load media library");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [open]);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const asset = await uploadMediaAssetApi(file, {
        title: file.name.replace(/\.[^.]+$/, ""),
      });
      toast.success("Image uploaded");
      setAssets((prev) => [asset, ...prev]);
      setSelectedUrl(asset.url);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#192B3A]/45 p-4">
      <div className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E6E2DA] px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-[#192B3A]">Select or Upload Media</h2>
            <p className="text-xs text-[#65717C]">
              Choose an existing asset or upload a new JPG, PNG, WebP, or AVIF image (max 5MB).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close media picker"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#65717C] hover:bg-[#F7F5F0] cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E2DA] bg-[#F7F5F0]/60 px-5 py-3">
          <div className="relative min-w-[220px] flex-1">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#65717C]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  fetchMedia(search);
                }
              }}
              placeholder="Search uploaded assets..."
              className="h-9 w-full rounded-lg border border-[#E6E2DA] bg-white pl-9 pr-3 text-xs text-[#192B3A] outline-none focus:border-[#192B3A]"
            />
          </div>

          <label className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-[#192B3A] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#22394D]">
            {uploading ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Upload size={14} />
            )}
            <span>{uploading ? "Uploading..." : "Upload New Image"}</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
              onChange={handleUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {loading ? (
            <div className="flex h-48 items-center justify-center text-sm text-[#65717C]">
              <Loader2 size={20} className="mr-2 animate-spin" /> Loading assets...
            </div>
          ) : assets.length === 0 ? (
            <div className="flex h-48 flex-col items-center justify-center rounded-xl border border-dashed border-[#E6E2DA] bg-[#F7F5F0]/50 text-center">
              <ImageIcon size={28} className="mb-2 text-[#65717C]" />
              <p className="text-sm font-semibold text-[#192B3A]">No images found</p>
              <p className="mt-1 text-xs text-[#65717C]">
                Upload an image above to use it across pages.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4">
              {assets.map((asset) => {
                const isSelected = selectedUrl === asset.url;
                return (
                  <button
                    key={asset._id}
                    type="button"
                    onClick={() => setSelectedUrl(asset.url)}
                    className={`group relative overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#192B3A] ring-2 ring-[#192B3A]"
                        : "border-[#E6E2DA] hover:border-[#192B3A]/60"
                    }`}
                  >
                    <div className="aspect-[4/3] w-full bg-[#F7F5F0]">
                      <img
                        src={asset.url}
                        alt={asset.altText || asset.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-2">
                      <p className="truncate text-xs font-semibold text-[#192B3A]">
                        {asset.title}
                      </p>
                      <p className="truncate text-[11px] text-[#65717C]">
                        {Math.round((asset.sizeBytes || 0) / 1024)} KB
                      </p>
                    </div>
                    {isSelected && (
                      <span className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#192B3A] text-white">
                        <Check size={13} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[#E6E2DA] px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="h-9 rounded-lg border border-[#E6E2DA] bg-white px-4 text-xs font-semibold text-[#65717C] hover:text-[#192B3A] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!selectedUrl}
            onClick={() => {
              onSelect(selectedUrl);
              onClose();
            }}
            className="h-9 rounded-lg bg-[#192B3A] px-4 text-xs font-semibold text-white hover:bg-[#22394D] disabled:opacity-50 cursor-pointer"
          >
            Use Selected Image
          </button>
        </div>
      </div>
    </div>
  );
}
