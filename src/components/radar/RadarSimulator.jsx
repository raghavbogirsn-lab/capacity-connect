import React, { useState, useEffect, useRef } from "react";
import { WEATHER_SCENARIOS } from "../../data/scenariosData";
import { useApp } from "../../context/AppContext";
import { 
  Radio, 
  Play, 
  Pause, 
  RotateCcw, 
  FastForward, 
  Layers, 
  Compass, 
  AlertTriangle, 
  Clock, 
  CheckCircle, 
  Sliders,
  Scissors,
  Eye,
  Info
} from "lucide-react";

export const RadarSimulator = () => {
  const { handleCompleteScenario, addToast } = useApp();

  // Radar Products: 'PPI-Z' | 'PPI-V' | 'SRI' | 'VVP-2' | 'SW'
  const [selectedProduct, setSelectedProduct] = useState("PPI-Z");
  const [selectedElevation, setSelectedElevation] = useState("1.5°");
  const [rangeRingDistance, setRangeRingDistance] = useState(250); // 50, 100, 250, 500 km
  
  // Scenarios: index 0 to 3
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const activeScenario = WEATHER_SCENARIOS[activeScenarioIdx];

  // Time-lapse controls
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackSpeed, setPlaybackSpeed] = useState(1); // 1x, 2x, 4x
  const [timeStep, setTimeStep] = useState(0); // 0 to 5 volume scans (past 30 mins)

  // Interactive Cross-Section (RHI View) Tool
  const [rhiCutActive, setRhiCutActive] = useState(false);

  // Mouse hover coordinate telemetry
  const [hoverTelemetry, setHoverTelemetry] = useState(null);

  // Scenario decision state
  const [decisionStep, setDecisionStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [scenarioSubmitted, setScenarioSubmitted] = useState(false);
  const [scenarioTimeLeft, setScenarioTimeLeft] = useState(activeScenario.timePressureSeconds);

  const canvasRef = useRef(null);
  const sweepAngleRef = useRef(0);

  // Countdown timer for active scenario
  useEffect(() => {
    setScenarioTimeLeft(activeScenario.timePressureSeconds);
    setDecisionStep(0);
    setSelectedOption(null);
    setScenarioSubmitted(false);
  }, [activeScenarioIdx]);

  useEffect(() => {
    if (scenarioSubmitted || scenarioTimeLeft <= 0) return;
    const interval = setInterval(() => {
      setScenarioTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [scenarioSubmitted, scenarioTimeLeft]);

  // Main 60 FPS HTML5 Canvas Radar Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    const width = canvas.width;
    const height = canvas.height;
    const center = width / 2;
    const radarRadius = center - 20;

    const render = () => {
      // 1. Clear background
      ctx.fillStyle = "#040914";
      ctx.fillRect(0, 0, width, height);

      // 2. Draw Range Rings
      const ringSteps = [0.2, 0.4, 0.6, 0.8, 1.0];
      ctx.lineWidth = 1;
      ringSteps.forEach((step, idx) => {
        const r = radarRadius * step;
        ctx.beginPath();
        ctx.arc(center, center, r, 0, Math.PI * 2);
        ctx.strokeStyle = idx === ringSteps.length - 1 ? "rgba(6, 182, 212, 0.4)" : "rgba(6, 182, 212, 0.18)";
        ctx.stroke();

        // Ring distance label in km
        const distKm = Math.round(rangeRingDistance * step);
        ctx.fillStyle = "rgba(6, 182, 212, 0.6)";
        ctx.font = "10px JetBrains Mono";
        ctx.fillText(`${distKm} km`, center + 4, center - r + 12);
      });

      // 3. Draw Azimuth Angle Spokes (every 30 degrees)
      for (let deg = 0; deg < 360; deg += 30) {
        const rad = (deg * Math.PI) / 180;
        const x2 = center + radarRadius * Math.sin(rad);
        const y2 = center - radarRadius * Math.cos(rad);
        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        ctx.stroke();

        // Cardinal / Degree labels
        const lx = center + (radarRadius + 12) * Math.sin(rad);
        const ly = center - (radarRadius + 12) * Math.cos(rad);
        ctx.fillStyle = deg % 90 === 0 ? "#06B6D4" : "rgba(148, 163, 184, 0.6)";
        ctx.font = deg % 90 === 0 ? "bold 11px JetBrains Mono" : "9px JetBrains Mono";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const degLabel = deg === 0 ? "N" : deg === 90 ? "E" : deg === 180 ? "S" : deg === 270 ? "W" : `${deg}°`;
        ctx.fillText(degLabel, lx, ly);
      }

      // 4. Render Weather Radar Echo Patterns based on Selected Product & Scenario
      // Dynamic offset based on time-lapse step (simulates storm movement)
      const stormOffset = (timeStep % 6) * 4;

      if (activeScenarioIdx === 0) {
        // Scenario 1: Severe Thunderstorm & Hailstorm (Sector 4: SW to NE track)
        const cellX = center + 55 + stormOffset;
        const cellY = center - 45 - stormOffset;

        if (selectedProduct === "PPI-Z") {
          // Intense Hook Echo & Hail Core (up to 66 dBZ)
          // Outer convective deck (30-40 dBZ - green)
          const gradOuter = ctx.createRadialGradient(cellX, cellY, 10, cellX, cellY, 55);
          gradOuter.addColorStop(0, "rgba(250, 204, 21, 0.85)"); // 50 dBZ yellow
          gradOuter.addColorStop(0.5, "rgba(34, 197, 94, 0.7)"); // 35 dBZ green
          gradOuter.addColorStop(1, "rgba(56, 189, 248, 0)"); // decay
          ctx.fillStyle = gradOuter;
          ctx.beginPath();
          ctx.arc(cellX, cellY, 55, 0, Math.PI * 2);
          ctx.fill();

          // Intense core aloft (60-66 dBZ - red/magenta)
          const gradInner = ctx.createRadialGradient(cellX, cellY, 2, cellX, cellY, 22);
          gradInner.addColorStop(0, "rgba(217, 70, 239, 0.95)"); // 66 dBZ magenta (Hail)
          gradInner.addColorStop(0.6, "rgba(239, 68, 68, 0.9)"); // 58 dBZ red
          gradInner.addColorStop(1, "rgba(245, 158, 11, 0.8)"); // 50 dBZ amber
          ctx.fillStyle = gradInner;
          ctx.beginPath();
          ctx.arc(cellX, cellY, 22, 0, Math.PI * 2);
          ctx.fill();

          // Distinct Hook Echo feature wrapping on SW flank
          ctx.beginPath();
          ctx.moveTo(cellX - 18, cellY + 12);
          ctx.quadraticCurveTo(cellX - 35, cellY + 28, cellX - 22, cellY + 40);
          ctx.lineWidth = 10;
          ctx.strokeStyle = "rgba(239, 68, 68, 0.85)";
          ctx.stroke();

        } else if (selectedProduct === "PPI-V") {
          // Radial Velocity: Inbound (-26 m/s Blue) adjacent to Outbound (+28 m/s Red) -> Rotational Couplet
          ctx.fillStyle = "rgba(37, 99, 235, 0.75)"; // Inbound
          ctx.beginPath();
          ctx.arc(cellX - 12, cellY, 24, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "rgba(220, 38, 38, 0.75)"; // Outbound
          ctx.beginPath();
          ctx.arc(cellX + 12, cellY, 24, 0, Math.PI * 2);
          ctx.fill();

        } else if (selectedProduct === "SRI") {
          // Surface Rainfall Intensity: Intense cores > 75 mm/hr
          const gradSri = ctx.createRadialGradient(cellX, cellY, 5, cellX, cellY, 45);
          gradSri.addColorStop(0, "rgba(168, 85, 247, 0.9)"); // Purple > 80 mm/hr
          gradSri.addColorStop(0.5, "rgba(239, 68, 68, 0.8)"); // Red 50 mm/hr
          gradSri.addColorStop(1, "rgba(34, 197, 94, 0.2)");
          ctx.fillStyle = gradSri;
          ctx.beginPath();
          ctx.arc(cellX, cellY, 45, 0, Math.PI * 2);
          ctx.fill();

        } else {
          // Spectrum Width / VVP: High dispersion turbulence
          ctx.fillStyle = "rgba(234, 88, 12, 0.7)";
          ctx.beginPath();
          ctx.arc(cellX, cellY, 35, 0, Math.PI * 2);
          ctx.fill();
        }

      } else if (activeScenarioIdx === 1) {
        // Scenario 2: Cyclone Landfall (Concentric Eyewall & Spiral Bands)
        const eyeX = center + 80 - stormOffset;
        const eyeY = center + 40 - stormOffset;

        // Spiral rainbands
        ctx.lineWidth = 12;
        ctx.strokeStyle = "rgba(34, 197, 94, 0.6)";
        ctx.beginPath();
        ctx.arc(eyeX, eyeY, 70, 0.4 * Math.PI, 1.4 * Math.PI);
        ctx.stroke();

        ctx.strokeStyle = "rgba(245, 158, 11, 0.7)";
        ctx.beginPath();
        ctx.arc(eyeX, eyeY, 50, 0.8 * Math.PI, 1.8 * Math.PI);
        ctx.stroke();

        // Intense Concentric Eyewall (58 dBZ)
        ctx.lineWidth = 14;
        ctx.strokeStyle = "rgba(239, 68, 68, 0.85)";
        ctx.beginPath();
        ctx.arc(eyeX, eyeY, 26, 0, Math.PI * 2);
        ctx.stroke();

        // Clear Precipitation-free Eye
        ctx.fillStyle = "#040914";
        ctx.beginPath();
        ctx.arc(eyeX, eyeY, 14, 0, Math.PI * 2);
        ctx.fill();

      } else if (activeScenarioIdx === 2) {
        // Scenario 3: Aviation Wind Shear (Runway Couplet near aerodrome)
        const rwX = center - 30;
        const rwY = center + 30;

        // Divergent microburst velocity couplet
        ctx.fillStyle = "rgba(37, 99, 235, 0.8)";
        ctx.beginPath();
        ctx.arc(rwX - 10, rwY, 16, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(220, 38, 38, 0.8)";
        ctx.beginPath();
        ctx.arc(rwX + 10, rwY, 16, 0, Math.PI * 2);
        ctx.fill();

      } else {
        // Scenario 4: Urban Flash Flood SRI (> 88 mm/hr over metro basin)
        const basinX = center - 40;
        const basinY = center - 20;

        const gradFlood = ctx.createRadialGradient(basinX, basinY, 10, basinX, basinY, 65);
        gradFlood.addColorStop(0, "rgba(168, 85, 247, 0.95)"); // Extreme SRI
        gradFlood.addColorStop(0.4, "rgba(239, 68, 68, 0.85)");
        gradFlood.addColorStop(0.8, "rgba(34, 197, 94, 0.6)");
        gradFlood.addColorStop(1, "rgba(56, 189, 248, 0)");
        ctx.fillStyle = gradFlood;
        ctx.beginPath();
        ctx.arc(basinX, basinY, 65, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Draw Rotating Antenna Sweep Line (60 FPS Phosphor Trail)
      if (isPlaying) {
        sweepAngleRef.current = (sweepAngleRef.current + 1.2 * playbackSpeed) % 360;
      }
      const sweepRad = (sweepAngleRef.current * Math.PI) / 180;
      const sweepX = center + radarRadius * Math.sin(sweepRad);
      const sweepY = center - radarRadius * Math.cos(sweepRad);

      // Decaying gradient trail
      const sweepGrad = ctx.createRadialGradient(center, center, 0, center, center, radarRadius);
      sweepGrad.addColorStop(0, "rgba(6, 182, 212, 0.3)");
      sweepGrad.addColorStop(1, "rgba(6, 182, 212, 0.0)");

      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.lineTo(sweepX, sweepY);
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#22D3EE";
      ctx.shadowColor = "#06B6D4";
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0; // reset

      // 6. Draw Center Antenna Pedestal
      ctx.fillStyle = "#06B6D4";
      ctx.beginPath();
      ctx.arc(center, center, 4, 0, Math.PI * 2);
      ctx.fill();

      // Loop animation
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [selectedProduct, activeScenarioIdx, rangeRingDistance, isPlaying, playbackSpeed, timeStep]);

  // Handle canvas mouse move for coordinate inspector
  const handleCanvasMouseMove = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const center = canvas.width / 2;
    const dx = x - center;
    const dy = center - y;

    const rPixels = Math.sqrt(dx * dx + dy * dy);
    const maxRadius = center - 20;
    if (rPixels > maxRadius) {
      setHoverTelemetry(null);
      return;
    }

    const rangeKm = Math.round((rPixels / maxRadius) * rangeRingDistance);
    let azimuthDeg = Math.round((Math.atan2(dx, dy) * 180) / Math.PI);
    if (azimuthDeg < 0) azimuthDeg += 360;

    // Elevation altitude approximation: H = R * sin(elev) + R^2 / (2 * 4/3 * R_earth)
    const elevNum = parseFloat(selectedElevation);
    const altKm = ((rangeKm * Math.sin((elevNum * Math.PI) / 180)) + (rangeKm * rangeKm) / 17000).toFixed(1);

    // Approximate pixel value based on product
    let pixelVal = "32 dBZ";
    if (selectedProduct === "PPI-Z") pixelVal = rangeKm < 120 ? "58 dBZ" : "28 dBZ";
    if (selectedProduct === "PPI-V") pixelVal = "+18 m/s";
    if (selectedProduct === "SRI") pixelVal = "48 mm/hr";
    if (selectedProduct === "SW") pixelVal = "5.4 m/s";

    setHoverTelemetry({
      azimuth: azimuthDeg,
      range: rangeKm,
      altitude: altKm,
      pixelVal,
      mouseX: e.clientX - rect.left,
      mouseY: e.clientY - rect.top
    });
  };

  // Submit trainee scenario decision
  const handleSubmitDecision = () => {
    if (selectedOption === null) return;
    const currentQ = activeScenario.questions[decisionStep];
    const isCorrect = currentQ.options[selectedOption].isCorrect;

    if (decisionStep < activeScenario.questions.length - 1) {
      setDecisionStep((prev) => prev + 1);
      setSelectedOption(null);
      addToast(
        isCorrect ? "Phase 1 Verified" : "Phase 1 Warning",
        isCorrect ? "Correct diagnosis! Moving to Phase 2: Action Escalation." : "Operational deviation noted. Proceeding to action stage.",
        isCorrect ? "success" : "warning"
      );
    } else {
      setScenarioSubmitted(true);
      handleCompleteScenario(activeScenario.id);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Top Header & Scenario Switcher */}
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
            <span className="badge badge-amber">60 FPS CANVAS SIMULATOR</span>
            <span className="badge badge-cyan">IMD DWR PROTOCOL</span>
          </div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "4px" }}>
            Doppler Weather Radar (DWR) Simulator Engine
          </h1>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
            High-fidelity radar products: PPI-Z, PPI-V, SRI, VVP-2 & Spectrum Width under live time-pressure emergencies.
          </p>
        </div>

        {/* 4 Emergency Scenarios Selector */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", width: "100%", maxWidth: "420px" }}>
          <label style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>ACTIVE SCENARIO:</label>
          <select
            value={activeScenarioIdx}
            onChange={(e) => setActiveScenarioIdx(Number(e.target.value))}
            style={{
              width: "100%",
              maxWidth: "100%",
              background: "var(--bg-card-inset)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-medium)",
              borderRadius: "var(--radius-md)",
              padding: "8px 12px",
              fontSize: "0.825rem",
              fontWeight: 600,
              cursor: "pointer"
            }}
          >
            {WEATHER_SCENARIOS.map((scen, idx) => (
              <option key={scen.id} value={idx}>
                {scen.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Simulator Workspace: Canvas Display on Left, Operational Controls on Right */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "24px" }}>
        
        {/* Left Column: Radar Scope & Telemetry */}
        <div className="glass-panel" style={{ padding: "20px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          
          {/* Radar Header Controls */}
          <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
            {/* Products Selector */}
            <div style={{ display: "flex", gap: "6px" }}>
              {["PPI-Z", "PPI-V", "SRI", "VVP-2", "SW"].map((prod) => (
                <button
                  key={prod}
                  onClick={() => setSelectedProduct(prod)}
                  className={selectedProduct === prod ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm"}
                  style={{ fontSize: "0.72rem", padding: "4px 8px" }}
                >
                  {prod}
                </button>
              ))}
            </div>

            {/* Elevation Angle */}
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.75rem" }}>
              <span style={{ color: "var(--text-muted)" }}>Elev:</span>
              <select
                value={selectedElevation}
                onChange={(e) => setSelectedElevation(e.target.value)}
                style={{ background: "var(--bg-card-inset)", color: "var(--accent-primary)", border: "1px solid var(--border-medium)", borderRadius: "4px", padding: "2px 6px" }}
              >
                {["0.5°", "1.5°", "3.0°", "4.5°", "9.0°"].map((el) => (
                  <option key={el} value={el}>{el}</option>
                ))}
              </select>
            </div>

            {/* Range Ring Distance */}
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.75rem" }}>
              <span style={{ color: "var(--text-muted)" }}>Range:</span>
              <select
                value={rangeRingDistance}
                onChange={(e) => setRangeRingDistance(Number(e.target.value))}
                style={{ background: "var(--bg-card-inset)", color: "var(--accent-primary)", border: "1px solid var(--border-medium)", borderRadius: "4px", padding: "2px 6px" }}
              >
                {[50, 100, 250, 500].map((rng) => (
                  <option key={rng} value={rng}>{rng} km</option>
                ))}
              </select>
            </div>
          </div>

          {/* Canvas Display with Hover Inspector */}
          <div style={{ position: "relative", width: "100%", display: "flex", justifyContent: "center" }}>
            <canvas
              ref={canvasRef}
              width={420}
              height={420}
              onMouseMove={handleCanvasMouseMove}
              onMouseLeave={() => setHoverTelemetry(null)}
              style={{
                borderRadius: "50%",
                boxShadow: "0 0 35px rgba(6, 182, 212, 0.2)",
                border: "2px solid rgba(6, 182, 212, 0.35)",
                cursor: "crosshair",
                maxWidth: "100%",
                height: "auto",
                aspectRatio: "1 / 1"
              }}
            />

            {/* Floating Telemetry Inspector Box */}
            {hoverTelemetry && (
              <div style={{
                position: "absolute",
                top: "14px",
                left: "14px",
                padding: "8px 12px",
                background: "rgba(11, 15, 25, 0.9)",
                backdropFilter: "blur(10px)",
                border: "1px solid var(--border-cyan)",
                borderRadius: "var(--radius-sm)",
                fontSize: "0.72rem",
                pointerEvents: "none",
                display: "flex",
                flexDirection: "column",
                gap: "2px"
              }}>
                <div style={{ color: "var(--accent-cyan)", fontWeight: 700 }}>COORDINATE INSPECTOR</div>
                <div className="mono">Azimuth (θ): <strong>{hoverTelemetry.azimuth}°</strong></div>
                <div className="mono">Range (R): <strong>{hoverTelemetry.range} km</strong></div>
                <div className="mono">Altitude (H): <strong>{hoverTelemetry.altitude} km AGL</strong></div>
                <div className="mono" style={{ color: "#34D399" }}>Value: <strong>{hoverTelemetry.pixelVal}</strong></div>
              </div>
            )}
          </div>

          {/* Radar Scale Legend */}
          <div style={{ width: "100%", marginTop: "14px", display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.7rem", color: "var(--text-muted)" }}>
            <span>Low (0 dBZ / -32 m/s)</span>
            <div style={{
              width: "60%",
              height: "8px",
              borderRadius: "4px",
              background: "linear-gradient(90deg, #38BDF8 0%, #22C55E 30%, #FBBF24 60%, #EF4444 85%, #D946EF 100%)"
            }} />
            <span>Severe (65+ dBZ / +32 m/s)</span>
          </div>

          {/* Time-lapse Playback Bar & RHI Cut Button */}
          <div style={{ width: "100%", marginTop: "16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="btn btn-secondary btn-sm"
              >
                {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                <span>{isPlaying ? "Pause" : "Play Loop"}</span>
              </button>
              <button
                onClick={() => setTimeStep((prev) => (prev + 1) % 6)}
                className="btn btn-secondary btn-sm"
              >
                <FastForward size={14} />
                <span>Step Scan</span>
              </button>
              <button
                onClick={() => setPlaybackSpeed((s) => (s === 1 ? 2 : s === 2 ? 4 : 1))}
                className="btn btn-secondary btn-sm"
              >
                <span>{playbackSpeed}x Speed</span>
              </button>
            </div>

            <button
              onClick={() => setRhiCutActive(!rhiCutActive)}
              className={rhiCutActive ? "btn btn-primary btn-sm" : "btn btn-outline-cyan btn-sm"}
            >
              <Scissors size={14} />
              <span>{rhiCutActive ? "Close RHI View" : "RHI Vertical Cut"}</span>
            </button>
          </div>

          {/* RHI Cross-Section View (Height vs Reflectivity Profile up to 18 km) */}
          {rhiCutActive && (
            <div style={{
              width: "100%",
              marginTop: "16px",
              padding: "14px",
              background: "var(--bg-card-inset)",
              border: "1px solid var(--border-medium)",
              borderRadius: "var(--radius-md)"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--accent-cyan)" }}>
                  RHI Cross-Sectional Profile (Range vs Height up to 18 km)
                </span>
                <span className="badge badge-cyan">Cloud Top: 14.8 km</span>
              </div>

              {/* RHI Profile SVG */}
              <svg viewBox="0 0 380 120" style={{ width: "100%", height: "100px", background: "#050914", borderRadius: "4px" }}>
                {/* Horizontal Range Axis & Vertical Height (km) */}
                <line x1="30" y1="100" x2="360" y2="100" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                <line x1="30" y1="20" x2="30" y2="100" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                
                {/* Altitude markings: 0, 5, 10, 15 km */}
                <text x="5" y="103" fill="#64748B" fontSize="9">0km</text>
                <text x="5" y="65" fill="#64748B" fontSize="9">8km</text>
                <text x="5" y="25" fill="#64748B" fontSize="9">16km</text>

                {/* Freezing level 0°C line at 4.5 km */}
                <line x1="30" y1="78" x2="360" y2="78" stroke="rgba(56, 189, 248, 0.5)" strokeDasharray="3,3" />
                <text x="260" y="74" fill="#38BDF8" fontSize="8">0°C Freezing Level (4.5 km)</text>

                {/* Severe Echo Overhang / BWER and Convective Core */}
                <path
                  d="M 120 100 Q 140 30 180 25 Q 220 30 250 100 Z"
                  fill="rgba(34, 197, 94, 0.4)"
                />
                <path
                  d="M 150 100 Q 165 40 185 35 Q 205 45 220 100 Z"
                  fill="rgba(239, 68, 68, 0.7)"
                />
                <circle cx="185" cy="50" r="14" fill="rgba(217, 70, 239, 0.85)" />
                <text x="175" y="54" fill="#FFFFFF" fontSize="9" fontWeight="bold">66 dBZ</text>
              </svg>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: "4px" }}>
                *Severe storm core (&gt; 60 dBZ) penetrating deep above the freezing level indicates rapid hailstone growth.
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Scenario Briefing, Live Decision Tree & Countdown */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          
          {/* Active Scenario Card */}
          <div className="glass-panel" style={{ padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
              <div>
                <span className="badge badge-rose" style={{ marginBottom: "4px" }}>LIVE WEATHER EMERGENCY</span>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--text-primary)" }}>
                  {activeScenario.title}
                </h3>
                <div style={{ fontSize: "0.75rem", color: "var(--accent-cyan)", marginTop: "2px" }}>
                  Sector: {activeScenario.sector} | Threat: {activeScenario.threatType}
                </div>
              </div>

              {/* Countdown Timer */}
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 12px",
                background: scenarioTimeLeft <= 15 ? "rgba(239, 68, 68, 0.2)" : "rgba(245, 158, 11, 0.15)",
                border: scenarioTimeLeft <= 15 ? "1px solid #EF4444" : "1px solid #F59E0B",
                borderRadius: "var(--radius-full)"
              }}>
                <Clock size={16} color={scenarioTimeLeft <= 15 ? "#EF4444" : "#F59E0B"} className={scenarioTimeLeft <= 15 ? "animate-pulse-glow" : ""} />
                <span className="mono" style={{ fontSize: "0.95rem", fontWeight: 800, color: scenarioTimeLeft <= 15 ? "#EF4444" : "#FBBF24" }}>
                  {scenarioTimeLeft}s
                </span>
              </div>
            </div>

            <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", lineHeight: "1.45", marginBottom: "14px" }}>
              {activeScenario.context}
            </p>

            {/* Radar Telemetry Metrics */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "8px",
              padding: "10px",
              background: "rgba(255, 255, 255, 0.02)",
              borderRadius: "var(--radius-sm)",
              fontSize: "0.72rem"
            }}>
              <div>
                <span style={{ color: "var(--text-muted)" }}>Max Reflectivity: </span>
                <strong className="mono" style={{ color: "#F87171" }}>{activeScenario.radarCharacteristics.maxReflectivity}</strong>
              </div>
              <div>
                <span style={{ color: "var(--text-muted)" }}>Radial Velocity: </span>
                <strong className="mono" style={{ color: "var(--accent-primary)" }}>{activeScenario.radarCharacteristics.radialVelocity}</strong>
              </div>
              <div style={{ gridColumn: "span 2" }}>
                <span style={{ color: "var(--text-muted)" }}>Doppler Signature: </span>
                <span style={{ color: "var(--text-primary)" }}>{activeScenario.radarCharacteristics.signature}</span>
              </div>
            </div>
          </div>

          {/* Interactive Trainee Decision Matrix */}
          <div className="glass-panel" style={{ padding: "20px" }}>
            {!scenarioSubmitted ? (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                  <div style={{ fontSize: "0.825rem", fontWeight: 700, color: "var(--accent-cyan)" }}>
                    {activeScenario.questions[decisionStep].stage}
                  </div>
                  <span className="badge badge-slate" style={{ fontSize: "0.68rem" }}>
                    Stage {decisionStep + 1} of {activeScenario.questions.length}
                  </span>
                </div>

                <div style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "14px", lineHeight: "1.4" }}>
                  {activeScenario.questions[decisionStep].prompt}
                </div>

                {/* Options List */}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {activeScenario.questions[decisionStep].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedOption(idx)}
                      style={{
                        padding: "12px 14px",
                        borderRadius: "var(--radius-md)",
                        border: selectedOption === idx ? "1px solid var(--accent-primary-border)" : "1px solid var(--border-subtle)",
                        background: selectedOption === idx ? "var(--accent-primary-subtle)" : "var(--bg-card-subtle)",
                        color: selectedOption === idx ? "var(--accent-primary)" : "var(--text-primary)",
                        textAlign: "left",
                        cursor: "pointer",
                        fontSize: "0.8rem",
                        lineHeight: "1.35",
                        transition: "all 0.2s"
                      }}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>

                {/* Action Submit */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px" }}>
                  <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                    Reward: +{activeScenario.xpReward} XP / Learning Points
                  </span>
                  <button
                    onClick={handleSubmitDecision}
                    disabled={selectedOption === null}
                    className="btn btn-primary"
                    style={{ opacity: selectedOption === null ? 0.5 : 1 }}
                  >
                    <span>{decisionStep < activeScenario.questions.length - 1 ? "Verify & Next Phase" : "Execute Warning Action"}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Success / Performance Summary */
              <div style={{ textAlign: "center", padding: "16px 0" }}>
                <CheckCircle size={42} color="var(--accent-emerald)" style={{ margin: "0 auto 10px" }} />
                <h3 style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--text-primary)" }}>
                  Scenario Successfully Handled!
                </h3>
                <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "4px" }}>
                  Emergency warnings issued within time-budget. Minimal false-alarm ratio achieved.
                </p>
                <div style={{ margin: "16px 0", display: "inline-block" }}>
                  <span className="badge badge-emerald" style={{ fontSize: "0.85rem", padding: "6px 14px" }}>
                    +{activeScenario.xpReward} XP / Learning Points Awarded
                  </span>
                </div>
                <div>
                  <button
                    onClick={() => {
                      setScenarioSubmitted(false);
                      setDecisionStep(0);
                      setSelectedOption(null);
                      setScenarioTimeLeft(activeScenario.timePressureSeconds);
                    }}
                    className="btn btn-secondary btn-sm"
                  >
                    <RotateCcw size={14} />
                    <span>Re-run Simulation</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Integrated IMD SOP Citation Box */}
          <div style={{
            padding: "12px 14px",
            background: "var(--bg-card-inset)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-md)",
            fontSize: "0.72rem",
            color: "var(--text-secondary)",
            display: "flex",
            alignItems: "flex-start",
            gap: "8px"
          }}>
            <Info size={15} color="var(--accent-cyan)" style={{ flexShrink: 0, marginTop: "2px" }} />
            <div>
              <strong style={{ color: "var(--accent-cyan)" }}>Official Operational Context: </strong>
              <span>{activeScenario.technicalCitation}</span>
              <div style={{ marginTop: "4px", color: "var(--text-muted)" }}>
                Note: Doppler radial velocity measures movement relative to radar antenna, not true 3D horizontal wind vectors.
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
