import { Suspense, lazy } from "react";

export const BecomeTutorPage = lazy(() =>
  import("../modules/home/pages/BecomeTutor")
);
export const AboutPage = lazy(() => import("../modules/home/pages/AboutPage"));
export const FindTutorsPage = lazy(() =>
  import("../modules/home/pages/FindTutorsPage")
);

export const RegisterPage = lazy(() =>
  import("../modules/auth/pages/RegisterPage")
);
export const LoginPage = lazy(() => import("../modules/auth/pages/LoginPage"));

export const TutorDashboard = lazy(() =>
  import("../modules/tutors/pages/TutorDashboard")
);
export const EditTutorProfile = lazy(() =>
  import("../modules/tutors/pages/EditTutorProfile")
);

export const FastCoinsPage = lazy(() =>
  import("../modules/fastCoins/pages/FastCoinsPage")
);

export const PostTuitionPage = lazy(() =>
  import("../modules/parent/pages/PostTuitionPage")
);
export const MyEnquiry = lazy(() => import("../modules/parent/pages/MyEnquiry"));
export const ParentLoginPage = lazy(() =>
  import("../modules/parent/pages/ParentLoginPage")
);
export const ParentDashboardPage = lazy(() =>
  import("../modules/parent/pages/ParentDashboardPage")
);
export const DashboardHome = lazy(() =>
  import("../modules/parent/pages/DashboardHome")
);
export const MyTuitionPosts = lazy(() =>
  import("../modules/parent/pages/MyTuitionPosts")
);
export const ParentProfile = lazy(() =>
  import("../modules/parent/pages/ParentProfile")
);
export const Settings = lazy(() => import("../modules/parent/pages/Settings"));
export const ParentQuickTuitionPage = lazy(() =>
  import("../modules/parent/pages/ParentQuickTuitionPage")
);
export const ParentSubscriptionPage = lazy(() =>
  import("../modules/parent/pages/ParentSubscriptionPage")
);
export const ParentSubscriptionDashboard = lazy(() =>
  import("../modules/parent/pages/ParentSubscriptionDashboard")
);
export const RecentTuitionsPage = lazy(() =>
  import("../modules/home/pages/RecentTuitionsPage")
);
export const SubjectTuitionsPage = lazy(() =>
  import("../modules/home/pages/SubjectTuitionsPage")
);
export const AppliedTuitions = lazy(() =>
  import("../modules/tutors/pages/AppliedTuitions")
);
export const AppliedTuitionDetailsPage = lazy(() =>
  import("../modules/tutors/pages/AppliedTuitionDetailsPage")
);
export const FindTutors = lazy(() => import("../modules/parent/pages/FindTutors"));
export const TutorProfilePage = lazy(() =>
  import("../modules/home/pages/TutorProfilePage")
);
export const TuitionDetailsPage = lazy(() =>
  import("../modules/home/pages/TuitionDetailsPage")
);
export const ViewPost = lazy(() =>
  import("../modules/parent/components/posts/ViewPost")
);
export const EditPost = lazy(() =>
  import("../modules/parent/components/posts/EditPost")
);

export const CityTutorsPage = lazy(() =>
  import("../modules/home/pages/CityTutorsPage")
);
export const SavedTutorsPage = lazy(() =>
  import("../modules/parent/pages/SavedTutorsPage")
);
export const UnsubscribeAlertsPage = lazy(() =>
  import("../modules/home/pages/UnsubscribeAlertsPage")
);
export const PrivacyPolicyPage = lazy(() =>
  import("../modules/home/pages/PrivacyPolicyPage")
);
export const CmsCustomPage = lazy(() =>
  import("../modules/home/pages/CmsCustomPage")
);

/* ADMIN CMS PAGES (Code-split & protected) */
export const AdminLayout = lazy(() =>
  import("../modules/admin/layouts/AdminLayout")
);
export const CmsOverviewPage = lazy(() =>
  import("../modules/admin/pages/CmsOverviewPage")
);
export const CmsPagesPage = lazy(() =>
  import("../modules/admin/pages/CmsPagesPage")
);
export const CmsPageBuilderPage = lazy(() =>
  import("../modules/admin/pages/CmsPageBuilderPage")
);
export const CmsMediaLibraryPage = lazy(() =>
  import("../modules/admin/pages/CmsMediaLibraryPage")
);
export const CmsNavigationPage = lazy(() =>
  import("../modules/admin/pages/CmsNavigationPage")
);
export const CmsFooterPage = lazy(() =>
  import("../modules/admin/pages/CmsFooterPage")
);
export const CmsFaqManagerPage = lazy(() =>
  import("../modules/admin/pages/CmsFaqManagerPage")
);
export const CmsPricingManagerPage = lazy(() =>
  import("../modules/admin/pages/CmsPricingManagerPage")
);
export const CmsSeoManagerPage = lazy(() =>
  import("../modules/admin/pages/CmsSeoManagerPage")
);
export const CmsGlobalSettingsPage = lazy(() =>
  import("../modules/admin/pages/CmsGlobalSettingsPage")
);

export function RouteSuspense({ children }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" aria-busy="true" />}>
      {children}
    </Suspense>
  );
}
