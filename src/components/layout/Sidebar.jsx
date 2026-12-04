import React from "react";
import { useApp } from "../../context/AppContext";
import {
  LayoutDashboard,
  Target,
  Radio,
  BookOpen,
  Award,
  Flame,
  Building2,
  ShieldCheck,
  Cloud,
  UserPlus,
  Video,
  ChevronsLeft,
  ChevronsRight
} from "lucide-react";

export const Sidebar = ({
  collapsed = false,
  onToggleCollapse,
  mobileOpen = false,
  onCloseMobile
}) => {
  const {
    activeTab,
    setActiveTab,
    userRole,
    setActiveModal,
    modulesList
  } = useApp();

  const moduleCount = modulesList?.length || 22;

  const traineeSections = [
    {
      title: "Operations",
      items: [
        { id: "dashboard", label: "Command Center", icon: LayoutDashboard },
        { id: "competency", label: "FRAC Competency", icon: Target },
        { id: "radar", label: "Radar Simulator", icon: Radio, count: "Live" }
      ]
    },
    {
      title: "Learning",
      items: [
        { id: "modules", label: "Learning Modules", icon: BookOpen, count: String(moduleCount) },
        { id: "lectures", label: "Video Lectures", icon: Video },
        { id: "quiz", label: "Assessments", icon: Award, count: "15" },
        { id: "gamification", label: "Badges & XP", icon: Flame }
      ]
    },
    {
      title: "Governance",
      items: [
        { id: "opportunities", label: "Govt. Schemes", icon: Building2, count: "10" },
        { id: "security", label: "Security & STQC", icon: ShieldCheck }
      ]
    }
  ];

  const trainerSections = [
    {
      title: "Evaluator Suite",
      items: [
        { id: "dashboard", label: "Trainer Command", icon: LayoutDashboard },
        { id: "competency", label: "FRAC Calibration", icon: Target },
        { id: "radar", label: "Radar Simulator", icon: Radio }
      ]
    },
    {
      title: "Curriculum",
      items: [
        { id: "modules", label: "Learning Modules", icon: BookOpen, count: String(moduleCount) },
        { id: "lectures", label: "Video Lectures", icon: Video },
        { id: "quiz", label: "Assessments", icon: Award, count: "15" },
        { id: "gamification", label: "Cohort Ranking", icon: Flame }
      ]
    },
    {
      title: "Standards",
      items: [
        { id: "opportunities", label: "Govt. Schemes", icon: Building2, count: "10" },
        { id: "security", label: "Security & STQC", icon: ShieldCheck }
      ]
    }
  ];

  const adminSections = [
    {
      title: "Administration",
      items: [
        { id: "dashboard", label: "Admin Console", icon: LayoutDashboard },
        { id: "security", label: "Security & OAuth", icon: ShieldCheck },
        { id: "trainers", label: "Trainer Cadre", icon: UserPlus, count: "+ Add", openModal: "addTrainer" }
      ]
    },
    {
      title: "Curriculum",
      items: [
        { id: "modules", label: "Learning Modules", icon: BookOpen, count: String(moduleCount) },
        { id: "lectures", label: "Video Lectures", icon: Video },
        { id: "quiz", label: "Assessments", icon: Award, count: "15" },
        { id: "gamification", label: "Badges & XP", icon: Flame }
      ]
    },
    {
      title: "Infrastructure",
      items: [
        { id: "competency", label: "FRAC Architecture", icon: Target },
        { id: "radar", label: "DWR Network", icon: Radio, count: "45" },
        { id: "opportunities", label: "Govt. Schemes", icon: Building2, count: "10" }
      ]
    }
  ];

  const navSections =
    userRole === "trainer"
      ? trainerSections
      : userRole === "admin"
      ? adminSections
      : traineeSections;

  const isRail = collapsed && !mobileOpen;

  return (
    <aside
      className={`app-sidebar${isRail ? " collapsed" : ""}${mobileOpen ? " mobile-open" : ""}`}
      aria-label="Primary Sidebar Navigation"
    >
      {/* Navigation Groups */}
      <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
        {navSections.map((section, sIdx) => (
          <div key={sIdx}>
            {!isRail ? (
              <div className="sidebar-section-label">{section.title}</div>
            ) : (
              sIdx > 0 && (
                <div
                  style={{
                    height: "1px",
                    background: "var(--border-subtle)",
                    margin: "0 10px 12px"
                  }}
                />
              )
            )}

            <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {section.items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`sidebar-nav-${item.id}`}
                    type="button"
                    title={item.label}
                    onClick={() => {
                      setActiveTab(item.id);
                      if (item.openModal) {
                        setActiveModal(item.openModal);
                      }
                      if (onCloseMobile) {
                        onCloseMobile();
                      }
                    }}
                    className={`sidebar-nav-btn${isActive ? " active" : ""}${isRail ? " collapsed" : ""}`}
                  >
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "11px",
                        minWidth: 0
                      }}
                    >
                      <Icon
                        size={17}
                        strokeWidth={isActive ? 2.2 : 1.85}
                        color={isActive ? "var(--accent-primary)" : "var(--text-secondary)"}
                        style={{ flexShrink: 0 }}
                      />
                      {!isRail && (
                        <span
                          style={{
                            fontSize: "0.84rem",
                            fontWeight: isActive ? 600 : 500,
                            color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                          }}
                        >
                          {item.label}
                        </span>
                      )}
                    </span>

                    {!isRail && item.count && (
                      <span className="sidebar-count-pill">{item.count}</span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      {/* Minimal Footer Strip */}
      <div
        style={{
          marginTop: "20px",
          paddingTop: "12px",
          borderTop: "1px solid var(--border-subtle)",
          display: "flex",
          flexDirection: "column",
          gap: "8px"
        }}
      >
        {!isRail && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 10px",
              fontSize: "0.71rem",
              color: "var(--text-muted)"
            }}
          >
            <Cloud size={14} color="var(--accent-emerald)" style={{ flexShrink: 0 }} />
            <span>MeghRaj • STQC Aligned</span>
          </div>
        )}

        {onToggleCollapse && !mobileOpen && (
          <button
            type="button"
            onClick={onToggleCollapse}
            className={`sidebar-nav-btn${isRail ? " collapsed" : ""}`}
            title={isRail ? "Expand sidebar" : "Collapse sidebar"}
            style={{ padding: isRail ? "9px" : "7px 10px", color: "var(--text-muted)" }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              {isRail ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
              {!isRail && (
                <span style={{ fontSize: "0.78rem", fontWeight: 500 }}>Collapse menu</span>
              )}
            </span>
          </button>
        )}
      </div>
    </aside>
  );
};
