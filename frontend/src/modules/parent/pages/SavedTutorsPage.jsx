import { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  Trash2,
  ArrowRight,
  BookOpen,
  Star,
  UserCheck,
  Search,
  Crown,
} from "lucide-react";
import toast from "react-hot-toast";

import {
  getLocalSavedTutors,
  removeTutorFromCart,
  syncCartWithBackend,
} from "../../../shared/utils/cartManager.js";
import { getActiveSubscriptionApi } from "../services/subscriptionApi.js";
import { useAuth } from "../../../context/AuthContext.jsx";
import ParentLoginModal from "../../../shared/components/ParentLoginModal.jsx";

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FT";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function CartBag3DIllustration() {
  return (
    <svg
      viewBox="0 0 112 112"
      fill="none"
      aria-hidden="true"
      className="h-24 w-24"
    >
      <defs>
        <linearGradient
          id="cart-bag-front"
          x1="22"
          y1="34"
          x2="90"
          y2="96"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#2A4459" />
          <stop offset="1" stopColor="#192B3A" />
        </linearGradient>
        <linearGradient
          id="cart-bag-side"
          x1="74"
          y1="36"
          x2="92"
          y2="92"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#1E3345" />
          <stop offset="1" stopColor="#12202C" />
        </linearGradient>
        <linearGradient
          id="cart-book-accent"
          x1="34"
          y1="16"
          x2="72"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#DF8C6E" />
          <stop offset="1" stopColor="#B9684D" />
        </linearGradient>
        <filter
          id="cart-shadow"
          x="14"
          y="28"
          width="84"
          height="74"
          filterUnits="userSpaceOnUse"
        >
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="5"
            floodColor="#192B3A"
            floodOpacity="0.18"
          />
        </filter>
      </defs>

      <ellipse
        cx="56"
        cy="99"
        rx="30"
        ry="5"
        fill="#192B3A"
        fillOpacity="0.1"
      />

      {/* Peeking Education Book Accent inside Bag */}
      <path
        d="M35 22L61 17L67 45L41 50L35 22Z"
        fill="url(#cart-book-accent)"
      />
      <path d="M40 25L57 21.8" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />

      {/* Sage Spark Tile */}
      <rect x="58" y="21" width="19" height="24" rx="4" fill="#DDE5DC" />
      <path d="M63 29H72M63 34H69" stroke="#192B3A" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />

      {/* 3D Dimensional Shopping Tote */}
      <g filter="url(#cart-shadow)">
        <path
          d="M22 40C22 36.7 24.7 34 28 34H78L88 42V86C88 89.3 85.3 92 82 92H28C24.7 92 22 89.3 22 86V40Z"
          fill="url(#cart-bag-front)"
        />
        <path
          d="M78 34L88 42V86C88 89.3 85.3 92 82 92H78V34Z"
          fill="url(#cart-bag-side)"
        />
        {/* Crisp top fold rim */}
        <path d="M22 40H78" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1.5" />
      </g>

      {/* Handle Arch */}
      <path
        d="M39 39V30C39 21.7 45.7 15 54 15C62.3 15 69 21.7 69 30V39"
        stroke="#B9684D"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Minimal Tag Detail */}
      <circle cx="50" cy="63" r="10" fill="#F7F5F0" fillOpacity="0.12" />
      <path
        d="M46 63L49 66L55 60"
        stroke="#DDE5DC"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CartSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,66fr)_minmax(0,34fr)]">
      <div className="divide-y divide-[#E6E2DA] rounded-2xl border border-[#E6E2DA] bg-white">
        {[1, 2, 3].map((i) => (
          <div key={i} aria-hidden="true" className="flex items-center gap-4 p-5 sm:p-6">
            <div className="h-16 w-16 shrink-0 rounded-2xl bg-[#EAE6DD]" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-44 rounded bg-[#EAE6DD]" />
              <div className="h-3.5 w-32 rounded bg-[#F2EFE9]" />
              <div className="h-3 w-24 rounded bg-[#F2EFE9]" />
            </div>
            <div className="h-9 w-24 rounded-xl bg-[#EAE6DD]" />
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="h-64 rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-6"
      />
    </div>
  );
}

export default function SavedTutorsPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const isParent = Boolean(isAuthenticated && user?.role === "parent");
  const parentId = user?._id || user?.id;

  const [tutors, setTutors] = useState(() =>
    isParent ? getLocalSavedTutors(parentId) : []
  );
  const [activeSub, setActiveSub] = useState(null);
  const [loading, setLoading] = useState(() => isParent);
  const [removingId, setRemovingId] = useState(null);
  const [clearingAll, setClearingAll] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const loadParentCart = useCallback(async () => {
    if (!isParent) return;
    try {
      const [synced, subRes] = await Promise.all([
        syncCartWithBackend(parentId),
        getActiveSubscriptionApi().catch(() => null),
      ]);
      setTutors(synced);
      setActiveSub(
        subRes?.data?.hasSubscription ? subRes.data.subscription : null
      );
    } catch (err) {
      console.warn("Falling back to local saved tutors:", err);
      setTutors(getLocalSavedTutors(parentId));
    } finally {
      setLoading(false);
    }
  }, [isParent, parentId]);

  useEffect(() => {
    let active = true;

    if (isParent) {
      Promise.all([
        syncCartWithBackend(parentId),
        getActiveSubscriptionApi().catch(() => null),
      ])
        .then(([synced, subRes]) => {
          if (!active) return;
          setTutors(synced);
          setActiveSub(
            subRes?.data?.hasSubscription ? subRes.data.subscription : null
          );
          setLoading(false);
        })
        .catch((err) => {
          if (!active) return;
          console.warn("Falling back to local saved tutors:", err);
          setTutors(getLocalSavedTutors(parentId));
          setLoading(false);
        });
    }

    const handleCartSync = () => {
      setTutors(getLocalSavedTutors(parentId));
    };

    window.addEventListener("fasttutors_cart_updated", handleCartSync);
    return () => {
      active = false;
      window.removeEventListener("fasttutors_cart_updated", handleCartSync);
    };
  }, [isParent, parentId]);

  const handleRemove = async (tutorId, tutorName = "Tutor") => {
    try {
      setRemovingId(tutorId);
      await removeTutorFromCart(tutorId, isAuthenticated, parentId);
      setTutors((prev) => prev.filter((t) => (t._id || t.id) !== tutorId));
      toast.success(`${tutorName} removed from your cart`);
    } catch {
      toast.error("Failed to remove tutor");
    } finally {
      setRemovingId(null);
    }
  };

  const handleClearAll = async () => {
    if (
      !window.confirm("Are you sure you want to clear all saved tutors from your cart?")
    ) {
      return;
    }
    try {
      setClearingAll(true);
      for (const tutor of tutors) {
        const id = tutor._id || tutor.id;
        if (id) await removeTutorFromCart(id, isAuthenticated, parentId);
      }
      setTutors([]);
      toast.success("Cart cleared");
    } catch {
      toast.error("Failed to clear cart");
    } finally {
      setClearingAll(false);
    }
  };

  // Build real pricing breakdown across saved tutors without mixing hourly & monthly rates
  const hourlyItems = tutors.filter((t) => Number(t?.pricing?.hourlyRate) > 0);
  const monthlyItems = tutors.filter(
    (t) =>
      !(Number(t?.pricing?.hourlyRate) > 0) &&
      Number(t?.pricing?.monthlyRate) > 0
  );
  const flexibleItemsCount =
    tutors.length - hourlyItems.length - monthlyItems.length;

  const hourlySum = hourlyItems.reduce(
    (acc, t) => acc + Number(t.pricing.hourlyRate),
    0
  );
  const monthlySum = monthlyItems.reduce(
    (acc, t) => acc + Number(t.pricing.monthlyRate),
    0
  );

  const primaryCheckoutHref =
    activeSub && Number(activeSub.contactsRemaining) > 0 && tutors[0]
      ? `/tutors/${tutors[0]._id || tutors[0].id}`
      : "/pricing";

  const primaryCheckoutLabel =
    activeSub && Number(activeSub.contactsRemaining) > 0
      ? "Contact Selected Tutor"
      : "Proceed to Checkout";

  return (
    <div className="min-h-screen bg-white text-[#192B3A]">
      {/* Compact Editorial Cart Header */}
      <header className="border-b border-[#E6E2DA] bg-white">
        <div className="mx-auto max-w-[1300px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-7 bg-[#B9684D]"
                />
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[#65717C] uppercase">
                  Your Selections
                </p>
              </div>

              <div className="mt-3 flex flex-wrap items-baseline gap-3">
                <h1 className="text-3xl font-semibold tracking-[-0.028em] text-[#192B3A] sm:text-4xl">
                  Your Cart
                </h1>
                {isParent && !loading && (
                  <span className="rounded-full border border-[#E6E2DA] bg-[#F7F5F0] px-3 py-0.5 text-xs font-semibold text-[#192B3A] tabular-nums">
                    {tutors.length} {tutors.length === 1 ? "item" : "items"}
                  </span>
                )}
              </div>

              <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#65717C] sm:text-base">
                Review your selected learning services before proceeding to
                checkout.
              </p>
            </div>

            {isParent && tutors.length > 0 && (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled={clearingAll}
                  onClick={handleClearAll}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#E6E2DA] bg-white px-4 text-xs font-semibold text-[#65717C] transition-colors hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-60"
                >
                  <Trash2 size={14} aria-hidden="true" />
                  <span>{clearingAll ? "Clearing..." : "Clear Cart"}</span>
                </button>

                <Link
                  to="/find-tutors"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0] px-4 text-xs font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]/40"
                >
                  <span>Explore More Tutors</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Cart Content */}
      <div className="mx-auto max-w-[1300px] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {!isParent ? (
          /* Guest / Non-Parent Authentication Gate */
          <div className="mx-auto max-w-lg rounded-2xl border border-[#E6E2DA] bg-white p-8 text-center shadow-[0_14px_38px_-22px_rgba(25,43,58,0.12)] sm:p-10">
            <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]">
              <CartBag3DIllustration />
            </div>
            <h2 className="text-xl font-semibold tracking-tight text-[#192B3A] sm:text-2xl">
              Sign in to view your cart
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#65717C]">
              Sign in with your parent account to view shortlisted tutors,
              review fees, and proceed to contact access plans.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => setLoginModalOpen(true)}
                className="group inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-6 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#111F2B]"
              >
                <span>Sign In with OTP</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </button>
              <Link
                to="/pricing"
                className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#E6E2DA] bg-[#F7F5F0] px-6 text-sm font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]/40"
              >
                Explore Plans
              </Link>
            </div>
          </div>
        ) : loading ? (
          <CartSkeleton />
        ) : tutors.length > 0 ? (
          /* Two-Column Desktop Layout (~66% Items / ~34% Summary) */
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,66fr)_minmax(0,34fr)] lg:gap-10">
            {/* LEFT: HORIZONTAL CART ITEM ROWS */}
            <section aria-label="Selected tutors in cart" className="min-w-0">
              <div className="divide-y divide-[#E6E2DA] overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white shadow-[0_12px_32px_-22px_rgba(25,43,58,0.1)]">
                {tutors.map((tutor) => {
                  const tutorId = tutor._id || tutor.id;
                  const name =
                    tutor.userId?.name || tutor.name || "Tutor Profile";
                  const photo =
                    tutor.profilePhoto || tutor.userId?.profilePhoto;
                  const headline = tutor.headline?.trim();
                  const city = [tutor.location?.city, tutor.location?.state]
                    .filter(Boolean)
                    .join(", ");
                  const subjects = Array.isArray(tutor.subjects)
                    ? tutor.subjects.filter(Boolean)
                    : [];
                  const experience = Number(tutor.experience || 0);
                  const hasRealRating =
                    Number(tutor.averageRating || 0) > 0 &&
                    Number(tutor.totalReviews || 0) > 0;
                  const hourlyRate = Number(tutor.pricing?.hourlyRate || 0);
                  const monthlyRate = Number(tutor.pricing?.monthlyRate || 0);
                  const isRemoving = removingId === tutorId;

                  return (
                    <article
                      key={tutorId}
                      className="group flex flex-col gap-4 p-5 transition-colors hover:bg-[#F7F5F0]/45 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:p-6"
                    >
                      {/* Avatar + Tutor Details */}
                      <div className="flex min-w-0 flex-1 items-start gap-4">
                        <Link
                          to={`/tutors/${tutorId}`}
                          className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] sm:h-[72px] sm:w-[72px]"
                        >
                          {photo ? (
                            <img
                              src={photo}
                              alt={`${name} profile`}
                              width={72}
                              height={72}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center bg-[#192B3A] text-base font-semibold text-[#F7F5F0]">
                              {getInitials(name)}
                            </div>
                          )}
                        </Link>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <Link
                              to={`/tutors/${tutorId}`}
                              className="truncate text-base font-semibold text-[#192B3A] transition-colors hover:text-[#B9684D]"
                            >
                              {name}
                            </Link>
                            {tutor.teachingMode && (
                              <span className="rounded-md bg-[#DDE5DC] px-2 py-0.5 text-[10.5px] font-semibold text-[#192B3A]">
                                {tutor.teachingMode}
                              </span>
                            )}
                          </div>

                          {headline && (
                            <p className="mt-0.5 truncate text-xs text-[#65717C] sm:text-[13px]">
                              {headline}
                            </p>
                          )}

                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#65717C]">
                            {subjects.length > 0 && (
                              <span className="inline-flex items-center gap-1 font-medium text-[#192B3A]">
                                <BookOpen
                                  size={12}
                                  className="text-[#B9684D]"
                                  aria-hidden="true"
                                />
                                <span>
                                  {subjects.slice(0, 2).join(", ")}
                                  {subjects.length > 2
                                    ? ` +${subjects.length - 2}`
                                    : ""}
                                </span>
                              </span>
                            )}

                            {city && (
                              <span className="inline-flex items-center gap-1">
                                <MapPin
                                  size={12}
                                  className="text-[#65717C]"
                                  aria-hidden="true"
                                />
                                <span>{city}</span>
                              </span>
                            )}

                            {experience > 0 && (
                              <span className="inline-flex items-center gap-1">
                                <UserCheck size={12} aria-hidden="true" />
                                <span>{experience} yrs exp</span>
                              </span>
                            )}

                            {hasRealRating && (
                              <span className="inline-flex items-center gap-1 font-medium text-[#192B3A]">
                                <Star
                                  size={11}
                                  className="fill-[#B9684D] text-[#B9684D]"
                                  aria-hidden="true"
                                />
                                <span>
                                  {Number(tutor.averageRating).toFixed(1)} (
                                  {tutor.totalReviews})
                                </span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Price & Remove / Profile Actions */}
                      <div className="flex items-center justify-between gap-4 border-t border-[#E6E2DA]/70 pt-3.5 sm:shrink-0 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
                        <div className="text-left sm:text-right">
                          <p className="text-[10px] font-semibold tracking-wider text-[#65717C] uppercase">
                            Tuition Fee
                          </p>
                          <p className="text-base font-semibold text-[#192B3A] tabular-nums sm:text-lg">
                            {hourlyRate > 0 ? (
                              <>
                                ₹{hourlyRate.toLocaleString("en-IN")}
                                <span className="ml-0.5 text-xs font-normal text-[#65717C]">
                                  /hr
                                </span>
                              </>
                            ) : monthlyRate > 0 ? (
                              <>
                                ₹{monthlyRate.toLocaleString("en-IN")}
                                <span className="ml-0.5 text-xs font-normal text-[#65717C]">
                                  /mo
                                </span>
                              </>
                            ) : (
                              "Flexible"
                            )}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => navigate(`/tutors/${tutorId}`)}
                            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-xl border border-[#E6E2DA] bg-white px-3.5 text-xs font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]/40 hover:bg-[#F7F5F0]"
                          >
                            <span>View Profile</span>
                          </button>

                          <button
                            type="button"
                            disabled={isRemoving}
                            aria-label={`Remove ${name} from cart`}
                            onClick={() => handleRemove(tutorId, name)}
                            className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-xl border border-[#E6E2DA] bg-white text-[#65717C] transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
                          >
                            <Trash2 size={15} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* RIGHT: ORDER / SELECTION SUMMARY PANEL */}
            <aside className="lg:sticky lg:top-24">
              <div className="rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-6 shadow-[0_14px_34px_-22px_rgba(25,43,58,0.14)]">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B9684D] uppercase">
                  Summary
                </p>
                <h2 className="mt-1 text-lg font-semibold text-[#192B3A]">
                  Order Summary
                </h2>

                {/* Active Subscription Indicator (when real subscription exists) */}
                {activeSub && (
                  <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#DDE5DC] bg-white p-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DDE5DC] text-[#192B3A]">
                      <Crown size={16} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#192B3A]">
                        {activeSub.planName} Active
                      </p>
                      <p className="text-[11px] text-[#65717C] tabular-nums">
                        {activeSub.contactsRemaining} contact unlocks left
                      </p>
                    </div>
                  </div>
                )}

                <dl className="mt-5 divide-y divide-[#E6E2DA] border-t border-b border-[#E6E2DA] text-sm">
                  <div className="flex items-center justify-between py-3">
                    <dt className="text-[#65717C]">Saved Tutors</dt>
                    <dd className="font-semibold text-[#192B3A] tabular-nums">
                      {tutors.length}
                    </dd>
                  </div>

                  {hourlyItems.length > 0 && (
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-[#65717C]">
                        Hourly Rates ({hourlyItems.length})
                      </dt>
                      <dd className="font-semibold text-[#192B3A] tabular-nums">
                        ₹{hourlySum.toLocaleString("en-IN")}/hr combined
                      </dd>
                    </div>
                  )}

                  {monthlyItems.length > 0 && (
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-[#65717C]">
                        Monthly Rates ({monthlyItems.length})
                      </dt>
                      <dd className="font-semibold text-[#192B3A] tabular-nums">
                        ₹{monthlySum.toLocaleString("en-IN")}/mo combined
                      </dd>
                    </div>
                  )}

                  {flexibleItemsCount > 0 && (
                    <div className="flex items-center justify-between py-3">
                      <dt className="text-[#65717C]">Flexible Fee Tutors</dt>
                      <dd className="font-semibold text-[#192B3A] tabular-nums">
                        {flexibleItemsCount}
                      </dd>
                    </div>
                  )}

                  <div className="flex items-center justify-between py-3.5">
                    <dt className="font-semibold text-[#192B3A]">
                      Contact Unlock Requirement
                    </dt>
                    <dd className="text-right text-xs font-semibold text-[#192B3A]">
                      {activeSub && Number(activeSub.contactsRemaining) > 0
                        ? "Active Plan Ready"
                        : "30-Day Parent Plan"}
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 text-xs leading-relaxed text-[#65717C]">
                  {activeSub && Number(activeSub.contactsRemaining) > 0
                    ? "Open any shortlisted tutor profile to unlock direct phone and WhatsApp contact details."
                    : "Choose a 30-day parent plan on the Pricing page to unlock direct tutor phone and WhatsApp details."}
                </p>

                <div className="mt-6 space-y-2.5">
                  <Link
                    to={primaryCheckoutHref}
                    className="group flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-5 text-sm font-semibold text-[#F7F5F0] shadow-xs transition-colors hover:bg-[#111F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0]"
                  >
                    <span>{primaryCheckoutLabel}</span>
                    <ArrowRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                    />
                  </Link>

                  {activeSub && Number(activeSub.contactsRemaining) > 0 ? (
                    <Link
                      to="/parent/subscription"
                      className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#E6E2DA] bg-white px-4 text-xs font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]/40"
                    >
                      View Subscription Dashboard
                    </Link>
                  ) : (
                    <Link
                      to="/find-tutors"
                      className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#E6E2DA] bg-white px-4 text-xs font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]/40"
                    >
                      Browse More Tutors
                    </Link>
                  )}
                </div>
              </div>
            </aside>
          </div>
        ) : (
          /* Empty Cart State */
          <div className="mx-auto max-w-xl rounded-2xl border border-[#E6E2DA] bg-white p-8 text-center shadow-[0_14px_38px_-22px_rgba(25,43,58,0.1)] sm:p-12">
            <div className="mx-auto mb-6 flex h-32 w-32 items-center justify-center rounded-3xl border border-[#E6E2DA] bg-[#F7F5F0]">
              <CartBag3DIllustration />
            </div>

            <h2 className="text-2xl font-semibold tracking-tight text-[#192B3A] sm:text-[28px]">
              Your cart is waiting for something great.
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#65717C] sm:text-base">
              Explore available learning services and find the right option for
              your journey.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/pricing"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-6 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#111F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2"
              >
                <span>Explore Plans</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </Link>

              <Link
                to="/find-tutors"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0] px-6 text-sm font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]/40"
              >
                <Search size={15} aria-hidden="true" />
                <span>Browse Tutors</span>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Parent Login Modal */}
      <ParentLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={() => loadParentCart()}
      />
    </div>
  );
}
