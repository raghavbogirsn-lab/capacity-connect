import React, { useRef, useEffect } from "react";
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
  UserPlus,
  Video
} from "lucide-react";

export const Sidebar = () => {
  const {
    activeTab,
    setActiveTab,
    userRole,
    setActiveModal,
    modulesList
  } = useApp();

  const navRef = useRef(null);
  const moduleCount = modulesList?.length || 22;

  const traineeItems = [
    { id: "dashboard", label: "Command Center", icon: LayoutDashboard },
    { id: "competency", label: "FRAC Competency", icon: Target },
    { id: "radar", label: "Radar Simulator", icon: Radio, count: "Live" },
    { id: "modules", label: "Learning Modules", icon: BookOpen, count: String(moduleCount) },
    { id: "lectures", label: "Video Lectures", icon: Video },
    { id: "quiz", label: "Assessments", icon: Award, count: "15" },
    { id: "gamification", label: "Badges & XP", icon: Flame },
    { id: "opportunities", label: "Govt. Schemes", icon: Building2, count: "10" },
    { id: "security", label: "Security & STQC", icon: ShieldCheck }
  ];

  const trainerItems = [
    { id: "dashboard", label: "Trainer Command", icon: LayoutDashboard },
    { id: "competency", label: "FRAC Calibration", icon: Target },
    { id: "radar", label: "Radar Simulator", icon: Radio },
    { id: "modules", label: "Learning Modules", icon: BookOpen, count: String(moduleCount) },
    { id: "lectures", label: "Video Lectures", icon: Video },
    { id: "quiz", label: "Assessments", icon: Award, count: "15" },
    { id: "gamification", label: "Cohort Ranking", icon: Flame },
    { id: "opportunities", label: "Govt. Schemes", icon: Building2, count: "10" },
    { id: "security", label: "Security & STQC", icon: ShieldCheck }
  ];

  const adminItems = [
    { id: "dashboard", label: "Admin Console", icon: LayoutDashboard },
    { id: "security", label: "Security & OAuth", icon: ShieldCheck },
    { id: "trainers", label: "Trainer Cadre", icon: UserPlus, count: "+ Add", openModal: "addTrainer" },
    { id: "modules", label: "Learning Modules", icon: BookOpen, count: String(moduleCount) },
    { id: "lectures", label: "Video Lectures", icon: Video },
    { id: "quiz", label: "Assessments", icon: Award, count: "15" },
    { id: "gamification", label: "Badges & XP", icon: Flame },
    { id: "competency", label: "FRAC Model", icon: Target },
    { id: "radar", label: "DWR Network", icon: Radio, count: "45" },
    { id: "opportunities", label: "Govt. Schemes", icon: Building2, count: "10" }
  ];

  const items =
    userRole === "trainer"
      ? trainerItems
      : userRole === "admin"
      ? adminItems
      : traineeItems;

  useEffect(() => {
    if (!navRef.current) return;
    const activeBtn = navRef.current.querySelector(`#sidebar-nav-${activeTab}`);
    if (activeBtn && typeof activeBtn.scrollIntoView === "function") {
      activeBtn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [activeTab]);

  return (
    <div className="app-topnav-strip" role="navigation" aria-label="Main Navigation">
      <nav ref={navRef} className="app-topnav-inner">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`sidebar-nav-${item.id}`}
              type="button"
              onClick={() => {
                setActiveTab(item.id);
                if (item.openModal) {
                  setActiveModal(item.openModal);
                }
              }}
              className={`topnav-tab-btn${isActive ? " active" : ""}`}
            >
              <Icon
                size={15}
                strokeWidth={isActive ? 2.2 : 1.9}
                color={isActive ? "var(--accent-primary)" : "var(--text-secondary)"}
                style={{ flexShrink: 0 }}
              />
              <span>{item.label}</span>
              {item.count && <span className="topnav-count-pill">{item.count}</span>}
            </button>
          );
        })}
      </nav>
    </div>
  );
};
