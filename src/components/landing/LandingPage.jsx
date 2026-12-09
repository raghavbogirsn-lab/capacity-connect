import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { 
  MARKET_SIZING, 
  PILOT_TARGET_KPIS, 
  PILOT_COMPLIANCE_DISCLAIMER, 
  COMPETITOR_MATRIX, 
  NATIONAL_INITIATIVES 
} from "../../data/executiveData";
import { 
  TrendingUp, 
  ShieldCheck, 
  Radio, 
  Target, 
  Sliders, 
  ArrowUpRight, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Server, 
  Cloud, 
  Lock, 
  FileText,
  Award,
  BookOpen,
  Building2,
  ChevronRight,
  Zap,
  Activity,
  Sun,
  Moon,
  LogIn,
  GraduationCap,
  Users
} from "lucide-react";

export const LandingPage = () => {
  const { 
    setCurrentView, 
    setActiveTab, 
    theme, 
    toggleTheme, 
    addToast,
    setActiveModal,
    handleLogin 
  } = useApp();

  // Interactive ROI Calculator State
  const [numStations, setNumStations] = useState(45);
  const [hourlyDowntimeCost, setHourlyDowntimeCost] = useState(28000);
  const [cohortSize, setCohortSize] = useState(250);

  // ROI Calculations
  const hoursSavedPerStation = Math.round(180 * 0.35);
  const totalAnnualHoursSaved = numStations * hoursSavedPerStation;
  const annualSavingsInr = totalAnnualHoursSaved * hourlyDowntimeCost;
  const annualSavingsCrores = (annualSavingsInr / 10000000).toFixed(2);
  const estimatedRoiMultiplier = ((annualSavingsInr / (numStations * 1200000 + cohortSize * 15000))).toFixed(1);

  const handleLaunchApp = (tab = "dashboard") => {
    setActiveTab(tab);
    setCurrentView("app");
    addToast("Operational Workstation Initialized", "Welcome to Capacity Connect Operational Suite.", "info");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "var(--bg-canvas)", color: "var(--text-primary)" }}>
      
      {/* 1. Fluid Floating Island Navigation Header */}
      <header style={{
        position: "sticky",
        top: "16px",
        zIndex: 100,
        maxWidth: "1140px",
        margin: "0 auto",
        width: "calc(100% - 32px)"
      }}>
        <div className="landing-header-pill" style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border-medium)",
          borderRadius: "var(--radius-full)",
          padding: "10px 18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "10px",
          flexWrap: "wrap",
          boxShadow: "var(--shadow-float)"
        }}>
          {/* Brand */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <img
              src="/logo.png"
              alt="Capacity Connect Logo"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                objectFit: "cover",
                flexShrink: 0,
                boxShadow: "0 2px 10px rgba(22, 140, 131, 0.24)"
              }}
            />
            <div>
              <span style={{ fontSize: "1.02rem", fontWeight: 800, letterSpacing: "-0.025em", color: "var(--text-primary)" }}>
                Capacity Connect
              </span>
            </div>
          </div>

          {/* Nav Anchor Links */}
          <nav className="landing-nav-links">
            <a href="#market-research" style={{ color: "inherit", textDecoration: "none", transition: "color 0.2s", whiteSpace: "nowrap" }} onMouseEnter={(e) => e.target.style.color = "var(--text-primary)"} onMouseLeave={(e) => e.target.style.color = "var(--text-secondary)"}>
              Market Sizing
            </a>
            <a href="#pilot-targets" style={{ color: "inherit", textDecoration: "none", transition: "color 0.2s", whiteSpace: "nowrap" }} onMouseEnter={(e) => e.target.style.color = "var(--text-primary)"} onMouseLeave={(e) => e.target.style.color = "var(--text-secondary)"}>
              Pilot Targets
            </a>
            <a href="#roi-simulator" style={{ color: "inherit", textDecoration: "none", transition: "color 0.2s", whiteSpace: "nowrap" }} onMouseEnter={(e) => e.target.style.color = "var(--text-primary)"} onMouseLeave={(e) => e.target.style.color = "var(--text-secondary)"}>
              ROI Model
            </a>
            <a href="#differentiation" style={{ color: "inherit", textDecoration: "none", transition: "color 0.2s", whiteSpace: "nowrap" }} onMouseEnter={(e) => e.target.style.color = "var(--text-primary)"} onMouseLeave={(e) => e.target.style.color = "var(--text-secondary)"}>
              Differentiation
            </a>
            <a href="#security" style={{ color: "inherit", textDecoration: "none", transition: "color 0.2s", whiteSpace: "nowrap" }} onMouseEnter={(e) => e.target.style.color = "var(--text-primary)"} onMouseLeave={(e) => e.target.style.color = "var(--text-secondary)"}>
              Security
            </a>
          </nav>

          {/* Right Controls: Theme Toggle, Sign In & Launch Platform CTA */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              id="landing-theme-toggle-btn"
              onClick={toggleTheme}
              className="icon-btn"
              title={theme === "light" ? "Switch to Midnight Dark Mode" : "Switch to Crisp Light Mode"}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={15} color="#64748B" /> : <Sun size={15} color="#FBBF24" />}
            </button>

            {/* Prominent Sign In / Login Button */}
            <button
              id="landing-sign-in-btn"
              onClick={() => setActiveModal("login")}
              className="btn btn-secondary btn-sm"
              style={{ padding: "6px 14px", gap: "6px", fontWeight: 600 }}
            >
              <LogIn size={13} color="var(--accent-primary)" />
              <span>Sign In</span>
            </button>

            <button 
              id="landing-launch-platform-btn"
              onClick={() => handleLaunchApp("dashboard")} 
              className="btn btn-primary btn-sm"
            >
              <span>Launch App</span>
              <span className="icon-circle"><ArrowUpRight size={13} color="#FFFFFF" /></span>
            </button>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section style={{
        maxWidth: "1140px",
        margin: "0 auto",
        padding: "70px 24px 50px",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}>
        {/* Eyebrow badge */}
        <div style={{ marginBottom: "20px" }}>
          <span className="badge badge-blue" style={{ padding: "6px 14px", fontSize: "0.75rem" }}>
            FRAC COMPETENCY MODEL • WMO ALIGNED • STQC AUDIT-READY
          </span>
        </div>

        {/* Headline */}
        <h1 style={{
          fontSize: "clamp(2.4rem, 5.2vw, 4rem)",
          fontWeight: 800,
          color: "var(--text-primary)",
          letterSpacing: "-0.035em",
          lineHeight: "1.14",
          maxWidth: "920px",
          marginBottom: "18px"
        }}>
          From Learning Content to <span style={{ color: "var(--accent-primary)" }}>Operational Readiness</span>.
        </h1>

        {/* Subhead */}
        <p style={{
          fontSize: "1.08rem",
          color: "var(--text-secondary)",
          maxWidth: "760px",
          lineHeight: "1.6",
          marginBottom: "36px"
        }}>
          A specialized competency-building and tactical simulation platform for Earth Sciences and Meteorological operations. 
          Transitioning forecasters from passive lecture syllabi to hands-on Doppler Weather Radar decision execution under time pressure.
        </p>

        {/* Action Buttons: Sign In Primary CTA */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px", marginBottom: "26px" }}>
          <button 
            id="hero-sign-in-btn"
            onClick={() => setActiveModal("login")} 
            className="btn btn-primary btn-lg"
            style={{ gap: "8px", boxShadow: "0 4px 16px rgba(22, 140, 131, 0.3)" }}
          >
            <LogIn size={16} />
            <span>Sign In to Workstation</span>
            <span className="icon-circle"><ArrowUpRight size={15} color="#FFFFFF" /></span>
          </button>

          <button onClick={() => handleLaunchApp("dashboard")} className="btn btn-secondary btn-lg">
            <span>Direct Guest Preview</span>
          </button>

          <a href="#market-research" className="btn btn-secondary btn-lg">
            <span>Explore Market Research & ROI</span>
          </a>
        </div>

        {/* Quick Entity Sign-In Switcher Strip */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          flexWrap: "wrap",
          justifyContent: "center",
          background: "var(--bg-surface)",
          border: "1px solid var(--border-medium)",
          borderRadius: "var(--radius-lg)",
          padding: "10px 14px",
          marginBottom: "40px",
          maxWidth: "100%",
          boxShadow: "var(--shadow-subtle)"
        }}>
          <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            1-Click Entity Login:
          </span>

          <button
            id="quick-login-trainee-pill"
            onClick={() => handleLogin("trainee")}
            className="badge badge-blue"
            style={{ border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "5px", padding: "5px 11px", fontSize: "0.72rem", fontWeight: 700 }}
            title="Sign in directly as Trainee Officer (Officer Raghav Kumar)"
          >
            <GraduationCap size={12} />
            <span>Trainee Officer</span>
          </button>

          <button
            id="quick-login-trainer-pill"
            onClick={() => handleLogin("trainer")}
            className="badge badge-emerald"
            style={{ border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "5px", padding: "5px 11px", fontSize: "0.72rem", fontWeight: 700 }}
            title="Sign in directly as Trainer / Evaluator (Prof. Meera Kulkarni)"
          >
            <Users size={12} />
            <span>Trainer / Evaluator</span>
          </button>

          <button
            id="quick-login-admin-pill"
            onClick={() => handleLogin("admin")}
            className="badge badge-amber"
            style={{ border: "none", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: "5px", padding: "5px 11px", fontSize: "0.72rem", fontWeight: 700 }}
            title="Sign in directly as System Administrator (Dr. Arvind Rao)"
          >
            <ShieldCheck size={12} />
            <span>System Administrator</span>
          </button>
        </div>

        {/* Hardware-Style "Double-Bezel" Terminal Preview */}
        <div className="double-bezel-shell" style={{ width: "100%", maxWidth: "980px" }}>
          <div className="double-bezel-core" style={{ padding: "24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "16px", marginBottom: "20px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", minWidth: 0 }}>
                <div style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#10B981", flexShrink: 0 }} />
                <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  OPERATIONAL COMMAND CONSOLE • LIVE TELEMETRY
                </span>
                <span className="badge badge-slate" style={{ fontSize: "0.65rem" }}>
                  IMD STANDARD V4.2
                </span>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <span className="badge badge-emerald" style={{ fontSize: "0.68rem" }}>
                  ● Radar Engine: 60 FPS Sweep
                </span>
                <span className="badge badge-blue" style={{ fontSize: "0.68rem" }}>
                  ORS Index: 84% Ready
                </span>
              </div>
            </div>

            {/* Quick telemetry mock grid inside preview */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "16px", textAlign: "left" }}>
              <div style={{ padding: "16px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase" }}>ACTIVE SCENARIO THREAT</div>
                <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginTop: "4px" }}>Severe Thunderstorm Hook Echo</div>
                <div style={{ fontSize: "0.76rem", color: "var(--accent-rose)", marginTop: "2px" }}>Core Reflectivity: 66 dBZ Aloft (Hail Risk)</div>
              </div>

              <div style={{ padding: "16px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase" }}>IMD ROLE TRACK</div>
                <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginTop: "4px" }}>Nowcasting Forecaster (≤ 6 hrs)</div>
                <div style={{ fontSize: "0.76rem", color: "var(--accent-emerald)", marginTop: "2px" }}>12-Axis FRAC Competency Mapped</div>
              </div>

              <div style={{ padding: "16px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase" }}>TRAINING CURRICULUM</div>
                <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginTop: "4px" }}>22 Operational Micro-Modules</div>
                <div style={{ fontSize: "0.76rem", color: "var(--accent-primary)", marginTop: "2px" }}>15 Government-Verified Radar Quizzes</div>
              </div>
            </div>

            {/* Interactive bar to jump straight to specific sub-modules */}
            <div style={{ marginTop: "20px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "10px", borderTop: "1px solid var(--border-subtle)", paddingTop: "16px" }}>
              <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
                Jump directly into platform modules:
              </span>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button onClick={() => handleLaunchApp("radar")} className="btn btn-secondary btn-sm">
                  <Radio size={13} color="var(--accent-primary)" />
                  <span>DWR Simulator</span>
                </button>
                <button onClick={() => handleLaunchApp("competency")} className="btn btn-secondary btn-sm">
                  <Target size={13} color="var(--accent-emerald)" />
                  <span>FRAC Radar Chart</span>
                </button>
                <button onClick={() => handleLaunchApp("quiz")} className="btn btn-secondary btn-sm">
                  <Award size={13} color="var(--accent-amber)" />
                  <span>15 IMD Quizzes</span>
                </button>
                <button onClick={() => handleLaunchApp("opportunities")} className="btn btn-secondary btn-sm">
                  <Building2 size={13} color="#8B5CF6" />
                  <span>Government Schemes</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Market Sizing (TAM / SAM / SOM) Bento Grid */}
      <section id="market-research" style={{ maxWidth: "1140px", margin: "0 auto", padding: "60px 24px", width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <span className="badge badge-blue" style={{ marginBottom: "8px" }}>MARKET RESEARCH & SIZING</span>
          <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.025em" }}>
            Total Addressable Opportunity (TAM / SAM / SOM)
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", maxWidth: "600px", margin: "6px auto 0" }}>
            Comprehensive market evaluation of the public sector meteorological and technical earth sciences training landscape.
          </p>
        </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px" }}>
          
          {/* TAM */}
          <div className="card-premium" style={{ padding: "28px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <span className="badge badge-slate" style={{ marginBottom: "12px" }}>TAM • GLOBAL & DOMESTIC</span>
              <div style={{ fontSize: "2.2rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                {MARKET_SIZING.tam.usd}
              </div>
              <div className="mono" style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-primary)", marginTop: "2px" }}>
                {MARKET_SIZING.tam.inr}
              </div>
              <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginTop: "14px" }}>
                {MARKET_SIZING.tam.title}
              </div>
              <p style={{ fontSize: "0.825rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: "1.5" }}>
                {MARKET_SIZING.tam.desc}
              </p>
            </div>
            <div style={{ marginTop: "20px", paddingTop: "14px", borderTop: "1px solid var(--border-subtle)", fontSize: "0.75rem", color: "var(--text-muted)" }}>
              Includes civil protection agencies, state disaster boards, aviation authorities & defense weather wings.
            </div>
          </div>

          {/* SAM */}
          <div className="card-premium" style={{ padding: "28px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <span className="badge badge-emerald" style={{ marginBottom: "12px" }}>SAM • 28% PUBLIC SECTOR BASE</span>
              <div style={{ fontSize: "2.2rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                {MARKET_SIZING.sam.usd}
              </div>
              <div className="mono" style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-emerald)", marginTop: "2px" }}>
                {MARKET_SIZING.sam.inr}
              </div>
              <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginTop: "14px" }}>
                {MARKET_SIZING.sam.title}
              </div>
              <p style={{ fontSize: "0.825rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: "1.5" }}>
                {MARKET_SIZING.sam.desc}
              </p>
            </div>
            <div style={{ marginTop: "20px", paddingTop: "14px", borderTop: "1px solid var(--border-subtle)", fontSize: "0.75rem", color: "var(--text-muted)" }}>
              Direct addressable base under Ministry of Earth Sciences (MoES), IMD, and airport meteorological offices.
            </div>
          </div>

          {/* SOM */}
          <div className="card-premium" style={{ padding: "28px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <span className="badge badge-amber" style={{ marginBottom: "12px" }}>SOM • 4% TARGET CAPTURE</span>
              <div style={{ fontSize: "2.2rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                {MARKET_SIZING.som.usd}
              </div>
              <div className="mono" style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-amber)", marginTop: "2px" }}>
                {MARKET_SIZING.som.inr}
              </div>
              <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginTop: "14px" }}>
                {MARKET_SIZING.som.title}
              </div>
              <p style={{ fontSize: "0.825rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: "1.5" }}>
                {MARKET_SIZING.som.desc}
              </p>
            </div>
            <div style={{ marginTop: "20px", paddingTop: "14px", borderTop: "1px solid var(--border-subtle)", fontSize: "0.75rem", color: "var(--text-muted)" }}>
              Early-adopter civil aviation hubs, coastal storm centers, and state university Earth Science departments.
            </div>
          </div>

        </div>
      </section>

      {/* 4. Pilot Hypotheses & Target KPIs */}
      <section id="pilot-targets" style={{ maxWidth: "1140px", margin: "0 auto", padding: "40px 24px", width: "100%" }}>
        <div className="card-premium" style={{ padding: "32px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px", marginBottom: "16px" }}>
            <div>
              <span className="badge badge-amber" style={{ marginBottom: "6px" }}>HYPOTHESIS-BACKED PILOT METRICS</span>
              <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)" }}>
                Proposed Pilot Target KPIs & Hypotheses
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "2px" }}>
                Target operational efficiency outcomes to be validated during deployment field trials.
              </p>
            </div>
            <span className="badge badge-slate">PILOT EVALUATION FRAMEWORK</span>
          </div>

          {/* Strict Compliance Warning Box */}
          <div className="compliance-banner" style={{ marginBottom: "20px" }}>
            <AlertCircle size={18} color="var(--accent-amber)" style={{ flexShrink: 0, marginTop: "2px" }} />
            <span>{PILOT_COMPLIANCE_DISCLAIMER}</span>
          </div>

          {/* Table */}
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.825rem" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border-subtle)", color: "var(--text-muted)", textAlign: "left" }}>
                  <th style={{ padding: "12px 14px", fontWeight: 600 }}>OPERATIONAL METRIC</th>
                  <th style={{ padding: "12px 14px", fontWeight: 600 }}>CURRENT BASELINE</th>
                  <th style={{ padding: "12px 14px", fontWeight: 600 }}>PROPOSED TARGET</th>
                  <th style={{ padding: "12px 14px", fontWeight: 600 }}>IMPACT DELTA</th>
                  <th style={{ padding: "12px 14px", fontWeight: 600 }}>STATUS TAG</th>
                </tr>
              </thead>
              <tbody>
                {PILOT_TARGET_KPIS.map((item, idx) => (
                  <tr 
                    key={idx} 
                    style={{ 
                      borderBottom: "1px solid var(--border-subtle)",
                      background: idx % 2 === 0 ? "var(--bg-card-subtle)" : "transparent"
                    }}
                  >
                    <td style={{ padding: "14px" }}>
                      <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>{item.metric}</div>
                      <div style={{ fontSize: "0.74rem", color: "var(--text-secondary)", marginTop: "2px" }}>{item.description}</div>
                    </td>
                    <td className="mono" style={{ padding: "14px", color: "var(--text-muted)" }}>
                      {item.baseline}
                    </td>
                    <td className="mono" style={{ padding: "14px", fontWeight: 700, color: "var(--text-primary)" }}>
                      {item.target}
                    </td>
                    <td className="mono" style={{ padding: "14px", fontWeight: 800, color: item.delta.includes("-") ? "var(--accent-emerald)" : "var(--accent-primary)" }}>
                      {item.delta}
                    </td>
                    <td style={{ padding: "14px" }}>
                      <span className={item.status.includes("Target") ? "badge badge-emerald" : "badge badge-blue"}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Interactive ROI & Downtime Cost Simulator */}
      <section id="roi-simulator" style={{ maxWidth: "1140px", margin: "0 auto", padding: "40px 24px", width: "100%" }}>
        <div className="card-premium" style={{ padding: "32px" }}>
          <div style={{ marginBottom: "24px" }}>
            <span className="badge badge-emerald" style={{ marginBottom: "6px" }}>ECONOMIC IMPACT MODEL</span>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)" }}>
              Operational ROI & Radar Downtime Cost Calculator
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "2px" }}>
              Simulate annual financial cost avoidance resulting from targeted -35% radar maintenance downtime reductions.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "28px" }}>
            {/* Sliders Column */}
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", marginBottom: "6px" }}>
                  <span style={{ color: "var(--text-secondary)" }}>Operational Doppler Radars (Stations)</span>
                  <span className="mono" style={{ fontWeight: 700, color: "var(--accent-primary)" }}>{numStations} Stations</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={numStations}
                  onChange={(e) => setNumStations(Number(e.target.value))}
                  style={{ width: "100%", accentColor: "var(--accent-primary)", cursor: "pointer" }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "4px" }}>
                  <span>10 (Regional)</span>
                  <span>45 (Active IMD Stations)</span>
                  <span>100 (Mission Mausam Expansion)</span>
                </div>
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", marginBottom: "6px" }}>
                  <span style={{ color: "var(--text-secondary)" }}>Hourly Radar Downtime Impact</span>
                  <span className="mono" style={{ fontWeight: 700, color: "var(--accent-amber)" }}>₹{hourlyDowntimeCost.toLocaleString()} / hr</span>
                </div>
                <input
                  type="range"
                  min="10000"
                  max="60000"
                  step="2000"
                  value={hourlyDowntimeCost}
                  onChange={(e) => setHourlyDowntimeCost(Number(e.target.value))}
                  style={{ width: "100%", accentColor: "var(--accent-amber)", cursor: "pointer" }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "4px" }}>
                  <span>₹10,000</span>
                  <span>₹28,000 (Aviation / Met Sector Avg)</span>
                  <span>₹60,000</span>
                </div>
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", marginBottom: "6px" }}>
                  <span style={{ color: "var(--text-secondary)" }}>Annual Trainee Cohort Capacity</span>
                  <span className="mono" style={{ fontWeight: 700, color: "var(--accent-emerald)" }}>{cohortSize} Officers</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1000"
                  step="25"
                  value={cohortSize}
                  onChange={(e) => setCohortSize(Number(e.target.value))}
                  style={{ width: "100%", accentColor: "var(--accent-emerald)", cursor: "pointer" }}
                />
              </div>
            </div>

            {/* Calculations Result Box */}
            <div style={{
              background: "var(--bg-card-inset)",
              border: "1px solid var(--border-medium)",
              borderRadius: "var(--radius-lg)",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}>
              <div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  ESTIMATED ANNUAL DOWNTIME SAVINGS
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginTop: "8px" }}>
                  <span className="mono" style={{ fontSize: "2.3rem", fontWeight: 800, color: "var(--accent-emerald)" }}>
                    ₹{annualSavingsCrores} Cr
                  </span>
                  <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                    (~{totalAnnualHoursSaved.toLocaleString()} hours saved)
                  </span>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))", gap: "12px", margin: "20px 0" }}>
                <div style={{ padding: "12px", background: "var(--bg-surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Upskilling Lead Time</div>
                  <div className="mono" style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-primary)", marginTop: "2px" }}>
                    -2.5 Months
                  </div>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>6 mo ➔ 3.5 mo ready</div>
                </div>

                <div style={{ padding: "12px", background: "var(--bg-surface)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Projected ROI Ratio</div>
                  <div className="mono" style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-amber)", marginTop: "2px" }}>
                    {estimatedRoiMultiplier}x Return
                  </div>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>Public sector value</div>
                </div>
              </div>

              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", lineHeight: "1.4" }}>
                *Calculation is based on the proposed hypothesis of a -35% reduction in unplanned station downtime (63 hrs/yr/station) via preventive calibration drills.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Competitor Landscape Differentiation Matrix */}
      <section id="differentiation" style={{ maxWidth: "1140px", margin: "0 auto", padding: "40px 24px", width: "100%" }}>
        <div className="card-premium" style={{ padding: "32px" }}>
          <div style={{ marginBottom: "20px" }}>
            <span className="badge badge-blue" style={{ marginBottom: "6px" }}>CORE DIFFERENTIATION</span>
            <h2 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)" }}>
              Platform Positioning vs. Traditional Systems
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", marginTop: "2px" }}>
              Why Capacity Connect is distinct: "From Learning Content to Operational Readiness".
            </p>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.825rem" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border-subtle)", color: "var(--text-muted)", textAlign: "left" }}>
                  <th style={{ padding: "12px 14px", fontWeight: 600 }}>CAPABILITY / VECTOR</th>
                  <th style={{ padding: "12px 14px", fontWeight: 600 }}>TRADITIONAL LMS (MOODLE / CANVAS)</th>
                  <th style={{ padding: "12px 14px", fontWeight: 600 }}>GENERIC GOVT PLATFORMS (iGOT)</th>
                  <th style={{ padding: "12px 14px", fontWeight: 700, color: "var(--accent-primary)" }}>CAPACITY CONNECT</th>
                </tr>
              </thead>
              <tbody>
                {COMPETITOR_MATRIX.map((row, idx) => (
                  <tr 
                    key={idx} 
                    style={{ 
                      borderBottom: "1px solid var(--border-subtle)",
                      background: idx % 2 === 0 ? "var(--bg-card-subtle)" : "transparent"
                    }}
                  >
                    <td style={{ padding: "14px", fontWeight: 600, color: "var(--text-primary)" }}>
                      {row.feature}
                    </td>
                    <td style={{ padding: "14px", color: "var(--text-secondary)" }}>
                      {row.moodle}
                    </td>
                    <td style={{ padding: "14px", color: "var(--text-secondary)" }}>
                      {row.igot}
                    </td>
                    <td style={{ padding: "14px", fontWeight: 600, color: "var(--accent-primary)", background: "var(--accent-primary-subtle)" }}>
                      {row.capacityConnect}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. National Policy & Funding Alignment */}
      <section style={{ maxWidth: "1140px", margin: "0 auto", padding: "40px 24px", width: "100%" }}>
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <span className="badge badge-emerald" style={{ marginBottom: "8px" }}>STRATEGIC POLICY INTEGRATION</span>
          <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text-primary)" }}>
            Alignment with National Weather & Capacity Frameworks
          </h2>
        </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px" }}>
          {NATIONAL_INITIATIVES.map((item, idx) => (
            <div key={idx} className="card-premium" style={{ padding: "24px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                <span className="badge badge-blue">{item.badge}</span>
                <span className="mono" style={{ fontSize: "0.78rem", color: "var(--accent-amber)" }}>{item.funding}</span>
              </div>
              <div style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)", marginTop: "6px" }}>
                {item.title}
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--accent-primary)", margin: "2px 0 10px" }}>
                {item.ministry}
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: "1.5" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Security & Architecture Badges */}
      <section id="security" style={{ maxWidth: "1140px", margin: "0 auto", padding: "40px 24px 80px", width: "100%" }}>
        <div className="card-premium" style={{ padding: "32px", textAlign: "center" }}>
          <span className="badge badge-slate" style={{ marginBottom: "12px" }}>SECURITY & GOVERNANCE ASSURANCE</span>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--text-primary)", marginBottom: "12px" }}>
            Built to Strict National Digital Governance Standards
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", maxWidth: "680px", margin: "0 auto 28px" }}>
            Engineered for high data confidentiality, offline reliability at remote radar posts, and REST API compatibility.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "16px", textAlign: "left" }}>
            <div style={{ padding: "16px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
              <ShieldCheck size={20} color="var(--accent-primary)" style={{ marginBottom: "8px" }} />
              <div style={{ fontWeight: 700, fontSize: "0.85rem", color: "var(--text-primary)" }}>STQC Guidelines</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "4px" }}>OWASP Top 10 API Security standard compliance readiness.</div>
            </div>

            <div style={{ padding: "16px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
              <Cloud size={20} color="var(--accent-emerald)" style={{ marginBottom: "8px" }} />
              <div style={{ fontWeight: 700, fontSize: "0.85rem", color: "var(--text-primary)" }}>MeghRaj Cloud Hostable</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "4px" }}>Containerized microservices designed for GI Cloud hosting.</div>
            </div>

            <div style={{ padding: "16px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
              <Lock size={20} color="var(--accent-amber)" style={{ marginBottom: "8px" }} />
              <div style={{ fontWeight: 700, fontSize: "0.85rem", color: "var(--text-primary)" }}>CIA Security Model</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "4px" }}>AES-256 rest, TLS 1.3 transit, RBAC role enforcement.</div>
            </div>

            <div style={{ padding: "16px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
              <Server size={20} color="#8B5CF6" style={{ marginBottom: "8px" }} />
              <div style={{ fontWeight: 700, fontSize: "0.85rem", color: "var(--text-primary)" }}>OAuth 2.0 API Gateway</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "4px" }}>RFC 6749 compliant schemas ready for authorized iGOT exchange.</div>
            </div>
          </div>

          {/* Big CTA inside bottom card */}
          <div style={{ marginTop: "36px", paddingTop: "24px", borderTop: "1px solid var(--border-subtle)", display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "16px" }}>
            <span style={{ fontSize: "0.95rem", color: "var(--text-primary)", fontWeight: 600 }}>
              Ready to experience hands-on meteorological capacity building?
            </span>
            <button onClick={() => handleLaunchApp("dashboard")} className="btn btn-primary btn-lg">
              <span>Launch Operational Workstation</span>
              <span className="icon-circle"><ArrowUpRight size={15} color="#FFFFFF" /></span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid var(--border-subtle)",
        background: "var(--bg-surface)",
        padding: "32px 24px",
        fontSize: "0.78rem",
        color: "var(--text-muted)",
        textAlign: "center"
      }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px", flexWrap: "wrap" }}>
            <img
              src="/logo.png"
              alt="Capacity Connect Logo"
              style={{ width: "22px", height: "22px", borderRadius: "50%", objectFit: "cover", flexShrink: 0 }}
            />
            <span>
              <strong style={{ color: "var(--text-primary)" }}>Capacity Connect</strong> — Specialized Competency-Oriented Operational Learning Platform for Earth Sciences & Meteorological Services.
            </span>
          </div>
          <div style={{ color: "var(--text-muted)", fontSize: "0.72rem", lineHeight: "1.5" }}>
            *Points earned are strictly categorized as XP / Learning Points (not civil service promotion credits). Percentage metrics (-35% downtime, +18% forecast accuracy) represent proposed pilot targets/hypotheses to be validated during field trials.
          </div>
          <div style={{ color: "var(--text-muted)", fontSize: "0.72rem" }}>
            Official Source Citations: India Meteorological Department (IMD) Standard Operating Procedures & WMO Guidelines.
          </div>
        </div>
      </footer>

    </div>
  );
};
