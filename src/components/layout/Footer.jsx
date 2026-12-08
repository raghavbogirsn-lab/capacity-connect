import React from "react";
import { Shield, Cloud, Lock, Server } from "lucide-react";

export const Footer = () => {
  return (
    <footer style={{
      borderTop: "1px solid var(--border-subtle)",
      background: "var(--bg-surface)",
      padding: "20px 28px",
      fontSize: "0.76rem",
      color: "var(--text-muted)",
      display: "flex",
      flexDirection: "column",
      gap: "14px",
      transition: "background var(--transition-normal), border-color var(--transition-normal)"
    }}>
      {/* Top Compliance Row */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "14px"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img
            src="/logo.png"
            alt="Capacity Connect Logo"
            style={{ width: "22px", height: "22px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
          />
          <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>Capacity Connect</span>
          <span>•</span>
          <span>Operational Competency Platform for Earth Sciences & Meteorological Services</span>
        </div>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          <span className="badge badge-blue" title="Architecture adheres to STQC Security Standards">
            <Shield size={11} /> STQC Security Guidelines Compliant
          </span>
          <span className="badge badge-emerald" title="Deployable on MeghRaj GI Cloud infrastructure">
            <Cloud size={11} /> MeghRaj Cloud Hostable
          </span>
          <span className="badge badge-slate" title="CIA Triad: AES-256 rest, TLS 1.3 transit, RBAC access">
            <Lock size={11} /> CIA Security Model Enforced
          </span>
          <span className="badge badge-amber" title="REST API Gateway ready for OAuth 2.0 authorized sync">
            <Server size={11} /> OAuth 2.0 API-Gateway Ready
          </span>
        </div>
      </div>

      {/* Mandatory Compliance Disclaimer */}
      <div style={{
        padding: "10px 14px",
        background: "var(--bg-card-inset)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-md)",
        lineHeight: "1.5"
      }}>
        <strong style={{ color: "var(--accent-amber)" }}>STRICT COMPLIANCE & LEGAL NOTICE: </strong>
        <span>
          Points earned on this platform are strictly categorized as <strong>XP / Learning Points</strong> and do NOT represent official Civil Service Promotion Credits.
          Target impact metrics (-35% downtime, +18% forecasting accuracy) represent <strong>Proposed Pilot Targets / Hypotheses</strong> to be validated during deployment trials.
          Designed following OAuth 2.0 and REST API standards compatible with iGOT Karmayogi FRAC competency schemas. Live integration requires official API authorization.
        </span>
      </div>

      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        fontSize: "0.7rem",
        color: "var(--text-muted)"
      }}>
        <div>
          Official Source Citations: India Meteorological Department (IMD) Standard Operating Procedures & WMO Guidelines.
        </div>
        <div>
          Capacity Connect Core: "From learning content to operational readiness."
        </div>
      </div>
    </footer>
  );
};
