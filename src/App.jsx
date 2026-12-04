import React, { useState } from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { Navbar } from "./components/layout/Navbar";
import { Sidebar } from "./components/layout/Sidebar";
import { Footer } from "./components/layout/Footer";
import { ToastContainer } from "./components/layout/ToastContainer";

// Landing Page
import { LandingPage } from "./components/landing/LandingPage";

// Operational Modules
import { OperationalDashboard } from "./components/dashboard/OperationalDashboard";
import { TrainerDashboard } from "./components/dashboard/TrainerDashboard";
import { AdminDashboard } from "./components/dashboard/AdminDashboard";
import { FracCompetencyModule } from "./components/competency/FracCompetencyModule";
import { RadarSimulator } from "./components/radar/RadarSimulator";
import { ModulesCatalog } from "./components/learning/ModulesCatalog";
import { QuizEngine } from "./components/quiz/QuizEngine";
import { GamificationHub } from "./components/gamification/GamificationHub";
import { OpportunityHub } from "./components/opportunities/OpportunityHub";
import { SecurityGateway } from "./components/security/SecurityGateway";
import { ExecutiveDashboard } from "./components/executive/ExecutiveDashboard";
import { TrainerCadreManagement } from "./components/cadre/TrainerCadreManagement";
import { VideoLecturesHub } from "./components/lectures/VideoLecturesHub";

// Modals
import { FracDossierModal } from "./components/modals/FracDossierModal";
import { ModuleDetailModal } from "./components/modals/ModuleDetailModal";
import { ModuleEditorModal } from "./components/modals/ModuleEditorModal";
import { AddTrainerModal } from "./components/modals/AddTrainerModal";
import { UploadVideoModal } from "./components/modals/UploadVideoModal";
import { VideoPlayerModal } from "./components/modals/VideoPlayerModal";
import { LoginModal } from "./components/modals/LoginModal";
import { NotificationDrawer } from "./components/modals/NotificationDrawer";

const MainLayout = () => {
  const { currentView, activeTab, userRole } = useApp();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If in Landing Page View: Show executive & market research landing page
  if (currentView === "landing") {
    return (
      <>
        <LandingPage />
        <LoginModal />
        <FracDossierModal />
        <ModuleDetailModal />
        <ModuleEditorModal />
        <AddTrainerModal />
        <UploadVideoModal />
        <VideoPlayerModal />
        <NotificationDrawer />
        <ToastContainer />
      </>
    );
  }

  // Operational Workstation App View
  const renderActiveModule = () => {
    switch (activeTab) {
      case "dashboard":
        if (userRole === "trainer") return <TrainerDashboard />;
        if (userRole === "admin") return <AdminDashboard />;
        return <OperationalDashboard />;
      case "competency":
        return <FracCompetencyModule />;
      case "radar":
        return <RadarSimulator />;
      case "modules":
        return <ModulesCatalog />;
      case "quiz":
        return <QuizEngine />;
      case "gamification":
        return <GamificationHub />;
      case "opportunities":
        return <OpportunityHub />;
      case "security":
        return <SecurityGateway />;
      case "executive":
        return <ExecutiveDashboard />;
      case "trainers":
        return <TrainerCadreManagement />;
      case "lectures":
        return <VideoLecturesHub />;
      default:
        if (userRole === "trainer") return <TrainerDashboard />;
        if (userRole === "admin") return <AdminDashboard />;
        return <OperationalDashboard />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--bg-canvas)" }}>
      {/* Top Navbar */}
      <Navbar
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
      />

      {/* Body Layout: Collapsible Sidebar + Main Content */}
      <div className="app-body">
        {mobileMenuOpen && (
          <div
            className="mobile-drawer-backdrop"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}

        <Sidebar
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="app-main">
          <div className="app-main-inner">
            {renderActiveModule()}
          </div>
        </main>
      </div>

      {/* Global Compliance Footer */}
      <Footer />

      {/* Global Modals & Notifications */}
      <LoginModal />
      <FracDossierModal />
      <ModuleDetailModal />
      <ModuleEditorModal />
      <AddTrainerModal />
      <UploadVideoModal />
      <VideoPlayerModal />
      <NotificationDrawer />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
