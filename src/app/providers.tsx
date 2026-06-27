"use client";

import { Provider } from "react-redux";
import { store } from "@/store/store";
import { Toaster } from "react-hot-toast";

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: "12px",
            background: "#111827",
            color: "#f8fafc",
          },
          success: {
            duration: 3000,
            style: {
              background: "#14532d",
              color: "#d1fae5",
            },
          },
          error: {
            duration: 4000,
            style: {
              background: "#991b1b",
              color: "#fee2e2",
            },
          },
        }}
      />
    </Provider>
  );
}