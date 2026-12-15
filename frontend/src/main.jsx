import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import "./index.css";

/* LOAD INTERCEPTORS */
import "./services/interceptors";

import router from "./routes/AppRoutes.jsx";

import { AuthProvider } from "./context/AuthContext.jsx";
import { CmsBootstrapProvider } from "./context/CmsBootstrapContext.jsx";
import AppToaster from "./shared/ui/AppToaster.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <CmsBootstrapProvider>
        <AppToaster />
        <RouterProvider router={router} />
      </CmsBootstrapProvider>
    </AuthProvider>
  </StrictMode>
);
