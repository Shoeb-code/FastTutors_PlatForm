import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import HomePage from "../modules/home/pages/HomePage";
import RegisterPage from "../modules/auth/pages/RegisterPage";
import LoginPage from "../modules/auth/pages/LoginPage";
import TutorDashboard from "../modules/tutors/pages/TutorDashboard";
import EditTutorProfile from "../modules/tutors/pages/EditTutorProfile";

const router = createBrowserRouter([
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
    path: "/register",
    element: <MainLayout />,
    children: [
         {
          index: true,
          element: <RegisterPage/>,
        },
      ],
  },

  {
    path:"/login",
    element: <MainLayout/>,
    children:[{index:true, element: <LoginPage />}]
  },

  {
    path: "/tutor/dashboard",
    element: <MainLayout />,
    children: [
        {
          index: true,
          element: <TutorDashboard />,
        },
      ],
  },

  {
    path: "/tutor/edit-profile",
    element: <MainLayout />,
    children: [
        {
          index: true,
          element: <EditTutorProfile />,
        },
      ],
  },


]);

export default router;