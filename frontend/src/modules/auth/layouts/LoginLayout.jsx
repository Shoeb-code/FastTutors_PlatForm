// src/modules/auth/layouts/LoginLayout.jsx

import { Link } from "react-router-dom";
import fastTutorsLogo from "../../../assets/logo.svg";

export default function LoginLayout({ children }) {
  return (
    <div className="ft-login-page">
      <div className="ft-login-container">
        <div className="mb-6 flex justify-center">
          <Link
            to="/"
            aria-label="FastTutors home"
            className="inline-block rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A]"
          >
            <img
              src={fastTutorsLogo}
              alt="FastTutors"
              width={498}
              height={342}
              loading="eager"
              decoding="async"
              className="h-[44px] w-auto object-contain"
            />
          </Link>
        </div>

        {children}
      </div>
    </div>
  );
}
