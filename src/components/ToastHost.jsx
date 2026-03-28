import React, { useEffect, useState } from "react";

let externalOpen = null;

export function openToast(message) {
  if (externalOpen) externalOpen(message);
}

export default function ToastHost() {
  const [toast, setToast] = useState({ open: false, message: "" });

  useEffect(() => {
    externalOpen = (msg) => {
      setToast({ open: true, message: msg });
      window.clearTimeout(window.__toastTimer);
      window.__toastTimer = window.setTimeout(() => setToast({ open: false, message: "" }), 2200);
    };
    return () => (externalOpen = null);
  }, []);

  return (
    <div className={"toast " + (toast.open ? "toastOpen" : "")} role="status" aria-live="polite">
      <div className="toastInner">
        <span className="toastDot" aria-hidden="true" />
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
