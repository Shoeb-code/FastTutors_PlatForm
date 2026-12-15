import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, Lock, Save, ShieldCheck, UploadCloud } from "lucide-react";
import toast from "react-hot-toast";
import {
  getPricingCmsOverviewApi,
  publishCmsPageApi,
  saveCmsPageDraftApi,
} from "../services/cmsAdminApi.js";

export default function CmsPricingManagerPage() {
  const [plans, setPlans] = useState([]);
  const [pricingPage, setPricingPage] = useState(null);
  const [payload, setPayload] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    getPricingCmsOverviewApi()
      .then((res) => {
        setPlans(res?.plans || []);
        setPricingPage(res?.pricingPage || null);
        setPayload(res?.pricingPage?.draftSnapshot?.contentPayload || {});
      })
      .catch((err) =>
        toast.error(err?.response?.data?.message || "Failed to load pricing CMS")
      )
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!pricingPage) return;
    setSaving(true);
    try {
      const updated = await saveCmsPageDraftApi(pricingPage._id, {
        title: pricingPage.title,
        contentPayload: payload,
      });
      setPricingPage(updated);
      toast.success("Pricing marketing copy draft saved");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!pricingPage) return;
    if (!window.confirm("Publish updated Pricing Page copy live?")) return;
    setPublishing(true);
    try {
      await saveCmsPageDraftApi(pricingPage._id, {
        title: pricingPage.title,
        contentPayload: payload,
      });
      const published = await publishCmsPageApi(pricingPage._id, "Published Pricing Copy");
      setPricingPage(published);
      toast.success("Pricing Page copy published live");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Publish failed");
    } finally {
      setPublishing(false);
    }
  };

  if (loading || !payload) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-[#65717C]">
        <Loader2 size={18} className="mr-2 animate-spin" /> Loading pricing manager...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6E2DA] pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9684D]">
            PRICING &amp; CONVERSION COPY
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#192B3A]">
            Pricing Page CMS
          </h1>
          <p className="mt-1 text-sm text-[#65717C]">
            Edit page presentation and headings while keeping transactional checkout prices authoritative in MongoDB.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/admin/cms/faqs"
            className="inline-flex h-10 items-center rounded-xl border border-[#E6E2DA] bg-white px-3.5 text-xs font-semibold text-[#192B3A]"
          >
            Manage Pricing FAQs
          </Link>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-white px-4 text-xs font-semibold text-[#192B3A] cursor-pointer"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            <span>Save Draft</span>
          </button>
          <button
            type="button"
            disabled={publishing}
            onClick={handlePublish}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#192B3A] px-4 text-xs font-semibold text-white hover:bg-[#B9684D] cursor-pointer"
          >
            {publishing ? <Loader2 size={14} className="animate-spin" /> : <UploadCloud size={14} />}
            <span>Publish Copy</span>
          </button>
        </div>
      </div>

      {/* Authoritative Transactional Plans (Read-Only Separation) */}
      <div className="rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/70 p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck size={17} className="text-[#192B3A]" />
            <h2 className="text-sm font-bold text-[#192B3A]">
              Authoritative Backend Subscription Plans
            </h2>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#E6E2DA] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#65717C]">
            <Lock size={11} /> Locked from marketing edits (Checkout safe)
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan._id} className="rounded-xl border border-[#E6E2DA] bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#192B3A]">{plan.name}</span>
                {plan.badge && (
                  <span className="rounded-full bg-[#F7F5F0] px-2 py-0.5 text-[10px] font-semibold text-[#B9684D]">
                    {plan.badge}
                  </span>
                )}
              </div>
              <p className="mt-2 text-2xl font-bold tabular-nums text-[#192B3A]">
                ₹{plan.priceInRupees}{" "}
                <span className="text-xs font-medium text-[#65717C]">
                  / {plan.durationDays} days
                </span>
              </p>
              <p className="mt-1 text-xs text-[#65717C]">
                Up to {plan.contactLimit} tutor contact unlocks
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Editable Marketing Display Copy */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-[#E6E2DA] bg-white p-5">
          <h2 className="text-sm font-bold text-[#192B3A]">Hero Presentation</h2>

          <div>
            <label className="mb-1 block text-xs font-semibold">Eyebrow</label>
            <input
              type="text"
              value={payload.hero?.eyebrow || ""}
              onChange={(e) =>
                setPayload({ ...payload, hero: { ...(payload.hero || {}), eyebrow: e.target.value } })
              }
              className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold">Heading</label>
              <input
                type="text"
                value={payload.hero?.title || ""}
                onChange={(e) =>
                  setPayload({ ...payload, hero: { ...(payload.hero || {}), title: e.target.value } })
                }
                className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Highlighted Phrase</label>
              <input
                type="text"
                value={payload.hero?.titleHighlight || ""}
                onChange={(e) =>
                  setPayload({
                    ...payload,
                    hero: { ...(payload.hero || {}), titleHighlight: e.target.value },
                  })
                }
                className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold">Description</label>
            <textarea
              rows={3}
              value={payload.hero?.description || ""}
              onChange={(e) =>
                setPayload({
                  ...payload,
                  hero: { ...(payload.hero || {}), description: e.target.value },
                })
              }
              className="w-full rounded-lg border border-[#E6E2DA] p-3 text-sm"
            />
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-[#E6E2DA] bg-white p-5">
          <h2 className="text-sm font-bold text-[#192B3A]">Comparison &amp; Closing CTA</h2>

          <div>
            <label className="mb-1 block text-xs font-semibold">Comparison Heading</label>
            <input
              type="text"
              value={payload.comparison?.title || ""}
              onChange={(e) =>
                setPayload({
                  ...payload,
                  comparison: { ...(payload.comparison || {}), title: e.target.value },
                })
              }
              className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold">Comparison Subtitle</label>
            <textarea
              rows={2}
              value={payload.comparison?.subtitle || ""}
              onChange={(e) =>
                setPayload({
                  ...payload,
                  comparison: { ...(payload.comparison || {}), subtitle: e.target.value },
                })
              }
              className="w-full rounded-lg border border-[#E6E2DA] p-3 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold">CTA Title</label>
              <input
                type="text"
                value={payload.cta?.title || ""}
                onChange={(e) =>
                  setPayload({ ...payload, cta: { ...(payload.cta || {}), title: e.target.value } })
                }
                className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">CTA Button Label</label>
              <input
                type="text"
                value={payload.cta?.ctaLabel || ""}
                onChange={(e) =>
                  setPayload({
                    ...payload,
                    cta: { ...(payload.cta || {}), ctaLabel: e.target.value },
                  })
                }
                className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
