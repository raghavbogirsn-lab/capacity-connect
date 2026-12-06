import React, { useState, useRef, useEffect } from "react";
import { useApp } from "../../context/AppContext";
import {
  Radio,
  Flame,
  WifiOff,
  Bell,
  FileText,
  ChevronDown,
  LayoutTemplate,
  Terminal,
  Sun,
  Moon,
  LogOut
} from "lucide-react";

export const Navbar = () => {
  const {
    currentView,
    setCurrentView,
    theme,
    toggleTheme,
    userRole,
    currentUser,
    handleLogout,
    xp,
    streakDays,
    isOnline,
    toggleNetworkState,
    toasts,
    setActiveModal
  } = useApp();

  const [profileOpen, setProfileOpen] = useState(false);
  const profileMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const roleLabel =
    userRole === "trainer"
      ? "Trainer"
      : userRole === "admin"
      ? "Admin"
      : "Trainee";

  const roleBadgeClass =
    userRole === "trainer"
      ? "badge-emerald"
      : userRole === "admin"
      ? "badge-amber"
      : "badge-blue";

  const avatarGradient =
    userRole === "trainer"
      ? "linear-gradient(135deg, #55B89A 0%, #168C83 100%)"
      : userRole === "admin"
      ? "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)"
      : "linear-gradient(135deg, #168C83 0%, #263F3B 100%)";

  const displayName =
    currentUser?.name ||
    (userRole === "trainer"
      ? "Prof. Meera Kulkarni"
      : userRole === "admin"
      ? "Dr. Arvind Rao"
      : "Officer Raghav Kumar");

  const initials =
    currentUser?.avatarInitials ||
    (userRole === "trainer" ? "MK" : userRole === "admin" ? "AR" : "RK");

  return (
    <header className="app-navbar">
      {/* Left: Brand Identity */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
        <div
          style={{
            width: "32px",
            height: "32px",
            borderRadius: "9px",
            background: "linear-gradient(135deg, #263F3B 0%, #168C83 100%)",
            border: "1px solid rgba(184, 227, 213, 0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 8px rgba(22, 140, 131, 0.25)",
            flexShrink: 0
          }}
        >
          <Radio size={15} color="#FFFFFF" />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
          <span
            style={{
              fontSize: "0.95rem",
              fontWeight: 800,
              letterSpacing: "-0.025em",
              color: "var(--text-primary)",
              whiteSpace: "nowrap"
            }}
          >
            Capacity Connect
          </span>
          <span
            className="badge badge-blue navbar-brand-tag"
            style={{ fontSize: "0.62rem", padding: "2px 8px" }}
          >
            MoES • IMD
          </span>
        </div>
      </div>

      {/* Center: Compact View Switcher (works cleanly on mobile too) */}
      <div
        className="navbar-view-switcher"
        style={{
          display: "flex",
          alignItems: "center",
          background: "var(--bg-card-inset)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-full)",
          padding: "3px",
          gap: "2px",
          flexShrink: 0
        }}
      >
        <button
          id="navbar-view-landing-btn"
          type="button"
          onClick={() => setCurrentView("landing")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            padding: "4px 10px",
            borderRadius: "var(--radius-full)",
            border: "none",
            background: currentView === "landing" ? "var(--bg-card)" : "transparent",
            color: currentView === "landing" ? "var(--text-primary)" : "var(--text-muted)",
            boxShadow: currentView === "landing" ? "var(--shadow-subtle)" : "none",
            fontSize: "0.75rem",
            fontWeight: currentView === "landing" ? 600 : 500,
            cursor: "pointer",
            whiteSpace: "nowrap",
            transition: "all var(--transition-fast)"
          }}
        >
          <LayoutTemplate
            size={12}
            color={currentView === "landing" ? "var(--accent-primary)" : "currentColor"}
          />
          <span className="navbar-view-btn-label">Overview</span>
        </button>

        <button
          id="navbar-view-workstation-btn"
          type="button"
          onClick={() => setCurrentView("app")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            padding: "4px 10px",
            borderRadius: "var(--radius-full)",
            border: "none",
            background: currentView === "app" ? "var(--accent-primary)" : "transparent",
            color: currentView === "app" ? "#FFFFFF" : "var(--text-muted)",
            boxShadow: currentView === "app" ? "0 2px 8px rgba(22, 140, 131, 0.28)" : "none",
            fontSize: "0.75rem",
            fontWeight: currentView === "app" ? 600 : 500,
            cursor: "pointer",
            whiteSpace: "nowrap",
            transition: "all var(--transition-fast)"
          }}
        >
          <Terminal size={12} color={currentView === "app" ? "#FFFFFF" : "currentColor"} />
          <span className="navbar-view-btn-label">Suite</span>
        </button>
      </div>

      {/* Right: Streamlined Utilities & Profile Menu */}
      <div style={{ display: "flex", alignItems: "center", gap: "6px", flexShrink: 0 }}>
        {/* Compact Network Status */}
        <button
          type="button"
          onClick={toggleNetworkState}
          className="btn btn-secondary btn-sm"
          style={{
            padding: "5px 9px",
            fontSize: "0.72rem",
            height: "32px",
            borderColor: isOnline ? "var(--border-subtle)" : "var(--accent-amber-border)"
          }}
          title="Click to simulate offline / disconnected station operations"
        >
          {isOnline ? (
            <>
              <span
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: "var(--accent-emerald)",
                  boxShadow: "0 0 6px var(--accent-emerald)",
                  flexShrink: 0
                }}
              />
              <span className="navbar-online-label" style={{ color: "var(--text-secondary)", fontWeight: 600 }}>
                Online
              </span>
            </>
          ) : (
            <>
              <WifiOff size={12} color="var(--accent-amber)" />
              <span className="navbar-online-label" style={{ color: "var(--accent-amber)", fontWeight: 600 }}>
                Offline
              </span>
            </>
          )}
        </button>

        {/* Compact Streak Pill */}
        <div
          className="mono navbar-brand-tag"
          title={`${streakDays}-day active operational streak • ${xp} XP`}
          style={{
            alignItems: "center",
            gap: "4px",
            height: "32px",
            background: "var(--accent-amber-subtle)",
            border: "1px solid var(--accent-amber-border)",
            padding: "0 9px",
            borderRadius: "var(--radius-full)",
            fontSize: "0.72rem",
            fontWeight: 700,
            color: "var(--accent-amber)",
            whiteSpace: "nowrap"
          }}
        >
          <Flame size={12} color="var(--accent-amber)" />
          <span>{streakDays}d</span>
        </div>

        {/* Notifications Bell */}
        <button
          type="button"
          onClick={() => setActiveModal("notificationDrawer")}
          className="icon-btn"
          style={{ position: "relative", width: "32px", height: "32px" }}
          title="View activity notifications"
          aria-label="Notifications"
        >
          <Bell size={14} />
          {toasts.length > 0 && (
            <span
              style={{
                position: "absolute",
                top: "5px",
                right: "5px",
                width: "6px",
                height: "6px",
                background: "var(--accent-rose)",
                borderRadius: "50%",
                border: "1px solid var(--bg-card)"
              }}
            />
          )}
        </button>

        {/* Theme Switcher */}
        <button
          id="navbar-theme-toggle-btn"
          type="button"
          onClick={toggleTheme}
          className="icon-btn"
          style={{ width: "32px", height: "32px" }}
          title={theme === "light" ? "Switch to Obsidian Dark" : "Switch to Studio Light"}
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon size={14} color="#64748B" />
          ) : (
            <Sun size={14} color="#FBBF24" />
          )}
        </button>

        {/* Profile Pill + Popover Menu */}
        <div ref={profileMenuRef} style={{ position: "relative" }}>
          <button
            type="button"
            onClick={() => setProfileOpen((prev) => !prev)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "7px",
              height: "34px",
              background: "var(--bg-card)",
              border: `1px solid ${profileOpen ? "var(--accent-primary-border)" : "var(--border-subtle)"}`,
              padding: "3px 8px 3px 4px",
              borderRadius: "var(--radius-full)",
              cursor: "pointer",
              transition: "border-color var(--transition-fast), background var(--transition-fast)"
            }}
          >
            <div
              style={{
                width: "26px",
                height: "26px",
                borderRadius: "50%",
                background: avatarGradient,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "0.68rem",
                color: "#FFFFFF",
                flexShrink: 0
              }}
            >
              {initials}
            </div>

            <span
              className="navbar-profile-name"
              style={{
                fontSize: "0.78rem",
                fontWeight: 600,
                color: "var(--text-primary)",
                whiteSpace: "nowrap",
                maxWidth: "140px",
                overflow: "hidden",
                textOverflow: "ellipsis"
              }}
            >
              {displayName}
            </span>

            <span
              className={`badge ${roleBadgeClass} navbar-brand-tag`}
              style={{ fontSize: "0.6rem", padding: "1px 6px" }}
            >
              {roleLabel}
            </span>

            <ChevronDown
              size={13}
              color="var(--text-muted)"
              style={{
                transform: profileOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform var(--transition-fast)"
              }}
            />
          </button>

          {profileOpen && (
            <div className="profile-popover">
              {/* Officer Summary */}
              <div
                style={{
                  padding: "10px 10px 12px",
                  borderBottom: "1px solid var(--border-subtle)",
                  marginBottom: "6px"
                }}
              >
                <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  {displayName}
                </div>
                <div style={{ fontSize: "0.73rem", color: "var(--text-muted)", marginTop: "2px" }}>
                  {currentUser?.station || "Delhi NCR Radar Command"}
                </div>
                {userRole === "trainer" && currentUser?.specialisation && (
                  <div style={{ fontSize: "0.72rem", color: "var(--accent-emerald)", marginTop: "4px", fontWeight: 600 }}>
                    {currentUser.specialisation}
                  </div>
                )}
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "8px", flexWrap: "wrap" }}>
                  <span className="badge badge-slate mono" style={{ fontSize: "0.64rem" }}>
                    {currentUser?.cadreId || "IMD-TR-2026-884"}
                  </span>
                  <span className="badge badge-blue mono" style={{ fontSize: "0.64rem" }}>
                    {xp} XP
                  </span>
                  <span className={`badge ${roleBadgeClass}`} style={{ fontSize: "0.64rem" }}>
                    {roleLabel}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    setActiveModal("fracDossier");
                  }}
                  className="sidebar-nav-btn"
                  style={{ padding: "8px 10px" }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "9px", fontSize: "0.8rem", fontWeight: 500 }}>
                    <FileText size={15} color="var(--accent-primary)" />
                    Export FRAC Dossier
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    setCurrentView("landing");
                  }}
                  className="sidebar-nav-btn"
                  style={{ padding: "8px 10px" }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "9px", fontSize: "0.8rem", fontWeight: 500 }}>
                    <LayoutTemplate size={15} color="var(--text-secondary)" />
                    Strategic Overview
                  </span>
                </button>

                <div style={{ height: "1px", background: "var(--border-subtle)", margin: "4px 0" }} />

                <button
                  id="navbar-signout-btn"
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    handleLogout();
                  }}
                  className="sidebar-nav-btn"
                  style={{ padding: "8px 10px", color: "var(--accent-rose)" }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: "9px", fontSize: "0.8rem", fontWeight: 600 }}>
                    <LogOut size={15} color="var(--accent-rose)" />
                    Sign Out
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
