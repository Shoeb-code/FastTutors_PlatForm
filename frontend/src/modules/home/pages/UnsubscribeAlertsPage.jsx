import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { CheckCircle2, AlertCircle, Loader2, BellOff, ArrowRight } from "lucide-react";
import api from "../../../services/api.js";

export default function UnsubscribeAlertsPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!token) {
      setLoading(false);
      setErrorMessage("No unsubscribe token provided. Please use the link provided in your notification email.");
      return;
    }

    const unsubscribe = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/tuition/alerts/unsubscribe?token=${encodeURIComponent(token)}`);
        if (res.data?.success) {
          setSuccess(true);
        } else {
          setErrorMessage(res.data?.message || "Failed to unsubscribe. Please try again.");
        }
      } catch (err) {
        setErrorMessage(
          err.response?.data?.message || "Invalid or expired unsubscribe link. You might have already unsubscribed."
        );
      } finally {
        setLoading(false);
      }
    };

    unsubscribe();
  }, [token]);

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-slate-50/50">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl shadow-slate-900/5 text-center">
        {loading ? (
          <div className="py-12 space-y-4">
            <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto" />
            <h2 className="text-xl font-bold text-slate-900">Updating your email preferences...</h2>
            <p className="text-sm text-slate-500">Please wait a moment while we process your request.</p>
          </div>
        ) : success ? (
          <div className="py-6 space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Unsubscribed Successfully</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                You will no longer receive automated email alerts for new tuition requirements in your area.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-500 text-left">
              💡 <strong>Changed your mind?</strong> You can re-enable email alerts anytime in your{" "}
              <Link to="/tutors/profile" className="text-blue-600 font-semibold hover:underline">
                Tutor Profile Settings
              </Link>.
            </div>
            <div className="pt-2">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 transition-all shadow-sm"
              >
                Return to Home <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="py-6 space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center mx-auto">
              <AlertCircle className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Unable to Unsubscribe</h2>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {errorMessage}
              </p>
            </div>
            <div className="pt-2">
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-all shadow-sm"
              >
                Sign In to Account <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
