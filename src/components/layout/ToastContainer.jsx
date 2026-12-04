import React, { useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { AlertTriangle, CheckCircle, Info, X, Zap } from "lucide-react";

export const ToastContainer = () => {
  const { toasts, removeToast } = useApp();

  // Auto-remove toasts after 4.5 seconds
  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = setTimeout(() => {
      removeToast(toasts[toasts.length - 1].id);
    }, 4500);
    return () => clearTimeout(timer);
  }, [toasts, removeToast]);

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.slice(0, 4).map((t) => {
        const isSuccess = t.type === "success";
        const isWarning = t.type === "warning";
        const isAlert = t.type === "alert";

        return (
          <div
            key={t.id}
            className="toast-item"
            style={{
              borderColor: isSuccess 
                ? "var(--border-emerald)" 
                : isWarning 
                ? "var(--border-amber)" 
                : isAlert 
                ? "var(--border-rose)" 
                : "var(--border-cyan)"
            }}
          >
            <div style={{ flexShrink: 0, marginTop: "2px" }}>
              {isSuccess && <CheckCircle size={18} color="var(--accent-emerald)" />}
              {isWarning && <AlertTriangle size={18} color="var(--accent-amber)" />}
              {isAlert && <AlertTriangle size={18} color="var(--accent-rose)" />}
              {!isSuccess && !isWarning && !isAlert && <Info size={18} color="var(--accent-cyan)" />}
            </div>

            <div style={{ flexGrow: 1 }}>
              <div style={{
                fontSize: "0.825rem",
                fontWeight: 700,
                color: isSuccess ? "#34D399" : isWarning ? "#FBBF24" : isAlert ? "#F87171" : "#38BDF8",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}>
                <span>{t.title}</span>
                <span style={{ fontSize: "0.68rem", fontWeight: 400, color: "var(--text-muted)" }}>{t.time}</span>
              </div>
              <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "2px", lineHeight: "1.35" }}>
                {t.message}
              </p>
            </div>

            <button
              onClick={() => removeToast(t.id)}
              style={{
                background: "transparent",
                border: "none",
                color: "var(--text-muted)",
                cursor: "pointer",
                padding: "2px",
                display: "flex",
                alignItems: "center"
              }}
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
