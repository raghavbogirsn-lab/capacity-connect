import React from "react";
import { useApp } from "../../context/AppContext";
import { 
  X, 
  Printer, 
  ShieldCheck, 
  Award, 
  FileText, 
  Target, 
  Calendar,
  CheckCircle,
  Building2
} from "lucide-react";
import { COMPETENCY_METRICS, FRAC_VECTORS } from "../../data/competencyData";

export const FracDossierModal = () => {
  const { 
    activeModal, 
    setActiveModal, 
    currentRoleTrack, 
    competencyScores, 
    readinessScore, 
    vectorRatios,
    xp,
    streakDays,
    currentLevel
  } = useApp();

  if (activeModal !== "fracDossier") return null;

  const competencyKeys = Object.keys(COMPETENCY_METRICS);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={() => setActiveModal(null)}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ padding: "32px", maxWidth: "820px" }}
      >
        {/* Modal Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "1px solid var(--border-glass)", paddingBottom: "16px", marginBottom: "20px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
              <span className="badge badge-emerald">OFFICIAL FRAC ASSESSMENT DOSSIER</span>
              <span className="badge badge-cyan">iGOT KARMAYOGI SCHEMA ALIGNED</span>
            </div>
            <h2 style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--text-primary)" }}>
              Competency Evaluation Record
            </h2>
            <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
              Ministry of Earth Sciences / India Meteorological Department Training Standard
            </div>
          </div>

          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={handlePrint} className="btn btn-secondary btn-sm">
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
            <button 
              onClick={() => setActiveModal(null)} 
              style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: "4px" }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Trainee Profile Bar */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "12px",
          padding: "16px",
          background: "var(--bg-card-subtle)",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--border-subtle)",
          marginBottom: "20px",
          fontSize: "0.8rem"
        }}>
          <div>
            <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>TRAINEE OFFICER</div>
            <div style={{ fontWeight: 700, color: "var(--text-primary)" }}>Officer Raghav K. B.</div>
            <div style={{ fontSize: "0.72rem", color: "var(--accent-primary)" }}>Cadet ID: IMD-MET-2024-482</div>
          </div>
          <div>
            <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>ASSIGNED ROLE TRACK</div>
            <div style={{ fontWeight: 700, color: "var(--text-primary)" }}>{currentRoleTrack.name}</div>
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{currentRoleTrack.division}</div>
          </div>
          <div>
            <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>OPERATIONAL READINESS</div>
            <div className="mono" style={{ fontSize: "1.1rem", fontWeight: 800, color: readinessScore >= 75 ? "var(--accent-emerald)" : "var(--accent-primary)" }}>
              {readinessScore}% (ORS Index)
            </div>
          </div>
          <div>
            <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>TIER LEVEL / XP</div>
            <div style={{ fontWeight: 700, color: currentLevel.color }}>
              L{currentLevel.level}: {currentLevel.name}
            </div>
            <div className="mono" style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>
              {xp} XP / Learning Points
            </div>
          </div>
        </div>

        {/* 3 Vectors Breakdown Table */}
        <div style={{ marginBottom: "20px" }}>
          <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--accent-primary)", marginBottom: "8px" }}>
            FRAC COMPETENCY MATRIX EVALUATION
          </div>

          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.78rem" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-subtle)", color: "var(--text-muted)", textAlign: "left" }}>
                <th style={{ padding: "8px 10px" }}>COMPETENCY NAME</th>
                <th style={{ padding: "8px 10px" }}>VECTOR</th>
                <th style={{ padding: "8px 10px" }}>ASSESSED SCORE</th>
                <th style={{ padding: "8px 10px" }}>BENCHMARK TARGET</th>
                <th style={{ padding: "8px 10px" }}>GAP (Δ)</th>
                <th style={{ padding: "8px 10px" }}>VERIFICATION SOURCE</th>
              </tr>
            </thead>
            <tbody>
              {competencyKeys.map((key, idx) => {
                const meta = COMPETENCY_METRICS[key];
                const userVal = competencyScores[key] || 0;
                const targetVal = currentRoleTrack.targets[key] || 70;
                const gap = targetVal - userVal;

                return (
                  <tr 
                    key={key} 
                    style={{ 
                      borderBottom: "1px solid var(--border-subtle)",
                      background: idx % 2 === 0 ? "var(--bg-card-subtle)" : "transparent"
                    }}
                  >
                    <td style={{ padding: "8px 10px", fontWeight: 600, color: "var(--text-primary)" }}>
                      {meta.name}
                    </td>
                    <td style={{ padding: "8px 10px" }}>
                      <span className="badge badge-slate" style={{ fontSize: "0.62rem" }}>
                        {meta.vector.toUpperCase()}
                      </span>
                    </td>
                    <td className="mono" style={{ padding: "8px 10px", fontWeight: 700, color: userVal >= 70 ? "#059669" : "var(--text-primary)" }}>
                      {userVal}%
                    </td>
                    <td className="mono" style={{ padding: "8px 10px", color: "var(--accent-primary)" }}>
                      {targetVal}%
                    </td>
                    <td className="mono" style={{ padding: "8px 10px", fontWeight: 700, color: gap > 0 ? "#DC2626" : "#059669" }}>
                      {gap > 0 ? `-${gap}%` : "Meets Target"}
                    </td>
                    <td style={{ padding: "8px 10px", color: "var(--text-muted)", fontSize: "0.7rem" }}>
                      {meta.assessmentSource}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Verification Certification Footer */}
        <div style={{
          padding: "14px",
          background: "rgba(16, 185, 129, 0.08)",
          border: "1px solid rgba(16, 185, 129, 0.3)",
          borderRadius: "var(--radius-md)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "0.75rem"
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#34D399", fontWeight: 700 }}>
              <ShieldCheck size={16} />
              <span>Certified Aligned with iGOT Karmayogi FRAC Standards</span>
            </div>
            <div style={{ color: "var(--text-secondary)", marginTop: "2px" }}>
              Electronic Hash: SHA256: 7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069
            </div>
          </div>
          <div style={{ textAlign: "right", color: "var(--text-muted)" }}>
            <div>Date: {new Date().toLocaleDateString()}</div>
            <div>Auth Status: Verified</div>
          </div>
        </div>

      </div>
    </div>
  );
};
