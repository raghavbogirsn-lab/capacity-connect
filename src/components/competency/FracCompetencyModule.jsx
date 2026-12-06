import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { 
  IMD_ROLE_TRACKS, 
  COMPETENCY_METRICS, 
  FRAC_VECTORS, 
  COMPETENCY_REMEDIATION_MAP 
} from "../../data/competencyData";
import { 
  Target, 
  Sliders, 
  AlertTriangle, 
  Zap, 
  BookOpen, 
  FileText, 
  RotateCcw, 
  Sparkles, 
  ChevronRight,
  TrendingUp,
  Activity,
  Award
} from "lucide-react";

export const FracCompetencyModule = () => {
  const {
    selectedRoleTrackId,
    setSelectedRoleTrackId,
    currentRoleTrack,
    competencyScores,
    updateCompetencyScore,
    resetCompetencyScores,
    readinessScore,
    vectorRatios,
    userRole,
    setUserRole,
    setActiveTab,
    setActiveModal,
    setActiveModuleData,
    addToast
  } = useApp();

  // Hover state for interactive radar chart nodes
  const [hoveredNode, setHoveredNode] = useState(null);
  const [simulationMode, setSimulationMode] = useState(false);

  // Competency Keys in order
  const competencyKeys = Object.keys(COMPETENCY_METRICS);
  const totalAxes = competencyKeys.length; // 12

  // Polar coordinates calculations for 12-axis spider chart
  // Radius = 160px, Center = (200, 200)
  const centerX = 200;
  const centerY = 200;
  const maxRadius = 150;

  const getCoordinates = (valuePercent, axisIndex) => {
    const angle = (Math.PI * 2 / totalAxes) * axisIndex - Math.PI / 2;
    const r = (valuePercent / 100) * maxRadius;
    const x = centerX + r * Math.cos(angle);
    const y = centerY + r * Math.sin(angle);
    return { x, y, angle };
  };

  // Generate SVG polygon points for Target profile
  const targetPoints = competencyKeys.map((key, idx) => {
    const val = currentRoleTrack.targets[key] || 75;
    const coords = getCoordinates(val, idx);
    return `${coords.x},${coords.y}`;
  }).join(" ");

  // Generate SVG polygon points for User Current profile
  const userPoints = competencyKeys.map((key, idx) => {
    const val = competencyScores[key] || 50;
    const coords = getCoordinates(val, idx);
    return `${coords.x},${coords.y}`;
  }).join(" ");

  // Identify Deficit Zones (where User Score < Target - 20)
  const deficitZones = competencyKeys.map((key, idx) => {
    const userVal = competencyScores[key] || 0;
    const targetVal = currentRoleTrack.targets[key] || 70;
    const gap = targetVal - userVal;
    const isCritical = userVal < 50 || gap >= 20;

    return {
      key,
      meta: COMPETENCY_METRICS[key],
      userVal,
      targetVal,
      gap,
      isCritical,
      idx
    };
  }).filter((d) => d.gap > 0).sort((a, b) => b.gap - a.gap);

  const topGaps = deficitZones.slice(0, 3);

  // Days to operational readiness projection
  // Formula: remaining gap points / avg weekly velocity (12 pts/wk = 1.7 pts/day)
  const totalDeficitPoints = deficitZones.reduce((sum, d) => sum + d.gap, 0);
  const daysToReady = Math.max(7, Math.round(totalDeficitPoints / 1.8));

  // Quick Action to launch remediation
  const handleLaunchRemediation = (remediation) => {
    setActiveTab("modules");
    addToast(
      "Remediation Route Active",
      `Navigated to ${remediation.moduleTitle}. Complete this module to bridge the gap.`,
      "info"
    );
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Top Controls Header */}
      <div className="glass-panel" style={{
        padding: "20px 24px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "16px"
      }}>
        <div style={{ minWidth: 0, flex: "1 1 280px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <span className="badge badge-emerald">FRAC MODEL ALIGNED</span>
            <span className="badge badge-cyan">iGOT KARMAYOGI SCHEMA COMPATIBLE</span>
          </div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "4px" }}>
            AI Competency Gap & Interactive Radar Analytics
          </h1>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
            Real-time multi-vector mapping across Functional, Domain, and Behavioural operational competencies.
          </p>
        </div>

        {/* Role Track Selector */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: "12px", flexWrap: "wrap", width: "100%", maxWidth: "100%" }}>
          <div style={{ flex: "1 1 240px", minWidth: 0, maxWidth: "100%" }}>
            <label style={{ fontSize: "0.72rem", color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
              SELECT OPERATIONAL ROLE TRACK (7 IMD TRACKS)
            </label>
            <select
              value={selectedRoleTrackId}
              onChange={(e) => {
                setSelectedRoleTrackId(e.target.value);
                addToast("Role Benchmark Updated", `Target thresholds calibrated for ${e.target.options[e.target.selectedIndex].text}`, "info");
              }}
              style={{
                width: "100%",
                maxWidth: "100%",
                background: "var(--bg-card-inset)",
                color: "var(--text-primary)",
                border: "1px solid var(--border-medium)",
                borderRadius: "var(--radius-md)",
                padding: "8px 14px",
                fontSize: "0.85rem",
                fontWeight: 600,
                outline: "none",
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

          {/* Simulation Mode Toggle (For Trainers / Evaluators) */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <label style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginBottom: "4px" }}>
              TRAINER WHAT-IF MODE
            </label>
            <button
              onClick={() => {
                const nextMode = !simulationMode;
                setSimulationMode(nextMode);
                if (nextMode) setUserRole("trainer");
                addToast(
                  nextMode ? "Trainer Simulation Activated" : "Simulation Mode Disabled",
                  nextMode ? "Sliders unlocked. Tweak trainee scores to watch the radar chart & AI gap alerts react live." : "Standard view restored.",
                  "info"
                );
              }}
              className={simulationMode ? "btn btn-emerald btn-sm" : "btn btn-secondary btn-sm"}
            >
              <Sliders size={14} />
              <span>{simulationMode ? "Simulate: Active" : "Simulate Scores"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Radar Chart on Left, AI Gap Engine & Readiness Score on Right */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "24px" }}>
        
        {/* Left Card: Glassmorphic Spider Radar Canvas */}
        <div className="glass-panel" style={{ padding: "24px", position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Target size={18} color="var(--accent-primary)" />
                <h2 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  12-Axis Dual-Layer Polar Radar Chart
                </h2>
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                Benchmark: <span style={{ color: "var(--accent-cyan)" }}>{currentRoleTrack.name}</span>
              </div>
            </div>

            {/* Legend */}
            <div style={{ display: "flex", gap: "12px", fontSize: "0.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "12px", height: "12px", borderRadius: "3px", background: "rgba(22, 140, 131, 0.3)", border: "1px solid #168C83" }} />
                <span style={{ color: "var(--accent-cyan)" }}>Target Profile</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <div style={{ width: "12px", height: "12px", borderRadius: "3px", background: "rgba(85, 184, 154, 0.4)", border: "1px solid #55B89A" }} />
                <span style={{ color: "var(--accent-emerald)" }}>Assessed Skill</span>
              </div>
            </div>
          </div>

          {/* SVG Radar Chart */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", position: "relative" }}>
            <svg viewBox="0 0 400 400" style={{ width: "100%", maxWidth: "380px", height: "auto" }}>
              {/* Concentric Grid Circles (20%, 40%, 60%, 80%, 100%) */}
              {[0.2, 0.4, 0.6, 0.8, 1.0].map((level, i) => (
                <circle
                  key={i}
                  cx={centerX}
                  cy={centerY}
                  r={maxRadius * level}
                  fill="none"
                  stroke="rgba(22, 140, 131, 0.22)"
                  strokeDasharray={level === 1.0 ? "none" : "3,3"}
                  strokeWidth="1"
                />
              ))}

              {/* 12 Axis Lines and Labels */}
              {competencyKeys.map((key, idx) => {
                const angle = (Math.PI * 2 / totalAxes) * idx - Math.PI / 2;
                const endX = centerX + maxRadius * Math.cos(angle);
                const endY = centerY + maxRadius * Math.sin(angle);
                const labelX = centerX + (maxRadius + 22) * Math.cos(angle);
                const labelY = centerY + (maxRadius + 22) * Math.sin(angle);

                const isHovered = hoveredNode === key;
                const userVal = competencyScores[key] || 0;
                const targetVal = currentRoleTrack.targets[key] || 75;
                const isCritical = userVal < targetVal - 20;

                return (
                  <g key={key}>
                    <line
                      x1={centerX}
                      y1={centerY}
                      x2={endX}
                      y2={endY}
                      stroke={isCritical ? "rgba(239, 68, 68, 0.4)" : "rgba(255, 255, 255, 0.12)"}
                      strokeWidth="1"
                    />

                    {/* Outer Axis Node Touchpoint */}
                    <circle
                      cx={endX}
                      cy={endY}
                      r={isHovered ? 6 : 3}
                      fill={isCritical ? "#EF4444" : "#168C83"}
                      style={{ cursor: "pointer", transition: "all 0.2s" }}
                      onMouseEnter={() => setHoveredNode(key)}
                      onMouseLeave={() => setHoveredNode(null)}
                    />

                    {/* Numeric percentage label */}
                    <text
                      x={labelX}
                      y={labelY + 4}
                      fill={isHovered ? "#168C83" : isCritical ? "#F87171" : "var(--text-muted)"}
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                      textAnchor="middle"
                      fontWeight={isHovered ? 800 : 500}
                    >
                      {idx + 1}
                    </text>
                  </g>
                );
              })}

              {/* Critical Deficit Pulsing Highlight Slice */}
              {deficitZones.filter((d) => d.isCritical).map((d) => {
                const cUser = getCoordinates(d.userVal, d.idx);
                const cTarget = getCoordinates(d.targetVal, d.idx);
                return (
                  <g key={`crit_${d.key}`}>
                    <circle
                      cx={cUser.x}
                      cy={cUser.y}
                      r="9"
                      fill="rgba(239, 68, 68, 0.3)"
                      stroke="#EF4444"
                      strokeWidth="1.5"
                      className="deficit-zone-anim"
                    />
                  </g>
                );
              })}

              {/* Polygon 1: Target Profile */}
              <polygon
                points={targetPoints}
                fill="rgba(22, 140, 131, 0.12)"
                stroke="#168C83"
                strokeWidth="2"
                strokeDasharray="4,4"
              />

              {/* Polygon 2: Trainee Current Assessed Profile */}
              <polygon
                points={userPoints}
                fill="rgba(85, 184, 154, 0.25)"
                stroke="#55B89A"
                strokeWidth="2.5"
                style={{ transition: "all 0.35s ease" }}
              />

              {/* Interactive Vertices on User Polygon */}
              {competencyKeys.map((key, idx) => {
                const val = competencyScores[key] || 0;
                const coords = getCoordinates(val, idx);
                const isHovered = hoveredNode === key;

                return (
                  <circle
                    key={`node_${key}`}
                    cx={coords.x}
                    cy={coords.y}
                    r={isHovered ? 7 : 4}
                    fill={isHovered ? "#FFFFFF" : "#10B981"}
                    stroke="#04101E"
                    strokeWidth="2"
                    style={{ cursor: "pointer", transition: "all 0.2s ease" }}
                    onMouseEnter={() => setHoveredNode(key)}
                    onMouseLeave={() => setHoveredNode(null)}
                  />
                );
              })}
            </svg>
          </div>

          {/* Floating / Bottom Inspector for Hovered Node */}
          <div style={{
            marginTop: "16px",
            padding: "12px 14px",
            background: "var(--bg-card-subtle)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-md)",
            minHeight: "72px"
          }}>
            {hoveredNode ? (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontWeight: 700, fontSize: "0.85rem", color: "var(--accent-cyan)" }}>
                    {COMPETENCY_METRICS[hoveredNode].name}
                  </div>
                  <span className="badge badge-slate" style={{ fontSize: "0.68rem" }}>
                    {COMPETENCY_METRICS[hoveredNode].vector.toUpperCase()}
                  </span>
                </div>
                <div style={{ display: "flex", gap: "16px", marginTop: "4px", fontSize: "0.78rem" }}>
                  <div>
                    <span style={{ color: "var(--text-muted)" }}>Current: </span>
                    <strong className="mono" style={{ color: "#34D399" }}>{competencyScores[hoveredNode]}%</strong>
                  </div>
                  <div>
                    <span style={{ color: "var(--text-muted)" }}>Target: </span>
                    <strong className="mono" style={{ color: "#38BDF8" }}>{currentRoleTrack.targets[hoveredNode]}%</strong>
                  </div>
                  <div>
                    <span style={{ color: "var(--text-muted)" }}>Gap (Δ): </span>
                    <strong className="mono" style={{ color: (currentRoleTrack.targets[hoveredNode] - competencyScores[hoveredNode]) > 0 ? "#F87171" : "#34D399" }}>
                      {Math.max(0, currentRoleTrack.targets[hoveredNode] - competencyScores[hoveredNode])}%
                    </strong>
                  </div>
                </div>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: "4px" }}>
                  Source: {COMPETENCY_METRICS[hoveredNode].assessmentSource}
                </div>
              </div>
            ) : (
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textAlign: "center", paddingTop: "8px" }}>
                Hover over any radar vertex to inspect live skill metrics, benchmark gap, and verification source.
              </div>
            )}
          </div>

          {/* Trainer What-If Sliders (Shown when Simulation Mode is enabled) */}
          {simulationMode && (
            <div style={{
              marginTop: "16px",
              padding: "16px",
              background: "rgba(245, 158, 11, 0.05)",
              border: "1px solid rgba(245, 158, 11, 0.3)",
              borderRadius: "var(--radius-md)"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <div style={{ fontSize: "0.8rem", fontWeight: 700, color: "#FBBF24" }}>
                  TRAINER BENCHMARK & TRAINEE SKILL SLIDERS
                </div>
                <button onClick={resetCompetencyScores} className="btn btn-secondary btn-sm" style={{ fontSize: "0.7rem" }}>
                  <RotateCcw size={12} /> Reset Scores
                </button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", maxHeight: "180px", overflowY: "auto", paddingRight: "6px" }}>
                {competencyKeys.map((key) => (
                  <div key={key} style={{ fontSize: "0.75rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-secondary)" }}>
                      <span style={{ textOverflow: "ellipsis", overflow: "hidden", whiteSpace: "nowrap", maxWidth: "130px" }}>
                        {COMPETENCY_METRICS[key].name}
                      </span>
                      <span className="mono" style={{ fontWeight: 700, color: "var(--accent-cyan)" }}>
                        {competencyScores[key]}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={competencyScores[key]}
                      onChange={(e) => updateCompetencyScore(key, e.target.value)}
                      style={{ width: "100%", accentColor: "var(--accent-cyan)", cursor: "pointer" }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Operational Readiness Index & AI Remediation Feed */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          
          {/* Operational Readiness Score (ORS) Circular Dial & Projection */}
          <div className="glass-panel" style={{ padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <div style={{ fontSize: "0.825rem", fontWeight: 700, color: "var(--text-primary)" }}>
                OPERATIONAL READINESS SCORE (ORS)
              </div>
              <span className="badge badge-cyan">FRAC WEIGHTED</span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
              {/* Circular SVG Gauge */}
              <div style={{ position: "relative", width: "95px", height: "95px", flexShrink: 0 }}>
                <svg viewBox="0 0 100 100" style={{ width: "100%", height: "100%", transform: "rotate(-90deg)" }}>
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.08)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke={readinessScore >= 80 ? "#10B981" : readinessScore >= 60 ? "#06B6D4" : "#F59E0B"}
                    strokeWidth="8"
                    strokeDasharray={2 * Math.PI * 40}
                    strokeDashoffset={2 * Math.PI * 40 * (1 - readinessScore / 100)}
                    strokeLinecap="round"
                    style={{ transition: "stroke-dashoffset 0.6s ease" }}
                  />
                </svg>
                <div style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <span className="mono" style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--text-primary)" }}>
                    {readinessScore}%
                  </span>
                </div>
              </div>

              <div>
                <div style={{ fontSize: "0.95rem", fontWeight: 700, color: readinessScore >= 75 ? "#059669" : "#2563EB" }}>
                  {readinessScore >= 80 ? "Combat / Operational Ready" : readinessScore >= 60 ? "Supervised Operational State" : "Remediation Required"}
                </div>
                <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "2px", lineHeight: "1.35" }}>
                  Weighted index: Domain (45%) + Functional (35%) + Behavioural (20%).
                </p>

                {/* Predictive Career Projection */}
                <div style={{
                  marginTop: "8px",
                  padding: "6px 10px",
                  background: "var(--accent-primary-subtle)",
                  border: "1px solid var(--accent-primary-border)",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "0.72rem",
                  color: "var(--accent-primary)"
                }}>
                  <TrendingUp size={13} style={{ display: "inline", marginRight: "5px" }} />
                  Based on velocity (+12% XP/week), Trainee will achieve full operational readiness in ~<strong>{daysToReady} days</strong>.
                </div>
              </div>
            </div>

            {/* 3 FRAC Vectors Ratio Breakdown */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginTop: "16px" }}>
              <div style={{ padding: "8px", background: "rgba(255, 255, 255, 0.02)", borderRadius: "var(--radius-sm)" }}>
                <div style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>Domain (45%)</div>
                <div className="mono" style={{ fontSize: "0.95rem", fontWeight: 700, color: "#38BDF8" }}>
                  {Math.round(vectorRatios.domain)}%
                </div>
              </div>
              <div style={{ padding: "8px", background: "rgba(255, 255, 255, 0.02)", borderRadius: "var(--radius-sm)" }}>
                <div style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>Functional (35%)</div>
                <div className="mono" style={{ fontSize: "0.95rem", fontWeight: 700, color: "#34D399" }}>
                  {Math.round(vectorRatios.functional)}%
                </div>
              </div>
              <div style={{ padding: "8px", background: "rgba(255, 255, 255, 0.02)", borderRadius: "var(--radius-sm)" }}>
                <div style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>Behavioural (20%)</div>
                <div className="mono" style={{ fontSize: "0.95rem", fontWeight: 700, color: "#A78BFA" }}>
                  {Math.round(vectorRatios.behavioural)}%
                </div>
              </div>
            </div>
          </div>

          {/* AI Gap Analysis & Dynamic Remediation Engine */}
          <div className="glass-panel" style={{ padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Sparkles size={16} color="var(--accent-amber)" />
                  <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
                    Automated AI Remediation Pathways
                  </h3>
                </div>
                <p style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>
                  Algorithmic routing matching detected radar deficits to micro-learning modules.
                </p>
              </div>
              <span className="badge badge-amber">{topGaps.length} Critical Deficits</span>
            </div>

            {/* Gap Alert Cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {topGaps.map((gapItem) => {
                const remediation = COMPETENCY_REMEDIATION_MAP[gapItem.key];
                return (
                  <div
                    key={gapItem.key}
                    style={{
                      padding: "12px 14px",
                      background: "var(--bg-card-subtle)",
                      border: "1px solid rgba(239, 68, 68, 0.3)",
                      borderRadius: "var(--radius-md)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontSize: "0.825rem", fontWeight: 700, color: "#DC2626" }}>
                          {gapItem.meta.name}
                        </div>
                        <div className="mono" style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                          Current: {gapItem.userVal}% | Target: {gapItem.targetVal}% (Deficit: -{gapItem.gap}%)
                        </div>
                      </div>
                      <span className="badge badge-rose" style={{ fontSize: "0.62rem" }}>
                        DEFICIT ALERT
                      </span>
                    </div>

                    <p style={{ fontSize: "0.74rem", color: "var(--text-secondary)", lineHeight: "1.35" }}>
                      {remediation ? remediation.impactStatement : "Operational risk increases during severe weather events."}
                    </p>

                    {remediation && (
                      <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        paddingTop: "6px",
                        borderTop: "1px solid var(--border-subtle)"
                      }}>
                        <div style={{ fontSize: "0.72rem", color: "var(--accent-primary)", display: "flex", alignItems: "center", gap: "5px" }}>
                          <Zap size={13} color="var(--accent-amber)" /> Rec: <strong>{remediation.moduleTitle}</strong> ({remediation.timeToBridge})
                        </div>
                        <button
                          onClick={() => handleLaunchRemediation(remediation)}
                          className="btn btn-outline-cyan btn-sm"
                          style={{ fontSize: "0.7rem", padding: "3px 8px" }}
                        >
                          <span>Bridge Gap Now</span>
                          <ChevronRight size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Export Official FRAC Dossier Button */}
            <button
              onClick={() => setActiveModal("fracDossier")}
              className="btn btn-secondary"
              style={{ width: "100%", marginTop: "16px", fontSize: "0.8rem" }}
            >
              <FileText size={15} color="var(--accent-cyan)" />
              <span>Download Official FRAC Competency Dossier (PDF / Print)</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
