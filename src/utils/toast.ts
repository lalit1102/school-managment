"use client";

import { toast } from "react-hot-toast";

export function toastSuccess(message: string) {
  toast.success(message, {
    style: {
      borderRadius: "12px",
      background: "#1f2937",
      color: "#ecfccb",
    },
  });
}

export function toastError(message: string) {
  toast.error(message, {
    style: {
      borderRadius: "12px",
      background: "#1f2937",
      color: "#fee2e2",
    },
  });
}

export function toastLoading(message: string) {
  toast.loading(message, {
    style: {
      borderRadius: "12px",
      background: "#1f2937",
      color: "#fef9c3",
    },
  });
}
