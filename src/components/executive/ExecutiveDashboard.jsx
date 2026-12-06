import React, { useState } from "react";
import { 
  MARKET_SIZING, 
  PILOT_TARGET_KPIS, 
  PILOT_COMPLIANCE_DISCLAIMER, 
  COMPETITOR_MATRIX, 
  NATIONAL_INITIATIVES 
} from "../../data/executiveData";
import { 
  TrendingUp, 
  DollarSign, 
  BarChart2, 
  ShieldAlert, 
  Sliders, 
  Download, 
  Check, 
  AlertCircle,
  Clock,
  Radio,
  Landmark,
  ArrowRight
} from "lucide-react";
import { useApp } from "../../context/AppContext";

export const ExecutiveDashboard = () => {
  const { setActiveTab, addToast } = useApp();

  // Interactive ROI Calculator State
  const [numStations, setNumStations] = useState(45); // IMD DWR network
  const [hourlyDowntimeCost, setHourlyDowntimeCost] = useState(28000); // INR per hour
  const [cohortSize, setCohortSize] = useState(250); // Trainees per year

  // Automated ROI calculations
  // Baseline downtime = 180 hours/year/station. -35% reduction = 63 hours saved per station
  const hoursSavedPerStation = Math.round(180 * 0.35);
  const totalAnnualHoursSaved = numStations * hoursSavedPerStation;
  const annualSavingsInr = totalAnnualHoursSaved * hourlyDowntimeCost;
  const annualSavingsCrores = (annualSavingsInr / 10000000).toFixed(2);
  const trainingAccelerationMonths = 2.5; // Reduced from 6 months to 3.5 months
  const estimatedRoiMultiplier = ((annualSavingsInr / (numStations * 1200000 + cohortSize * 15000))).toFixed(1);

  const handleExportDeck = () => {
    addToast(
      "Deck Generated",
      "Executive Boardroom Briefing Dossier compiled with current ROI simulations.",
      "success"
    );
    window.print();
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Header Banner */}
      <div className="card-teal-featured" style={{
        padding: "24px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "16px"
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
            <span className="badge" style={{ background: "rgba(233, 247, 242, 0.16)", color: "#E9F7F2", border: "1px solid rgba(184, 227, 213, 0.35)" }}>EXECUTIVE STRATEGY &amp; ROI</span>
            <span className="badge" style={{ background: "rgba(85, 184, 154, 0.25)", color: "#E9F7F2", border: "1px solid rgba(184, 227, 213, 0.35)" }}>PILOT HYPOTHESES</span>
          </div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "#FFFFFF", letterSpacing: "-0.02em" }}>
            Operational Capacity &amp; ROI Impact Overview
          </h1>
          <p style={{ color: "#E9F7F2", fontSize: "0.875rem", maxWidth: "680px", marginTop: "4px" }}>
            Quantifiable operational value, market sizing, competitor differentiation, and proposed pilot performance targets for meteorological capacity building.
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button onClick={handleExportDeck} className="btn btn-secondary">
            <Download size={15} />
            <span>Export Executive Deck</span>
          </button>
          <button onClick={() => setActiveTab("competency")} className="btn btn-primary">
            <span>Launch FRAC Analytics</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* Market Sizing TAM / SAM / SOM Grid */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
          <TrendingUp size={18} color="var(--accent-cyan)" />
          <h2 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)" }}>
            Market Sizing: TAM / SAM / SOM Breakdown
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
          {/* TAM Card */}
          <div className="glass-panel" style={{ padding: "20px", position: "relative", overflow: "hidden" }}>
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "4px",
              height: "100%",
              background: "var(--accent-blue)"
            }} />
            <span className="badge badge-cyan" style={{ marginBottom: "8px" }}>TAM</span>
            <div style={{ fontSize: "1.65rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "6px" }}>
              {MARKET_SIZING.tam.usd}
            </div>
            <div className="mono" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--accent-primary)" }}>
              {MARKET_SIZING.tam.inr}
            </div>
            <div style={{ fontSize: "0.825rem", fontWeight: 600, color: "var(--text-primary)", marginTop: "8px" }}>
              {MARKET_SIZING.tam.title}
            </div>
            <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: "1.4" }}>
              {MARKET_SIZING.tam.desc}
            </p>
          </div>

          {/* SAM Card */}
          <div className="glass-panel" style={{ padding: "20px", position: "relative", overflow: "hidden" }}>
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "4px",
              height: "100%",
              background: "var(--accent-emerald)"
            }} />
            <span className="badge badge-emerald" style={{ marginBottom: "8px" }}>SAM (28%)</span>
            <div style={{ fontSize: "1.65rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "6px" }}>
              {MARKET_SIZING.sam.usd}
            </div>
            <div className="mono" style={{ fontSize: "1.1rem", fontWeight: 700, color: "#059669" }}>
              {MARKET_SIZING.sam.inr}
            </div>
            <div style={{ fontSize: "0.825rem", fontWeight: 600, color: "var(--text-primary)", marginTop: "8px" }}>
              {MARKET_SIZING.sam.title}
            </div>
            <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: "1.4" }}>
              {MARKET_SIZING.sam.desc}
            </p>
          </div>

          {/* SOM Card */}
          <div className="glass-panel" style={{ padding: "20px", position: "relative", overflow: "hidden" }}>
            <div style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "4px",
              height: "100%",
              background: "var(--accent-amber)"
            }} />
            <span className="badge badge-amber" style={{ marginBottom: "8px" }}>SOM (4% Target)</span>
            <div style={{ fontSize: "1.65rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "6px" }}>
              {MARKET_SIZING.som.usd}
            </div>
            <div className="mono" style={{ fontSize: "1.1rem", fontWeight: 700, color: "#FBBF24" }}>
              {MARKET_SIZING.som.inr}
            </div>
            <div style={{ fontSize: "0.825rem", fontWeight: 600, color: "var(--text-primary)", marginTop: "8px" }}>
              {MARKET_SIZING.som.title}
            </div>
            <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: "1.4" }}>
              {MARKET_SIZING.som.desc}
            </p>
          </div>
        </div>
      </div>

      {/* Pilot Target KPI Progress Tracker */}
      <div className="glass-panel" style={{ padding: "24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px", marginBottom: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <BarChart2 size={18} color="var(--accent-primary)" />
              <h2 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)" }}>
                Proposed Pilot Target KPIs & Hypotheses
              </h2>
            </div>
            <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "2px" }}>
              Baseline operations vs. target outcomes evaluated during deployment trials.
            </p>
          </div>
          <span className="badge badge-amber">HYPOTHESIS-BACKED</span>
        </div>

        {/* Mandatory Compliance Alert */}
        <div className="compliance-banner" style={{ marginBottom: "16px" }}>
          <AlertCircle size={16} color="var(--accent-amber)" style={{ flexShrink: 0, marginTop: "2px" }} />
          <span>{PILOT_COMPLIANCE_DISCLAIMER}</span>
        </div>

        {/* Table View */}
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.825rem" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-subtle)", color: "var(--text-muted)", textAlign: "left" }}>
                <th style={{ padding: "10px 14px", fontWeight: 600 }}>OPERATIONAL METRIC</th>
                <th style={{ padding: "10px 14px", fontWeight: 600 }}>CURRENT BASELINE</th>
                <th style={{ padding: "10px 14px", fontWeight: 600 }}>PROPOSED TARGET</th>
                <th style={{ padding: "10px 14px", fontWeight: 600 }}>IMPACT DELTA</th>
                <th style={{ padding: "10px 14px", fontWeight: 600 }}>STATUS TAG</th>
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
                  <td style={{ padding: "12px 14px" }}>
                    <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>{item.metric}</div>
                    <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>{item.description}</div>
                  </td>
                  <td className="mono" style={{ padding: "12px 14px", color: "var(--text-muted)" }}>
                    {item.baseline}
                  </td>
                  <td className="mono" style={{ padding: "12px 14px", fontWeight: 700, color: "var(--text-primary)" }}>
                    {item.target}
                  </td>
                  <td className="mono" style={{ padding: "12px 14px", fontWeight: 800, color: item.delta.includes("-") ? "var(--accent-emerald)" : "var(--accent-primary)" }}>
                    {item.delta}
                  </td>
                  <td style={{ padding: "12px 14px" }}>
                    <span className={item.status.includes("Target") ? "badge badge-emerald" : "badge badge-cyan"}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive ROI & Downtime Cost Simulator */}
      <div className="glass-panel" style={{ padding: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
          <Sliders size={18} color="var(--accent-primary)" />
          <h2 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)" }}>
            Operational ROI & Radar Downtime Cost Calculator
          </h2>
        </div>
        <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginBottom: "20px" }}>
          Simulate annual financial savings from target -35% maintenance downtime reduction across operational radar stations.
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
          {/* Controls Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.825rem", marginBottom: "6px" }}>
                <span style={{ color: "var(--text-secondary)" }}>Active Doppler Weather Radars (Stations)</span>
                <span className="mono" style={{ fontWeight: 700, color: "var(--accent-cyan)" }}>{numStations} Stations</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={numStations}
                onChange={(e) => setNumStations(Number(e.target.value))}
                style={{ width: "100%", accentColor: "var(--accent-cyan)", cursor: "pointer" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7rem", color: "var(--text-muted)" }}>
                <span>10 (Regional)</span>
                <span>45 (Current IMD Network)</span>
                <span>100 (Mission Mausam Expansion)</span>
              </div>
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.825rem", marginBottom: "6px" }}>
                <span style={{ color: "var(--text-secondary)" }}>Hourly Radar Downtime Cost Impact</span>
                <span className="mono" style={{ fontWeight: 700, color: "#FBBF24" }}>₹{hourlyDowntimeCost.toLocaleString()} / hr</span>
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
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7rem", color: "var(--text-muted)" }}>
                <span>₹10,000</span>
                <span>₹28,000 (Avg Aviation/Met Impact)</span>
                <span>₹60,000</span>
              </div>
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.825rem", marginBottom: "6px" }}>
                <span style={{ color: "var(--text-secondary)" }}>Annual Trainee Cohort Capacity</span>
                <span className="mono" style={{ fontWeight: 700, color: "#34D399" }}>{cohortSize} Officers</span>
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

          {/* Results Summary Box */}
          <div style={{
            background: "var(--bg-card-inset)",
            border: "1px solid var(--border-medium)",
            borderRadius: "var(--radius-md)",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
          }}>
            <div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                ESTIMATED ANNUAL DOWNTIME COST AVOIDANCE
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginTop: "6px" }}>
                <span className="mono" style={{ fontSize: "2rem", fontWeight: 800, color: "var(--accent-emerald)" }}>
                  ₹{annualSavingsCrores} Cr
                </span>
                <span style={{ fontSize: "0.825rem", color: "var(--text-secondary)" }}>
                  (~{totalAnnualHoursSaved.toLocaleString()} hours saved)
                </span>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", margin: "16px 0" }}>
              <div style={{ padding: "10px", background: "rgba(255, 255, 255, 0.03)", borderRadius: "var(--radius-sm)" }}>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Upskilling Lead Time</div>
                <div className="mono" style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--accent-cyan)" }}>
                  -2.5 Months
                </div>
                <div style={{ fontSize: "0.68rem", color: "var(--text-secondary)" }}>6 mo ➔ 3.5 mo ready</div>
              </div>

              <div style={{ padding: "10px", background: "rgba(255, 255, 255, 0.03)", borderRadius: "var(--radius-sm)" }}>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Estimated ROI Ratio</div>
                <div className="mono" style={{ fontSize: "1.1rem", fontWeight: 700, color: "#FBBF24" }}>
                  {estimatedRoiMultiplier}x Return
                </div>
                <div style={{ fontSize: "0.68rem", color: "var(--text-secondary)" }}>Public sector value</div>
              </div>
            </div>

            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", lineHeight: "1.4" }}>
              *Calculation based on hypothesis of -35% reduction in unplanned radar downtime (63 hrs/yr/station) via preventive calibration drills.
            </div>
          </div>
        </div>
      </div>

      {/* Competitor Differentiation Matrix */}
      <div className="glass-panel" style={{ padding: "24px" }}>
        <div style={{ marginBottom: "16px" }}>
          <h2 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)" }}>
            Platform Differentiation & Competitor Matrix
          </h2>
          <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", marginTop: "2px" }}>
            Why Capacity Connect excels: "Operational Readiness through Technical Simulations".
          </p>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.825rem" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-glass)", color: "var(--text-muted)", textAlign: "left" }}>
                <th style={{ padding: "10px 14px", fontWeight: 600 }}>CAPABILITY / VECTOR</th>
                <th style={{ padding: "10px 14px", fontWeight: 600 }}>TRADITIONAL LMS (MOODLE / CANVAS)</th>
                <th style={{ padding: "10px 14px", fontWeight: 600 }}>GENERIC GOVT PLATFORMS (iGOT)</th>
                <th style={{ padding: "10px 14px", fontWeight: 700, color: "var(--accent-cyan)" }}>
                  CAPACITY CONNECT (OUR PROPOSAL)
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPETITOR_MATRIX.map((row, idx) => (
                <tr 
                  key={idx} 
                  style={{ 
                    borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
                    background: idx % 2 === 0 ? "rgba(255, 255, 255, 0.01)" : "transparent"
                  }}
                >
                  <td style={{ padding: "12px 14px", fontWeight: 600, color: "var(--text-primary)" }}>
                    {row.feature}
                  </td>
                  <td style={{ padding: "12px 14px", color: "var(--text-secondary)" }}>
                    {row.moodle}
                  </td>
                  <td style={{ padding: "12px 14px", color: "var(--text-secondary)" }}>
                    {row.igot}
                  </td>
                  <td style={{ padding: "12px 14px", fontWeight: 600, color: "var(--accent-primary)", background: "var(--accent-primary-subtle)" }}>
                    {row.capacityConnect}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* National Initiatives & Funding Alignment */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "16px" }}>
        {NATIONAL_INITIATIVES.map((item, idx) => (
          <div key={idx} className="glass-panel" style={{ padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
              <span className="badge badge-cyan">{item.badge}</span>
              <span className="mono" style={{ fontSize: "0.75rem", color: "var(--accent-amber)" }}>{item.funding}</span>
            </div>
            <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginTop: "4px" }}>
              {item.title}
            </div>
            <div style={{ fontSize: "0.72rem", color: "var(--accent-cyan)", margin: "2px 0 8px" }}>
              {item.ministry}
            </div>
            <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", lineHeight: "1.4" }}>
              {item.desc}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
};
