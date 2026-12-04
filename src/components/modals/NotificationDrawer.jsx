import React from "react";
import { useApp } from "../../context/AppContext";
import { X, Bell, CheckCircle, AlertTriangle, Info } from "lucide-react";

export const NotificationDrawer = () => {
  const { activeModal, setActiveModal, toasts } = useApp();

  if (activeModal !== "notificationDrawer") return null;

  return (
    <div className="modal-overlay" onClick={() => setActiveModal(null)}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ padding: "24px", maxWidth: "480px" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", borderBottom: "1px solid var(--border-glass)", paddingBottom: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Bell size={18} color="var(--accent-primary)" />
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)" }}>
              System Activity & Audit Log
            </h3>
          </div>
          <button 
            onClick={() => setActiveModal(null)} 
            style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
          >
            <X size={18} />
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxHeight: "60vh", overflowY: "auto" }}>
          {toasts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "30px", color: "var(--text-muted)", fontSize: "0.8rem" }}>
              No recent activity logs.
            </div>
          ) : (
            toasts.map((t) => (
              <div
                key={t.id}
                style={{
                  padding: "10px 12px",
                  background: "var(--bg-card-subtle)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "0.75rem"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2px" }}>
                  <strong style={{ color: t.type === "success" ? "#34D399" : t.type === "warning" ? "#FBBF24" : "#38BDF8" }}>
                    {t.title}
                  </strong>
                  <span style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>{t.time}</span>
                </div>
                <p style={{ color: "var(--text-secondary)", lineHeight: "1.35" }}>
                  {t.message}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
