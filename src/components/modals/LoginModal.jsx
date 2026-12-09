import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  X,
  ShieldCheck,
  GraduationCap,
  Users,
  Lock,
  Mail,
  KeyRound,
  ArrowRight,
  Radio,
  CheckCircle2,
  Sparkles,
  Building2,
  AlertCircle
} from "lucide-react";

export const LoginModal = () => {
  const { 
    activeModal, 
    setActiveModal, 
    handleLogin, 
    DEFAULT_USERS 
  } = useApp();

  const [selectedRole, setSelectedRole] = useState("trainee");
  const [formData, setFormData] = useState({
    cadreIdOrEmail: "raghav.kumar@imd.gov.in",
    password: "••••••••••••",
    rememberMe: true
  });

  if (activeModal !== "login") return null;

  const currentRoleUser = DEFAULT_USERS[selectedRole] || DEFAULT_USERS.trainee;

  const handleRoleTabClick = (role) => {
    setSelectedRole(role);
    const user = DEFAULT_USERS[role];
    setFormData((prev) => ({
      ...prev,
      cadreIdOrEmail: user.email
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleLogin(selectedRole, {
      email: formData.cadreIdOrEmail
    });
    setActiveModal(null);
  };

  const handleQuickLogin = (role) => {
    handleLogin(role);
    setActiveModal(null);
  };

  return (
    <div className="modal-overlay" onClick={() => setActiveModal(null)}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{
          padding: "32px",
          maxWidth: "680px",
          maxHeight: "92vh",
          position: "relative"
        }}
      >
        {/* Top Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <span className="badge badge-blue" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                <ShieldCheck size={12} />
                <span>GOVTECH SECURE AUTHENTICATION GATEWAY</span>
              </span>
              <span className="badge badge-emerald">STQC ALIGNED</span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <img
                src="/logo.png"
                alt="Capacity Connect Logo"
                style={{ width: "36px", height: "36px", borderRadius: "50%", objectFit: "cover", flexShrink: 0, boxShadow: "0 2px 8px rgba(22, 140, 131, 0.22)" }}
              />
              <h2 style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                Capacity Connect Workstation Sign In
              </h2>
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "2px" }}>
              Select your Cadre Entity to load your personalized operational dashboard, telemetry, and privileges.
            </p>
          </div>

          <button 
            onClick={() => setActiveModal(null)} 
            style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: "6px" }}
          >
            <X size={20} />
          </button>
        </div>

        {/* 3 Entity Selection Cards */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))",
          gap: "10px",
          marginBottom: "22px"
        }}>
          {[
            {
              role: "trainee",
              title: "Trainee Officer",
              sub: "Radar drills & modules",
              icon: GraduationCap,
              color: "var(--accent-primary)",
              user: DEFAULT_USERS.trainee
            },
            {
              role: "trainer",
              title: "Trainer / Evaluator",
              sub: "Grading & What-If scores",
              icon: Users,
              color: "var(--accent-emerald)",
              user: DEFAULT_USERS.trainer
            },
            {
              role: "admin",
              title: "System Admin",
              sub: "Cadre & security logs",
              icon: ShieldCheck,
              color: "var(--accent-amber)",
              user: DEFAULT_USERS.admin
            }
          ].map((item) => {
            const Icon = item.icon;
            const isSelected = selectedRole === item.role;
            return (
              <button
                key={item.role}
                type="button"
                id={`login-role-tab-${item.role}`}
                onClick={() => handleRoleTabClick(item.role)}
                style={{
                  padding: "14px 12px",
                  borderRadius: "var(--radius-md)",
                  border: isSelected 
                    ? `2px solid ${item.color}` 
                    : "1px solid var(--border-medium)",
                  background: isSelected 
                    ? "var(--accent-primary-subtle)" 
                    : "var(--bg-card-subtle)",
                  cursor: "pointer",
                  textAlign: "left",
                  transition: "all var(--transition-fast)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  position: "relative"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: isSelected ? item.color : "var(--bg-card-inset)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: isSelected ? "#fff" : "var(--text-secondary)"
                  }}>
                    <Icon size={16} />
                  </div>
                  {isSelected && (
                    <CheckCircle2 size={16} color={item.color} />
                  )}
                </div>

                <div>
                  <div style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)" }}>
                    {item.title}
                  </div>
                  <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginTop: "2px" }}>
                    {item.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Entity Identity Summary Box */}
        <div style={{
          background: "var(--bg-card-inset)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-md)",
          padding: "14px 16px",
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, var(--accent-primary) 0%, #263F3B 100%)",
              color: "#fff",
              fontWeight: 800,
              fontSize: "0.95rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}>
              {currentRoleUser.avatarInitials}
            </div>

            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  {currentRoleUser.name}
                </span>
                <span className={`badge ${currentRoleUser.badgeColor}`} style={{ fontSize: "0.64rem" }}>
                  {currentRoleUser.badgeLabel}
                </span>
              </div>
              <div style={{ fontSize: "0.74rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                {currentRoleUser.title} • <span style={{ fontFamily: "var(--font-mono)" }}>{currentRoleUser.cadreId}</span>
              </div>
            </div>
          </div>

          {/* Quick One-Click Instant Login */}
          <button
            type="button"
            id={`quick-login-btn-${selectedRole}`}
            onClick={() => handleQuickLogin(selectedRole)}
            className="btn btn-primary btn-sm"
            style={{ gap: "6px", fontSize: "0.78rem", padding: "7px 14px" }}
          >
            <Sparkles size={13} />
            <span>Instant One-Click Login</span>
          </button>
        </div>

        {/* Credentials Form */}
        <form onSubmit={handleFormSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
              <Mail size={12} />
              <span>OFFICIAL GOVT EMAIL / CADRE ID</span>
            </label>
            <input
              type="text"
              value={formData.cadreIdOrEmail}
              onChange={(e) => setFormData({ ...formData, cadreIdOrEmail: e.target.value })}
              required
              style={{ width: "100%", fontFamily: "var(--font-mono)" }}
            />
          </div>

          <div>
            <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
              <Lock size={12} />
              <span>SECURITY PIN / PASSWORD</span>
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              style={{ width: "100%", letterSpacing: "0.15em" }}
            />
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.75rem", color: "var(--text-muted)" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={formData.rememberMe}
                onChange={(e) => setFormData({ ...formData, rememberMe: e.target.checked })}
              />
              <span>Remember station session token</span>
            </label>
            <span style={{ color: "var(--accent-primary)", cursor: "pointer" }}>
              Forgot Cadre PIN?
            </span>
          </div>

          {/* Form Submit Button */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "10px",
            paddingTop: "16px",
            borderTop: "1px solid var(--border-subtle)"
          }}>
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="btn btn-secondary"
            >
              Cancel
            </button>

            <button
              type="submit"
              id="login-submit-btn"
              className="btn btn-primary"
              style={{ padding: "10px 24px", gap: "8px" }}
            >
              <span>Sign In as {currentRoleUser.badgeLabel}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </form>

        {/* Institutional Footer note */}
        <div style={{
          marginTop: "16px",
          padding: "10px",
          borderRadius: "var(--radius-sm)",
          background: "var(--bg-canvas)",
          fontSize: "0.68rem",
          color: "var(--text-muted)",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          lineHeight: 1.3
        }}>
          <Building2 size={14} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
          <span>
            Authorized for Ministry of Earth Sciences (MoES) & India Meteorological Department (IMD) Cadre.
            Role-based access automatically mounts dedicated workspaces for Trainees, Trainers, and System Administrators.
          </span>
        </div>
      </div>
    </div>
  );
};
