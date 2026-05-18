import { createBrowserRouter,} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import HomePage from "../modules/home/pages/HomePage";
import RegisterPage from "../modules/auth/pages/RegisterPage";
import LoginPage from "../modules/auth/pages/LoginPage";
import TutorDashboard from "../modules/tutors/pages/TutorDashboard";
import EditTutorProfile from "../modules/tutors/pages/EditTutorProfile";
import FastCoinsPage from "../modules/fastCoins/pages/FastCoinsPage";
import ProtectedRoute from "./ProtectedRoute";
import BecomeTutorPage from "../modules/home/pages/BecomeTutor";
import AboutPage from "../modules/home/pages/AboutPage";

const router = createBrowserRouter([
    { path: "/",
      element: <MainLayout />,
      children: [{ index: true, element:<HomePage />,}, ],
    },
    { path:"/tutor-register",
      element: <MainLayout />,
      children: [ {index:true, element: <RegisterPage />,},],
    },

    { path:"/login",
      element:<MainLayout />,
      children: [{ index:true,element:<LoginPage />,}, ],
    },

    { path:"/become-tutor",
      element:<MainLayout />,
      children: [{ index:true,element:<BecomeTutorPage />,}, ],
    },
    { path:"/about",
      element:<MainLayout />,
      children: [{ index:true,element:<AboutPage />,}, ],
    },

    /* PROTECTED TUTOR ROUTES */
    {element: (<ProtectedRoute allowedRoles={["tutor", ]} /> ),
      children: [
         { path: "/tutor/dashboard",
           element: <MainLayout />,
           children: [{ index: true, element: <TutorDashboard />,}, ],
           },
        { path: "/tutor/edit-profile",
          element:<MainLayout />,
          children: [{ index: true, element:<EditTutorProfile />, },],
        },

        { path: "/tutors/fastcoins",
          element: <MainLayout />,
          children: [{ index: true, element:  <FastCoinsPage />, }, ],
        },
      ],
    },
  ]);
export default router;