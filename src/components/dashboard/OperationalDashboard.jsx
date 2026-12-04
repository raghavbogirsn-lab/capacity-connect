import React, { useEffect, useRef } from "react";
import { useApp } from "../../context/AppContext";
import { IMD_ROLE_TRACKS } from "../../data/competencyData";
import {
  Radio,
  Target,
  Award,
  BookOpen,
  Building2,
  Flame,
  Clock,
  ArrowRight,
  AlertTriangle,
  CheckCircle,
  Calendar,
  ChevronRight
} from "lucide-react";

export const OperationalDashboard = () => {
  const {
    currentUser,
    setActiveTab,
    selectedRoleTrackId,
    setSelectedRoleTrackId,
    currentRoleTrack,
    readinessScore,
    vectorRatios,
    xp,
    streakDays,
    currentLevel,
    completedModules,
    modulesList,
    addToast
  } = useApp();

  const miniCanvasRef = useRef(null);
  const sweepAngleRef = useRef(0);
  const totalModules = modulesList?.length || 22;
  const syllabusPercent = Math.min(100, Math.round((completedModules.length / totalModules) * 100));

  // 60 FPS Mini Radar Canvas Sweep Animation
  useEffect(() => {
    const canvas = miniCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    const size = canvas.width;
    const center = size / 2;
    const r = center - 8;

    const render = () => {
      ctx.fillStyle = "#080D1A";
      ctx.fillRect(0, 0, size, size);

      // Range rings
      ctx.strokeStyle = "rgba(59, 130, 246, 0.22)";
      ctx.lineWidth = 1;
      [0.33, 0.66, 1].forEach((step) => {
        ctx.beginPath();
        ctx.arc(center, center, r * step, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Crosshairs
      ctx.beginPath();
      ctx.moveTo(center, 8);
      ctx.lineTo(center, size - 8);
      ctx.moveTo(8, center);
      ctx.lineTo(size - 8, center);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.stroke();

      // Simulated severe storm convective core
      const grad = ctx.createRadialGradient(center + 28, center - 24, 2, center + 28, center - 24, 30);
      grad.addColorStop(0, "rgba(244, 63, 94, 0.92)");
      grad.addColorStop(0.5, "rgba(245, 158, 11, 0.72)");
      grad.addColorStop(1, "rgba(16, 185, 129, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(center + 28, center - 24, 30, 0, Math.PI * 2);
      ctx.fill();

      // Rotating sweep line
      sweepAngleRef.current = (sweepAngleRef.current + 1.8) % 360;
      const rad = (sweepAngleRef.current * Math.PI) / 180;
      const sx = center + r * Math.sin(rad);
      const sy = center - r * Math.cos(rad);

      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.lineTo(sx, sy);
      ctx.strokeStyle = "#38BDF8";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Center pedestal
      ctx.fillStyle = "#38BDF8";
      ctx.beginPath();
      ctx.arc(center, center, 3, 0, Math.PI * 2);
      ctx.fill();

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      {/* Clean Page Header */}
      <div
        className="card-premium"
        style={{
          padding: "28px 32px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px"
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
            <span className="badge badge-emerald">
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "var(--accent-emerald)"
                }}
              />
              DUTY ROSTER ACTIVE
            </span>
            <span className="mono" style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>
              {currentUser?.cadreId || "IMD-TR-2026-884"}
            </span>
          </div>

          <h1
            style={{
              fontSize: "1.65rem",
              fontWeight: 800,
              color: "var(--text-primary)",
              letterSpacing: "-0.025em",
              lineHeight: 1.2
            }}
          >
            Command &amp; Readiness Center
          </h1>

          <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", marginTop: "6px" }}>
            {currentUser?.name || "Officer Raghav Kumar"} &nbsp;•&nbsp; {currentRoleTrack.division}
          </p>
        </div>

        {/* Active IMD Operational Track Selector */}
        <div style={{ flex: "0 1 280px", width: "100%", maxWidth: "100%" }}>
          <label
            htmlFor="operational-track-select"
            style={{
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              display: "block",
              marginBottom: "6px"
            }}
          >
            Operational Track
          </label>
          <select
            id="operational-track-select"
            value={selectedRoleTrackId}
            onChange={(e) => {
              setSelectedRoleTrackId(e.target.value);
              addToast(
                "Operational Benchmark Switched",
                `Target thresholds calibrated for ${e.target.options[e.target.selectedIndex].text}`,
                "info"
              );
            }}
            style={{
              width: "100%",
              padding: "10px 14px",
              fontSize: "0.84rem",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            {IMD_ROLE_TRACKS.map((track) => (
              <option key={track.id} value={track.id}>
                {track.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Top 4 Balanced KPI Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 210px), 1fr))",
          gap: "16px"
        }}
      >
        {/* Card 1: Readiness Index */}
        <div className="card-premium" style={{ padding: "22px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Readiness Index
            </span>
            <span className="badge badge-emerald">FRAC</span>
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
              <span
                className="mono"
                style={{
                  fontSize: "2.1rem",
                  fontWeight: 800,
                  lineHeight: 1,
                  color: readinessScore >= 75 ? "var(--accent-emerald)" : "var(--accent-primary)"
                }}
              >
                {readinessScore}%
              </span>
              <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>ORS</span>
            </div>
            <div style={{ height: "5px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-full)", marginTop: "12px", overflow: "hidden" }}>
              <div
                style={{
                  width: `${Math.min(100, readinessScore)}%`,
                  height: "100%",
                  background: readinessScore >= 75 ? "var(--accent-emerald)" : "var(--accent-primary)",
                  borderRadius: "var(--radius-full)",
                  transition: "width 0.4s ease"
                }}
              />
            </div>
          </div>

          <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>
            Domain {Math.round(vectorRatios.domain)}% • Func {Math.round(vectorRatios.functional)}% • Behav {Math.round(vectorRatios.behavioural)}%
          </div>
        </div>

        {/* Card 2: Rank & XP */}
        <div className="card-premium" style={{ padding: "22px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Officer Rank
            </span>
            <span className="badge badge-blue">LEVEL {currentLevel.level}</span>
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
              <span className="mono" style={{ fontSize: "2.1rem", fontWeight: 800, lineHeight: 1, color: "var(--text-primary)" }}>
                {xp}
              </span>
              <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>XP</span>
            </div>
            <div style={{ fontSize: "0.78rem", color: currentLevel.color, fontWeight: 600, marginTop: "10px" }}>
              {currentLevel.name}
            </div>
          </div>

          <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>
            {currentLevel.statusText}
          </div>
        </div>

        {/* Card 3: Discipline Streak */}
        <div className="card-premium" style={{ padding: "22px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Discipline Streak
            </span>
            <Flame size={17} color="var(--accent-amber)" />
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
              <span className="mono" style={{ fontSize: "2.1rem", fontWeight: 800, lineHeight: 1, color: "var(--accent-amber)" }}>
                {streakDays}
              </span>
              <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Days</span>
            </div>
            <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", fontWeight: 500, marginTop: "10px" }}>
              Active Duty Cadence
            </div>
          </div>

          <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>
            Consecutive operational sessions
          </div>
        </div>

        {/* Card 4: Course Syllabus */}
        <div className="card-premium" style={{ padding: "22px 24px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Course Syllabus
            </span>
            <BookOpen size={17} color="var(--accent-primary)" />
          </div>

          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
              <span className="mono" style={{ fontSize: "2.1rem", fontWeight: 800, lineHeight: 1, color: "var(--text-primary)" }}>
                {completedModules.length}
              </span>
              <span className="mono" style={{ fontSize: "0.95rem", color: "var(--text-muted)" }}>
                / {totalModules}
              </span>
            </div>
            <div style={{ height: "5px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-full)", marginTop: "12px", overflow: "hidden" }}>
              <div
                style={{
                  width: `${syllabusPercent}%`,
                  height: "100%",
                  background: "var(--accent-primary)",
                  borderRadius: "var(--radius-full)",
                  transition: "width 0.4s ease"
                }}
              />
            </div>
          </div>

          <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>
            +50 XP per completed module
          </div>
        </div>
      </div>

      {/* Live Operational Alerts & Mini Radar Scan */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
          gap: "20px"
        }}
      >
        {/* Active Weather Hazards & Nowcasts */}
        <div className="card-premium" style={{ padding: "26px 28px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <AlertTriangle size={18} color="var(--accent-rose)" />
              <h3 style={{ fontSize: "1.02rem", fontWeight: 700, color: "var(--text-primary)" }}>
                Operational Weather Bulletins
              </h3>
            </div>
            <span className="badge badge-rose">RED NOWCAST</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {/* Alert 1 */}
            <div
              style={{
                padding: "16px 18px",
                background: "var(--bg-card-inset)",
                border: "1px solid var(--border-subtle)",
                borderLeft: "3px solid var(--accent-rose)",
                borderRadius: "var(--radius-md)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                <strong style={{ fontSize: "0.88rem", color: "var(--text-primary)" }}>
                  Sector 4 Severe Supercell Convective Cell
                </strong>
                <span className="mono" style={{ fontSize: "0.72rem", color: "var(--accent-rose)", fontWeight: 600 }}>
                  Valid ≤ 3h
                </span>
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: "1.55" }}>
                Radar PPI-Z indicates 66 dBZ hail core penetrating 11 km AGL with hook echo on SW flank. 80+ km/h squalls expected.
              </p>
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "12px" }}>
                <button
                  type="button"
                  onClick={() => setActiveTab("radar")}
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: "0.74rem" }}
                >
                  <span>Inspect in Radar</span>
                  <ChevronRight size={13} />
                </button>
              </div>
            </div>

            {/* Alert 2 */}
            <div
              style={{
                padding: "16px 18px",
                background: "var(--bg-card-inset)",
                border: "1px solid var(--border-subtle)",
                borderLeft: "3px solid var(--accent-amber)",
                borderRadius: "var(--radius-md)"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                <strong style={{ fontSize: "0.88rem", color: "var(--text-primary)" }}>
                  East Coast Cyclone Landfall Surveillance
                </strong>
                <span className="mono" style={{ fontSize: "0.72rem", color: "var(--accent-amber)", fontWeight: 600 }}>
                  Range 180 km
                </span>
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "6px", lineHeight: "1.55" }}>
                Very Severe Cyclonic Storm (VSCS) double eyewall replacement cycle underway. Landfall ETA: 19:15 IST.
              </p>
            </div>
          </div>
        </div>

        {/* Mini Radar Telemetry & Scope */}
        <div className="card-premium" style={{ padding: "26px 28px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Radio size={18} color="var(--accent-primary)" />
              <h3 style={{ fontSize: "1.02rem", fontWeight: 700, color: "var(--text-primary)" }}>
                Doppler Radar Quick-Scan
              </h3>
            </div>
            <span className="badge badge-emerald">60 FPS LIVE</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
            <div style={{ position: "relative", width: "144px", height: "144px", flexShrink: 0 }}>
              <canvas
                ref={miniCanvasRef}
                width={144}
                height={144}
                style={{
                  borderRadius: "50%",
                  border: "1px solid var(--border-medium)",
                  boxShadow: "0 0 20px rgba(59, 130, 246, 0.16)"
                }}
              />
            </div>

            <div style={{ flex: 1, minWidth: "180px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "var(--text-primary)" }}>
                Delhi NCR DWR (S-Band)
              </div>
              <div className="mono" style={{ fontSize: "0.75rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                Elev: 1.5° &nbsp;•&nbsp; Ring: 250 km &nbsp;•&nbsp; PPI-Z
              </div>
              <div
                style={{
                  marginTop: "4px",
                  padding: "8px 12px",
                  borderRadius: "var(--radius-sm)",
                  background: "var(--accent-rose-subtle)",
                  border: "1px solid var(--accent-rose-border)",
                  fontSize: "0.76rem",
                  color: "var(--accent-rose)",
                  fontWeight: 600
                }}
              >
                Hazardous echo at Azimuth 235° / 45 km
              </div>
            </div>
          </div>

          <div
            style={{
              paddingTop: "16px",
              borderTop: "1px solid var(--border-subtle)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
              flexWrap: "wrap"
            }}
          >
            <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>
              Multi-product radar with RHI cross-cuts
            </span>
            <button type="button" onClick={() => setActiveTab("radar")} className="btn btn-primary btn-sm">
              <span>Open 360° Simulator</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Daily Duty Checklist & Quick Launch Modules */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))",
          gap: "20px"
        }}
      >
        {/* Duty Checklist */}
        <div className="card-premium" style={{ padding: "26px 28px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <Calendar size={18} color="var(--accent-emerald)" />
              <h3 style={{ fontSize: "1.02rem", fontWeight: 700, color: "var(--text-primary)" }}>
                Operational Duty Checklist
              </h3>
            </div>
            <span className="badge badge-emerald">2 / 4 DONE</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "12px 14px",
                background: "var(--bg-card-inset)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-md)",
                fontSize: "0.82rem"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--accent-emerald)", minWidth: 0 }}>
                <CheckCircle size={16} style={{ flexShrink: 0 }} />
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  M05: Radar Products &amp; Interpretation
                </span>
              </div>
              <span className="badge badge-slate">+50 XP</span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "12px 14px",
                background: "var(--bg-card-inset)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-md)",
                fontSize: "0.82rem"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-primary)", minWidth: 0 }}>
                <Clock size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  Severe Thunderstorm Decision Scenario
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("radar")}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: "0.72rem", padding: "5px 11px", whiteSpace: "nowrap" }}
              >
                Launch
              </button>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "12px 14px",
                background: "var(--bg-card-inset)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-md)",
                fontSize: "0.82rem"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-primary)", minWidth: 0 }}>
                <Clock size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  15-Question IMD DWR Assessment
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("quiz")}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: "0.72rem", padding: "5px 11px", whiteSpace: "nowrap" }}
              >
                Start Quiz
              </button>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                padding: "12px 14px",
                background: "var(--bg-card-inset)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-md)",
                fontSize: "0.82rem"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-primary)", minWidth: 0 }}>
                <Clock size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  Review Central Schemes (PMKVY / NATS)
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("opportunities")}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: "0.72rem", padding: "5px 11px", whiteSpace: "nowrap" }}
              >
                Open Hub
              </button>
            </div>
          </div>
        </div>

        {/* Quick Launch Suite Tiles */}
        <div className="card-premium" style={{ padding: "26px 28px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <h3 style={{ fontSize: "1.02rem", fontWeight: 700, color: "var(--text-primary)" }}>
            Quick Launch Modules
          </h3>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 155px), 1fr))", gap: "14px", flex: 1 }}>
            <button
              type="button"
              onClick={() => setActiveTab("competency")}
              className="card-premium"
              style={{
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "12px",
                textAlign: "left",
                cursor: "pointer"
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "var(--accent-emerald-subtle)",
                  border: "1px solid var(--accent-emerald-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Target size={18} color="var(--accent-emerald)" />
              </div>
              <div>
                <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--text-primary)" }}>FRAC Radar</div>
                <div style={{ fontSize: "0.74rem", color: "var(--text-muted)", marginTop: "2px" }}>12-axis spider chart</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("radar")}
              className="card-premium"
              style={{
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "12px",
                textAlign: "left",
                cursor: "pointer"
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "var(--accent-primary-subtle)",
                  border: "1px solid var(--accent-primary-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Radio size={18} color="var(--accent-primary)" />
              </div>
              <div>
                <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--text-primary)" }}>DWR Simulator</div>
                <div style={{ fontSize: "0.74rem", color: "var(--text-muted)", marginTop: "2px" }}>5 products &amp; scenarios</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("quiz")}
              className="card-premium"
              style={{
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "12px",
                textAlign: "left",
                cursor: "pointer"
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "var(--accent-amber-subtle)",
                  border: "1px solid var(--accent-amber-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Award size={18} color="var(--accent-amber)" />
              </div>
              <div>
                <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--text-primary)" }}>15 IMD Quiz</div>
                <div style={{ fontSize: "0.74rem", color: "var(--text-muted)", marginTop: "2px" }}>Verified questions &amp; SOPs</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("opportunities")}
              className="card-premium"
              style={{
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "12px",
                textAlign: "left",
                cursor: "pointer"
              }}
            >
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "rgba(139, 92, 246, 0.12)",
                  border: "1px solid rgba(139, 92, 246, 0.28)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <Building2 size={18} color="#A78BFA" />
              </div>
              <div>
                <div style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--text-primary)" }}>Scheme Hub</div>
                <div style={{ fontSize: "0.74rem", color: "var(--text-muted)", marginTop: "2px" }}>PMKVY, NATS, PRIME</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
