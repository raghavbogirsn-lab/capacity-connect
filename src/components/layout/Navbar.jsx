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
  LogOut,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen
} from "lucide-react";

export const Navbar = ({
  sidebarCollapsed,
  onToggleSidebar,
  mobileMenuOpen,
  onToggleMobileMenu
}) => {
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
      ? "linear-gradient(135deg, #10B981 0%, #059669 100%)"
      : userRole === "admin"
      ? "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)"
      : "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)";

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
      {/* Left: Sidebar Toggle + Clean Brand Identity */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: 0 }}>
        {/* Mobile Drawer Button */}
        <button
          type="button"
          onClick={onToggleMobileMenu}
          className="icon-btn navbar-mobile-menu-btn"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
        </button>

        {/* Desktop Rail Collapse Toggle */}
        <button
          type="button"
          onClick={onToggleSidebar}
          className="icon-btn"
          title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          style={{ display: "inline-flex" }}
        >
          {sidebarCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
          <div
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 2px 8px rgba(37, 99, 235, 0.25)",
              flexShrink: 0
            }}
          >
            <Radio size={16} color="#FFFFFF" />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", minWidth: 0 }}>
            <span
              style={{
                fontSize: "0.98rem",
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
      </div>

      {/* Center: Clean Segmented View Switcher */}
      <div
        className="navbar-view-switcher"
        style={{
          display: "flex",
          alignItems: "center",
          background: "var(--bg-card-inset)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-full)",
          padding: "3px",
          gap: "2px"
        }}
      >
        <button
          id="navbar-view-landing-btn"
          onClick={() => setCurrentView("landing")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "5px 14px",
            borderRadius: "var(--radius-full)",
            border: "none",
            background: currentView === "landing" ? "var(--bg-card)" : "transparent",
            color: currentView === "landing" ? "var(--text-primary)" : "var(--text-muted)",
            boxShadow: currentView === "landing" ? "var(--shadow-subtle)" : "none",
            fontSize: "0.76rem",
            fontWeight: currentView === "landing" ? 600 : 500,
            cursor: "pointer",
            whiteSpace: "nowrap",
            transition: "all var(--transition-fast)"
          }}
        >
          <LayoutTemplate
            size={13}
            color={currentView === "landing" ? "var(--accent-primary)" : "currentColor"}
          />
          <span>Overview</span>
        </button>

        <button
          id="navbar-view-workstation-btn"
          onClick={() => setCurrentView("app")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "5px 14px",
            borderRadius: "var(--radius-full)",
            border: "none",
            background: currentView === "app" ? "var(--accent-primary)" : "transparent",
            color: currentView === "app" ? "#FFFFFF" : "var(--text-muted)",
            boxShadow: currentView === "app" ? "0 2px 8px rgba(37, 99, 235, 0.28)" : "none",
            fontSize: "0.76rem",
            fontWeight: currentView === "app" ? 600 : 500,
            cursor: "pointer",
            whiteSpace: "nowrap",
            transition: "all var(--transition-fast)"
          }}
        >
          <Terminal size={13} color={currentView === "app" ? "#FFFFFF" : "currentColor"} />
          <span>Workstation</span>
        </button>
      </div>

      {/* Right: Streamlined Utilities & Profile Menu */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {/* Compact Network Status */}
        <button
          type="button"
          onClick={toggleNetworkState}
          className="btn btn-secondary btn-sm"
          style={{
            padding: "5px 10px",
            fontSize: "0.74rem",
            height: "34px",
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
                  boxShadow: "0 0 6px var(--accent-emerald)"
                }}
              />
              <span style={{ color: "var(--text-secondary)", fontWeight: 600 }}>Online</span>
            </>
          ) : (
            <>
              <WifiOff size={12} color="var(--accent-amber)" />
              <span style={{ color: "var(--accent-amber)", fontWeight: 600 }}>Offline</span>
            </>
          )}
        </button>

        {/* Compact Streak Pill */}
        <div
          className="mono"
          title={`${streakDays}-day active operational streak • ${xp} XP`}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            height: "34px",
            background: "var(--accent-amber-subtle)",
            border: "1px solid var(--accent-amber-border)",
            padding: "0 10px",
            borderRadius: "var(--radius-full)",
            fontSize: "0.74rem",
            fontWeight: 700,
            color: "var(--accent-amber)",
            whiteSpace: "nowrap"
          }}
        >
          <Flame size={13} color="var(--accent-amber)" />
          <span>{streakDays}d</span>
        </div>

        {/* Notifications Bell */}
        <button
          type="button"
          onClick={() => setActiveModal("notificationDrawer")}
          className="icon-btn"
          style={{ position: "relative" }}
          title="View activity notifications"
          aria-label="Notifications"
        >
          <Bell size={15} />
          {toasts.length > 0 && (
            <span
              style={{
                position: "absolute",
                top: "5px",
                right: "5px",
                width: "7px",
                height: "7px",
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
          title={theme === "light" ? "Switch to Obsidian Dark" : "Switch to Studio Light"}
          aria-label="Toggle theme"
        >
          {theme === "light" ? (
            <Moon size={15} color="#64748B" />
          ) : (
            <Sun size={15} color="#FBBF24" />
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
              gap: "8px",
              height: "36px",
              background: "var(--bg-card)",
              border: `1px solid ${profileOpen ? "var(--accent-primary-border)" : "var(--border-subtle)"}`,
              padding: "3px 10px 3px 4px",
              borderRadius: "var(--radius-full)",
              cursor: "pointer",
              transition: "border-color var(--transition-fast), background var(--transition-fast)"
            }}
          >
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                background: avatarGradient,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: "0.7rem",
                color: "#FFFFFF",
                flexShrink: 0
              }}
            >
              {initials}
            </div>

            <span
              style={{
                fontSize: "0.8rem",
                fontWeight: 600,
                color: "var(--text-primary)",
                whiteSpace: "nowrap",
                maxWidth: "150px",
                overflow: "hidden",
                textOverflow: "ellipsis"
              }}
            >
              {displayName}
            </span>

            <span className={`badge ${roleBadgeClass}`} style={{ fontSize: "0.62rem", padding: "1px 7px" }}>
              {roleLabel}
            </span>

            <ChevronDown
              size={14}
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
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "8px" }}>
                  <span className="badge badge-slate mono" style={{ fontSize: "0.64rem" }}>
                    {currentUser?.cadreId || "IMD-TR-2026-884"}
                  </span>
                  <span className="badge badge-blue mono" style={{ fontSize: "0.64rem" }}>
                    {xp} XP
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
