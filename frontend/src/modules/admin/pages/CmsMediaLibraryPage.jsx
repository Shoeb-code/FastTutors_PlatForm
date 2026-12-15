import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  Eye,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  deleteMediaAssetApi,
  listMediaAssetsApi,
  updateMediaAssetApi,
  uploadMediaAssetApi,
} from "../services/cmsAdminApi.js";

function formatBytes(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function CmsMediaLibraryPage() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState("");
  const [mimeFilter, setMimeFilter] = useState("");
  const [copiedId, setCopiedId] = useState(null);
  const [previewAsset, setPreviewAsset] = useState(null);
  const [editingAltId, setEditingAltId] = useState(null);
  const [altDraft, setAltDraft] = useState("");
  const [titleDraft, setTitleDraft] = useState("");

  const loadAssets = async () => {
    setLoading(true);
    try {
      const res = await listMediaAssetsApi({ search, mimeType: mimeFilter, limit: 60 });
      setAssets(res?.assets || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load media library");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    listMediaAssetsApi({ search: "", mimeType: mimeFilter, limit: 60 })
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
  }, [mimeFilter]);

  const handleUploadFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    try {
      for (const file of files) {
        if (file.size > 5 * 1024 * 1024) {
          toast.error(`${file.name} exceeds 5MB limit`);
          continue;
        }
        await uploadMediaAssetApi(file, {
          title: file.name.replace(/\.[^.]+$/, ""),
        });
      }
      toast.success("Media uploaded");
      await loadAssets();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleCopyUrl = async (asset) => {
    try {
      await navigator.clipboard.writeText(asset.url);
      setCopiedId(asset._id);
      toast.success("Image URL copied");
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      toast.error("Copy failed");
    }
  };

  const handleSaveMeta = async (id) => {
    try {
      const updated = await updateMediaAssetApi(id, {
        title: titleDraft,
        altText: altDraft,
      });
      setAssets((prev) => prev.map((a) => (a._id === id ? updated : a)));
      setEditingAltId(null);
      toast.success("Image details saved");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Update failed");
    }
  };

  const handleReplaceImage = async (id, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const updated = await updateMediaAssetApi(id, { file });
      setAssets((prev) => prev.map((a) => (a._id === id ? updated : a)));
      toast.success("Image replaced");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Replace failed");
    } finally {
      e.target.value = "";
    }
  };

  const handleDelete = async (asset) => {
    if (!window.confirm(`Delete "${asset.title}"?`)) return;
    try {
      await deleteMediaAssetApi(asset._id, false);
      toast.success("Media deleted");
      setAssets((prev) => prev.filter((a) => a._id !== asset._id));
    } catch (err) {
      if (err?.response?.status === 409) {
        const msg = err.response.data?.message || "Image is currently used on a page.";
        if (window.confirm(`${msg}\n\nDelete anyway?`)) {
          await deleteMediaAssetApi(asset._id, true);
          toast.success("Media deleted");
          setAssets((prev) => prev.filter((a) => a._id !== asset._id));
        }
      } else {
        toast.error(err?.response?.data?.message || "Delete failed");
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-[#E6E2DA] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9684D]">
            ASSET STORAGE
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#192B3A]">
            Media Library
          </h1>
          <p className="mt-1 text-sm text-[#65717C]">
            Upload, organize, edit alt text, replace, and manage website images via Cloudinary.
          </p>
        </div>

        <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-[10px] bg-[#192B3A] px-4 text-xs font-semibold text-white hover:bg-[#22394D]">
          {uploading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
          <span>{uploading ? "Uploading..." : "Upload Images"}</span>
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
            onChange={handleUploadFiles}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/55 p-3.5">
        <div className="relative min-w-[220px] flex-1">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#65717C]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && loadAssets()}
            placeholder="Search filename, title, or alt text..."
            className="h-9 w-full rounded-lg border border-[#E6E2DA] bg-white pl-9 pr-3 text-xs text-[#192B3A] outline-none focus:border-[#192B3A]"
          />
        </div>

        <select
          value={mimeFilter}
          onChange={(e) => setMimeFilter(e.target.value)}
          aria-label="Filter by file type"
          className="h-9 rounded-lg border border-[#E6E2DA] bg-white px-3 text-xs font-medium text-[#192B3A]"
        >
          <option value="">All Formats</option>
          <option value="image/jpeg">JPEG</option>
          <option value="image/png">PNG</option>
          <option value="image/webp">WebP</option>
          <option value="image/avif">AVIF</option>
        </select>

        <button
          type="button"
          onClick={loadAssets}
          className="h-9 rounded-lg border border-[#E6E2DA] bg-white px-3.5 text-xs font-semibold text-[#192B3A] hover:border-[#192B3A] cursor-pointer"
        >
          Search
        </button>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex h-48 items-center justify-center text-sm text-[#65717C]">
          <Loader2 size={20} className="mr-2 animate-spin" /> Loading media assets...
        </div>
      ) : assets.length === 0 ? (
        <div className="flex h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-[#E6E2DA] bg-[#F7F5F0]/50 p-6 text-center">
          <ImageIcon size={32} className="mb-2 text-[#65717C]" />
          <p className="text-sm font-semibold text-[#192B3A]">No media assets uploaded yet</p>
          <p className="mt-1 text-xs text-[#65717C]">
            Upload JPEG, PNG, WebP, or AVIF images up to 5MB.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {assets.map((asset) => {
            const isEditing = editingAltId === asset._id;
            return (
              <div
                key={asset._id}
                className="flex flex-col overflow-hidden rounded-xl border border-[#E6E2DA] bg-white"
              >
                <div className="relative aspect-[16/10] bg-[#F7F5F0]">
                  <img
                    src={asset.url}
                    alt={asset.altText || asset.title}
                    className="h-full w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setPreviewAsset(asset)}
                    title="Preview image"
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-[#192B3A] shadow-xs hover:bg-white cursor-pointer"
                  >
                    <Eye size={14} />
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-3.5">
                  {isEditing ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={titleDraft}
                        onChange={(e) => setTitleDraft(e.target.value)}
                        placeholder="Asset title"
                        className="h-8 w-full rounded-lg border border-[#E6E2DA] px-2.5 text-xs outline-none focus:border-[#192B3A]"
                      />
                      <input
                        type="text"
                        value={altDraft}
                        onChange={(e) => setAltDraft(e.target.value)}
                        placeholder="Descriptive alt text"
                        className="h-8 w-full rounded-lg border border-[#E6E2DA] px-2.5 text-xs outline-none focus:border-[#192B3A]"
                      />
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleSaveMeta(asset._id)}
                          className="h-7 flex-1 rounded-md bg-[#192B3A] text-[11px] font-semibold text-white cursor-pointer"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingAltId(null)}
                          className="h-7 rounded-md border border-[#E6E2DA] px-2.5 text-[11px] font-semibold text-[#65717C] cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="truncate text-sm font-semibold text-[#192B3A]">
                        {asset.title}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-[#65717C]">
                        {asset.mimeType} · {formatBytes(asset.sizeBytes)}
                        {asset.width ? ` · ${asset.width}×${asset.height}` : ""}
                      </p>
                      <p className="mt-1.5 line-clamp-1 text-xs text-[#65717C]">
                        Alt: {asset.altText || "Not set"}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingAltId(asset._id);
                          setTitleDraft(asset.title);
                          setAltDraft(asset.altText || "");
                        }}
                        className="mt-1 text-[11px] font-semibold text-[#B9684D] hover:underline cursor-pointer"
                      >
                        Edit title &amp; alt text
                      </button>
                    </div>
                  )}

                  <div className="mt-3 flex items-center justify-between gap-1.5 border-t border-[#E6E2DA] pt-3">
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(asset)}
                      className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg border border-[#E6E2DA] bg-[#F7F5F0]/60 text-[11px] font-semibold text-[#192B3A] hover:border-[#192B3A] cursor-pointer"
                    >
                      {copiedId === asset._id ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedId === asset._id ? "Copied" : "Copy URL"}</span>
                    </button>

                    <label
                      title="Replace image file"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E6E2DA] bg-white text-[#65717C] hover:text-[#192B3A]"
                    >
                      <RefreshCw size={13} />
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                        onChange={(e) => handleReplaceImage(asset._id, e)}
                        className="hidden"
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => handleDelete(asset)}
                      title="Delete asset"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] bg-white text-[#65717C] hover:text-[#9A4329] cursor-pointer"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      {previewAsset && (
        <div
          onClick={() => setPreviewAsset(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#192B3A]/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E6E2DA] px-4 py-3">
              <p className="text-sm font-semibold text-[#192B3A]">{previewAsset.title}</p>
              <button
                type="button"
                onClick={() => setPreviewAsset(null)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#65717C] hover:bg-[#F7F5F0] cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            <img
              src={previewAsset.url}
              alt={previewAsset.altText || previewAsset.title}
              className="max-h-[72vh] w-full bg-[#F7F5F0] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
