import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

/* HOME (Eager for immediate first-paint rendering) */
import HomePage from "../modules/home/pages/HomePage";

/* SECONDARY ROUTES (Code-split to keep initial homepage bundle lean) */
import {
  AboutPage,
  AdminLayout,
  AppliedTuitionDetailsPage,
  AppliedTuitions,
  BecomeTutorPage,
  CityTutorsPage,
  CmsCustomPage,
  CmsFaqManagerPage,
  CmsFooterPage,
  CmsGlobalSettingsPage,
  CmsMediaLibraryPage,
  CmsNavigationPage,
  CmsOverviewPage,
  CmsPageBuilderPage,
  CmsPagesPage,
  CmsPricingManagerPage,
  CmsSeoManagerPage,
  DashboardHome,
  EditPost,
  EditTutorProfile,
  FastCoinsPage,
  FindTutors,
  FindTutorsPage,
  LoginPage,
  MyEnquiry,
  MyTuitionPosts,
  ParentDashboardPage,
  ParentLoginPage,
  ParentProfile,
  ParentQuickTuitionPage,
  ParentSubscriptionDashboard,
  ParentSubscriptionPage,
  PostTuitionPage,
  PrivacyPolicyPage,
  RecentTuitionsPage,
  RegisterPage,
  RouteSuspense,
  SavedTutorsPage,
  Settings,
  SubjectTuitionsPage,
  TuitionDetailsPage,
  TutorDashboard,
  TutorProfilePage,
  UnsubscribeAlertsPage,
  ViewPost,
} from "./lazyPages";

