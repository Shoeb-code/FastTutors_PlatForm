import { Toaster } from "react-hot-toast";

const AppToaster = () => {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}

      toastOptions={{
        duration: 3000,

        style: {
          background: "#0f172a",
          color: "#ffffff",

          borderRadius: "18px",

          padding: "14px 18px",

          fontWeight: "500",

          fontSize: "14px",

          boxShadow:
            "0 10px 30px rgba(0,0,0,0.15)",
        },

        success: {
          style: {
            background: "#000000",
          },

          iconTheme: {
            primary: "#22c55e",
            secondary: "#ffffff",
          },
        },

        error: {
          style: {
            background: "#dc2626",
          },

          iconTheme: {
            primary: "#ffffff",
            secondary: "#dc2626",
          },
        },
      }}
    />
  );
};

export default AppToaster;