import { createBrowserRouter,} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

/* HOME */
import HomePage from "../modules/home/pages/HomePage";
import BecomeTutorPage from "../modules/home/pages/BecomeTutor";
import AboutPage from "../modules/home/pages/AboutPage";
import FindTutorsPage from "../modules/home/pages/FindTutorsPage";

/* AUTH */
import RegisterPage from "../modules/auth/pages/RegisterPage";
import LoginPage from "../modules/auth/pages/LoginPage";

/* TUTORS */
import TutorDashboard from "../modules/tutors/pages/TutorDashboard";
import EditTutorProfile from "../modules/tutors/pages/EditTutorProfile";


/* FAST COINS */
import FastCoinsPage from "../modules/fastCoins/pages/FastCoinsPage";

/* PARENT */
import PostTuitionPage from "../modules/parent/pages/PostTuitionPage";
import MyEnquiry from "../modules/parent/pages/MyEnquiry";
import ParentLoginPage from "../modules/parent/pages/ParentLoginPage";

import ParentDashboardPage from "../modules/parent/pages/ParentDashboardPage";
import DashboardHome from "../modules/parent/pages/DashboardHome";
import MyTuitionPosts from "../modules/parent/pages/MyTuitionPosts";
import ParentProfile from "../modules/parent/pages/ParentProfile";
import Settings from "../modules/parent/pages/Settings";
import ParentQuickTuitionPage from "../modules/parent/pages/ParentQuickTuitionPage";
import ParentSubscriptionPage from "../modules/parent/pages/ParentSubscriptionPage";
import ParentSubscriptionDashboard from "../modules/parent/pages/ParentSubscriptionDashboard";
import RecentTuitionsPage from "../modules/home/pages/RecentTuitionsPage";
import SubjectTuitionsPage from "../modules/home/pages/SubjectTuitionsPage";
import AppliedTuitions from "../modules/tutors/pages/AppliedTuitions";
import AppliedTuitionDetailsPage from "../modules/tutors/pages/AppliedTuitionDetailsPage";
import FindTutors from "../modules/parent/pages/FindTutors";
import TutorProfilePage from "../modules/home/pages/TutorProfilePage";
import TuitionDetailsPage from "../modules/home/pages/TuitionDetailsPage";
import ViewPost from "../modules/parent/components/posts/ViewPost";
import EditPost from "../modules/parent/components/posts/EditPost";

import CityTutorsPage from "../modules/home/pages/CityTutorsPage";
import SavedTutorsPage from "../modules/parent/pages/SavedTutorsPage";
import UnsubscribeAlertsPage from "../modules/home/pages/UnsubscribeAlertsPage";
import PrivacyPolicyPage from "../modules/home/pages/PrivacyPolicyPage";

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
          element: <ParentDashboardPage />,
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
  ]);

export default router;