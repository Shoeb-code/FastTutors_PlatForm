import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import HomePage from "../modules/home/pages/HomePage";
import RegisterPage from "../modules/auth/pages/RegisterPage";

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
]);

export default router;