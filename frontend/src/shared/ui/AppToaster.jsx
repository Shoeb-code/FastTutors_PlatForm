import { Toaster } from "react-hot-toast";

const AppToaster = () => {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={6}
      toastOptions={{
        duration: 3500,
        style: {
          background: "#0F172A", // Slate 900
          color: "#FFFFFF",
          borderRadius: "12px", // Compact modern geometry
          padding: "10px 14px",
          fontWeight: "600", // Sharp, scannable visibility
          fontSize: "13px",
          letterSpacing: "-0.01em",
          boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.12), 0 8px 16px -6px rgba(15, 23, 42, 0.12)",
          border: "1px border-slate-800",
        },
        success: {
          style: {
            background: "#0F172A", // Cohesive uniform background container
            border: "1px solid rgba(34, 197, 94, 0.2)", // Subtle emerald border accents
          },
          iconTheme: {
            primary: "#22C55E", // Emerald 500
            secondary: "#0F172A",
          },
        },
        error: {
          style: {
            background: "#451A03", // Deep volcanic amber-crimson dark theme
            border: "1px solid rgba(239, 68, 68, 0.2)", // Subtle rose border accents
            color: "#FEE2E2",
          },
          iconTheme: {
            primary: "#EF4444", // Rose/Red 500
            secondary: "#451A03",
          },
        },
      }}
    />
  );
};

export default AppToaster;