const router = createBrowserRouter([
    /* ================= HOME ================= */
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
      ],
    },
    {
      path: "/recent-tuitions",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <RecentTuitionsPage />,
        },
      ],
    },
    {
      path: "/become-tutor",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <BecomeTutorPage />,
        },
      ],
    },
    {
      path: "/about",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <AboutPage />,
        },
      ],
    },
    {
      path: "/privacy-policy",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <PrivacyPolicyPage />,
        },
      ],
    },
    {
      path: "/pricing",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <ParentSubscriptionPage />,
        },
      ],
    },
    {
      path: "/parent-plans",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <ParentSubscriptionPage />,
        },
      ],
    },
    {
      path: "/find-tutors",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <FindTutorsPage />,
        },
      ],
    },
    {
      path: "/tutors/city",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <CityTutorsPage />,
        },
        {
          path: ":cityParam",
          element: <CityTutorsPage />,
        },
      ],
    },
    {
      path: "/tutors-by-city",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <CityTutorsPage />,
        },
      ],
    },
    {
      path: "/cities",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <CityTutorsPage />,
        },
      ],
    },

    {
      path: "/subject/:subject",
      element:<MainLayout />, 
      children:[
        {
          index:true,
          element:<SubjectTuitionsPage />,
        }
      ]
      
    },

        {
      path: "/tuition/:id",
      element:<MainLayout />, 
      children:[
        {
          index:true,
          element: <TuitionDetailsPage /> ,
        }
      ]
      
    },

    {
      path: "/unsubscribe-alerts",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <UnsubscribeAlertsPage />,
        },
      ],
    },

    /* ================= AUTH (GUEST ONLY) ================= */
    {
      element: <PublicRoute />,
      children: [
        {
          path: "/tutor-register",
          element: <MainLayout />,
          children: [
            {
              index: true,
              element: <RegisterPage />,
            },
          ],
        },
        {
          path: "/login",
          element: <MainLayout />,
          children: [
            {
              index: true,
              element: <LoginPage />,
            },
          ],
        },
        {
          path: "/forgot-password",
          element: <MainLayout />,
          children: [
            {
              index: true,
              element: <LoginPage initialStep="forgot-password" />,
            },
          ],
        },
        {
          path: "/parent-login",
          element: <MainLayout />,
          children: [
            {
              index: true,
              element: <ParentLoginPage />,
            },
          ],
        },
      ],
    },

    /* ================= TUTOR PROFILE ================= */

    {
      path: "/tutors/:id",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <TutorProfilePage />,
        },
      ],
    },
    {
      path: "/tutor/:id",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <TutorProfilePage />,
        },
      ],
    },

    /* ================= TUITION & SHORTLIST (PUBLIC) ================= */
    {
      path: "/post-tuition",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <PostTuitionPage />,
        },
      ],
    },
    {
      path: "/cart",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <SavedTutorsPage />,
        },
      ],
    },
    {
      path: "/shortlist",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <SavedTutorsPage />,
        },
      ],
    },

    /* ================= PARENT PROTECTED (NAVBAR LAYOUT - NO SIDEBAR) ================= */
    {
      element: (
        <ProtectedRoute
          allowedRoles={["parent"]}
        />
      ),
      children: [
        {
          path: "/parent",
          element: (
            <RouteSuspense>
              <ParentDashboardPage />
            </RouteSuspense>
          ),
          children: [
            {
              index: true,
              element: <DashboardHome />,
            },
            {
              path: "dashboard",
              element: <DashboardHome />,
            },
            {
              path: "dashboard/posts/:postId",
              element: <ViewPost />,
            },
            {
              path: "dashboard/posts/:postId/edit",
              element: <EditPost />,
            },
            {
              path: "posts",
              element: <MyTuitionPosts />,
            },
            {
              path: "posts/:postId",
              element: <ViewPost />,
            },
            {
              path: "posts/:postId/edit",
              element: <EditPost />,
            },
            {
              path: "mytuition",
              element: <MyEnquiry />,
            },
            {
              path: "saved-tutors",
              element: <SavedTutorsPage />,
            },
            {
              path: "cart",
              element: <SavedTutorsPage />,
            },
            {
              path: "subscription",
              element: <ParentSubscriptionDashboard />,
            },
            {
              path: "subscription/plans",
              element: <ParentSubscriptionPage />,
            },
            {
              path: "post-tuition",
              element: <ParentQuickTuitionPage />,
            },
            {
              path: "profile",
              element: <ParentProfile />,
            },
            {
              path: "settings",
              element: <Settings />,
            },
            {
              path: "messages",
              element: <FindTutors />,
            },
          ],
        },
      ],
    },

    /* ================= TUTOR PROTECTED ================= */

    {
      element: (
        <ProtectedRoute
          allowedRoles={["tutor",]}
        />
      ),
      children: [
        {
          path:"/tutor/dashboard",
          element:<MainLayout />,
          children: [
            { index: true,
              element: <TutorDashboard />,
            },
          ],
        },

        {
          path: "/tutor/edit-profile",
          element: <MainLayout />,
          children: [
            { index: true,
              element: <EditTutorProfile />,
            },
          ],
        },

        {
          path: "/tutors/applied-tuitions",
          element: <MainLayout />,
          children: [
            {
              index: true,
              element: <AppliedTuitions />,
            },
            {
              path: ":id",
              element: <AppliedTuitionDetailsPage />,
            },
          ],
        },

        {
          path: "/tutors/fastcoins",
          element: <MainLayout />,
          children: [
            {
              index: true,
              element:<FastCoinsPage />,
            },
          ],
        },
      ],
    },

    /* ================= CMS CUSTOM STATIC PAGES ================= */
    {
      path: "/pages/:slug",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <CmsCustomPage />,
        },
      ],
    },

    /* ================= ADMIN CMS PROTECTED ================= */
    {
      element: <ProtectedRoute allowedRoles={["admin"]} />,
      children: [
        {
          path: "/admin/cms",
          element: (
            <RouteSuspense>
              <AdminLayout />
            </RouteSuspense>
          ),
          children: [
            { index: true, element: <CmsOverviewPage /> },
            { path: "pages", element: <CmsPagesPage /> },
            { path: "builder", element: <CmsPageBuilderPage /> },
            { path: "builder/:id", element: <CmsPageBuilderPage /> },
            { path: "media", element: <CmsMediaLibraryPage /> },
            { path: "navigation", element: <CmsNavigationPage /> },
            { path: "footer", element: <CmsFooterPage /> },
            { path: "faqs", element: <CmsFaqManagerPage /> },
            { path: "pricing", element: <CmsPricingManagerPage /> },
            { path: "seo", element: <CmsSeoManagerPage /> },
            { path: "settings", element: <CmsGlobalSettingsPage /> },
          ],
        },
      ],
    },
  ]);

export default router;