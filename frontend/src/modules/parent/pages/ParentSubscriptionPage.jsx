import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../../context/AuthContext.jsx";
import { usePageContent } from "../../../hooks/usePageContent.js";
import ParentLoginModal from "../../../shared/components/ParentLoginModal.jsx";
import {
  getSubscriptionPlansApi,
  getActiveSubscriptionApi,
  subscribePlanDemoApi,
} from "../services/subscriptionApi.js";
import PricingHero from "../components/pricing/PricingHero.jsx";
import PricingPlansGrid from "../components/pricing/PricingPlansGrid.jsx";
import PlanComparisonTable from "../components/pricing/PlanComparisonTable.jsx";
import PricingValueSection from "../components/pricing/PricingValueSection.jsx";
import PricingFAQ from "../components/pricing/PricingFAQ.jsx";
import PricingCTA from "../components/pricing/PricingCTA.jsx";

export default function ParentSubscriptionPage() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { content: cms } = usePageContent("pricing");

  const [plans, setPlans] = useState([]);
  const [activeSub, setActiveSub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [subscribingId, setSubscribingId] = useState(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let active = true;

    Promise.all([
      getSubscriptionPlansApi(),
      isAuthenticated && user?.role === "parent"
        ? getActiveSubscriptionApi().catch(() => null)
        : Promise.resolve(null),
    ])
      .then(([plansRes, subRes]) => {
        if (!active) return;
        setPlans(plansRes?.data || []);
        setError(null);
        if (subRes?.data?.hasSubscription) {
          setActiveSub(subRes.data.subscription);
        } else {
          setActiveSub(null);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err?.message || "Failed to load subscription plans");
        toast.error("Failed to load subscription plans. Please try again.");
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isAuthenticated, user, reloadTick]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setReloadTick((prev) => prev + 1);
  };

  const handleSubscribe = async (plan) => {
    if (!isAuthenticated) {
      setLoginModalOpen(true);
      return;
    }

    if (user?.role !== "parent") {
      toast.error("Subscriptions are only available for parent accounts.");
      return;
    }

    try {
      setSubscribingId(plan.id || plan._id);
      const res = await subscribePlanDemoApi(plan.id || plan._id);

      toast.success(
        res?.message || `Successfully subscribed to ${plan.name}!`
      );
      setActiveSub(res?.data?.subscription || res?.subscription || null);

      setTimeout(() => {
        navigate("/parent/subscription");
      }, 1000);
    } catch (err) {
      const msg =
        err.response?.data?.message || err.message || "Failed to activate plan";
      toast.error(msg);
    } finally {
      setSubscribingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-x-hidden">
      <PricingHero content={cms?.hero} />

      <PricingPlansGrid
        plans={plans}
        activeSub={activeSub}
        loading={loading}
        error={error}
        subscribingId={subscribingId}
        onSubscribe={handleSubscribe}
        onRetry={handleRetry}
      />

      <PlanComparisonTable content={cms?.comparison} plans={plans} />

      <PricingValueSection content={cms?.value} />

      <PricingFAQ content={cms?.faqs} />

      <PricingCTA content={cms?.cta} />

      <ParentLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={() => {
          setLoginModalOpen(false);
          handleRetry();
        }}
        tutorName="Subscription Plans"
      />
    </div>
  );
}
