import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Users,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Radio,
  Target,
  FileCheck,
  TrendingUp,
  AlertTriangle,
  Upload,
  Plus,
  Play,
  Sliders,
  ChevronRight,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Search
} from "lucide-react";

export const TrainerDashboard = () => {
  const { 
    currentUser, 
    modulesList, 
    setActiveModal, 
    setEditingModuleData, 
    setActiveTab, 
    addToast 
  } = useApp();

  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Simulated Trainee Cohort Evaluation Queue
  const [evaluationQueue, setEvaluationQueue] = useState([
    {
      id: "eval_01",
      traineeName: "Officer Raghav Kumar",
      traineeId: "IMD-TR-2026-884",
      station: "Delhi NCR DWR Station",
      task: "DWR Velocity Dipole & Tornado Vortex Signature (TVS)",
      score: 88,
      submittedTime: "12 mins ago",
      status: "pending_review",
      scenario: "Severe Storm Convective Core"
    },
    {
      id: "eval_02",
      traineeName: "Officer Sneha Deshmukh",
      traineeId: "IMD-TR-2026-902",
      station: "Mumbai Coastal Radar Centre",
      task: "Tropical Cyclone Intensity Estimator (Dvorak Technique)",
      score: 94,
      submittedTime: "35 mins ago",
      status: "approved",
      scenario: "Super Cyclonic Storm Amphan"
    },
    {
      id: "eval_03",
      traineeName: "Officer Alok Verma",
      traineeId: "IMD-TR-2026-781",
      station: "Kolkata Doppler Radar",
      task: "Hydrometeorological QPE vs Catchment Rain Gauge Calibration",
      score: 62,
      submittedTime: "1 hour ago",
      status: "needs_remediation",
      scenario: "Flash Flood Guidance SAsiaFFGS"
    },
    {
      id: "eval_04",
      traineeName: "Officer Priya Nair",
      traineeId: "IMD-TR-2026-815",
      station: "Chennai Coastal Station",
      task: "Aviation SIGMET & Low-Level Wind Shear Warning",
      score: 85,
      submittedTime: "2 hours ago",
      status: "approved",
      scenario: "Terminal Aerodrome Microburst"
    }
  ]);

  const handleApprove = (id) => {
    setEvaluationQueue((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "approved" } : item
      )
    );
    addToast("Trainee Assessment Approved", "Score verified and synced with Trainee FRAC dossier.", "success");
  };

  const handleDispatchDrill = () => {
    addToast(
      "Live Radar Simulation Dispatched",
      "Broadcasted 'Severe Hailstorm & Microburst Nowcasting' drill to all 248 active trainee terminals.",
      "info"
    );
  };

  const handleOpenUploadModule = () => {
    setEditingModuleData(null);
    setActiveModal("moduleEditor");
  };

  const filteredQueue = evaluationQueue.filter((item) => {
    const matchesSearch = 
      item.traineeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.station.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.task.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || item.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* 1. Header Hero Card */}
      <div className="card" style={{ padding: "26px 30px", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute",
          top: "-40px",
          right: "-40px",
          width: "240px",
          height: "240px",
          background: "radial-gradient(circle, var(--accent-emerald-subtle) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none"
        }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <span className="badge badge-emerald" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                <Users size={12} />
                <span>FACULTY & EVALUATOR COMMAND HUB</span>
              </span>
              <span className="badge badge-blue">IMD TRAINING DIVISION</span>
            </div>

            <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
              Welcome, {currentUser.name}
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", maxWidth: "680px", marginTop: "4px" }}>
              Oversee trainee cohort readiness, evaluate Doppler radar diagnostic assessments, publish micro-courses, and adjust FRAC competency vectors.
            </p>
          </div>

          {/* Primary Quick CTAs */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <button
              onClick={handleOpenUploadModule}
              className="btn btn-primary"
              style={{ gap: "8px", padding: "10px 18px", fontSize: "0.84rem" }}
            >
              <Upload size={15} />
              <span>Upload New Module</span>
            </button>

            <button
              onClick={handleDispatchDrill}
              className="btn btn-secondary"
              style={{ gap: "8px", padding: "10px 18px", fontSize: "0.84rem" }}
              title="Broadcast timed tactical exercise to all trainee consoles"
            >
              <Play size={14} color="var(--accent-primary)" />
              <span>Dispatch Radar Drill</span>
            </button>
          </div>
        </div>

        {/* Key Evaluator Metrics Strip */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "14px",
          marginTop: "24px",
          paddingTop: "20px",
          borderTop: "1px solid var(--border-subtle)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              width: "42px",
              height: "42px",
              borderRadius: "10px",
              background: "var(--accent-primary-subtle)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--accent-primary)"
            }}>
              <Users size={20} />
            </div>
            <div>
              <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--text-primary)" }}>
                248
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600 }}>
                ACTIVE TRAINEE OFFICERS
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              width: "42px",
              height: "42px",
              borderRadius: "10px",
              background: "var(--accent-emerald-subtle)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--accent-emerald)"
            }}>
              <Target size={20} />
            </div>
            <div>
              <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--text-primary)" }}>
                87.4%
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600 }}>
                AVG RADAR ACCURACY
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              width: "42px",
              height: "42px",
              borderRadius: "10px",
              background: "var(--accent-amber-subtle)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--accent-amber)"
            }}>
              <Clock size={20} />
            </div>
            <div>
              <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--text-primary)" }}>
                {evaluationQueue.filter(q => q.status === "pending_review").length}
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600 }}>
                PENDING EVALUATIONS
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{
              width: "42px",
              height: "42px",
              borderRadius: "10px",
              background: "var(--bg-card-subtle)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-primary)"
            }}>
              <BookOpen size={20} />
            </div>
            <div>
              <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--text-primary)" }}>
                {modulesList.length}
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600 }}>
                CURRICULUM MODULES
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Two-Column Workstation Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "24px" }}>
        
        {/* Left: Trainee Assessment & Grading Queue */}
        <div className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
            <div>
              <h2 style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--text-primary)" }}>
                Trainee Evaluation & Grading Queue
              </h2>
              <p style={{ fontSize: "0.76rem", color: "var(--text-secondary)" }}>
                Review live exercise submissions, verify Doppler velocity interpretations, and approve certifications.
              </p>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              {["all", "pending_review", "approved", "needs_remediation"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`badge ${filterStatus === status ? "badge-blue" : "badge-slate"}`}
                  style={{ cursor: "pointer", textTransform: "capitalize", padding: "4px 8px", border: "none" }}
                >
                  {status.replace("_", " ")}
                </button>
              ))}
            </div>
          </div>

          {/* Search Submissions */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            background: "var(--bg-card-inset)",
            borderRadius: "var(--radius-sm)",
            padding: "8px 12px",
            border: "1px solid var(--border-subtle)"
          }}>
            <Search size={14} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search by trainee name, station or diagnostic task..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                background: "transparent",
                border: "none",
                outline: "none",
                width: "100%",
                fontSize: "0.8rem",
                color: "var(--text-primary)"
              }}
            />
          </div>

          {/* Submissions List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {filteredQueue.map((item) => (
              <div
                key={item.id}
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-md)",
                  padding: "14px 16px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                  transition: "border-color var(--transition-fast)"
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--text-primary)" }}>
                      {item.traineeName}
                    </span>
                    <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                      {item.traineeId}
                    </span>
                  </div>

                  <div style={{ fontSize: "0.78rem", color: "var(--accent-primary)", fontWeight: 600, marginTop: "2px" }}>
                    {item.task}
                  </div>

                  <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                    {item.station} • <span style={{ color: "var(--text-muted)" }}>{item.submittedTime}</span>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "1.1rem", fontWeight: 800, color: item.score >= 80 ? "var(--accent-emerald)" : item.score >= 65 ? "var(--accent-amber)" : "var(--accent-rose)" }}>
                      {item.score}%
                    </div>
                    <span className={`badge ${
                      item.status === "approved" 
                        ? "badge-emerald" 
                        : item.status === "needs_remediation" 
                        ? "badge-rose" 
                        : "badge-amber"
                    }`} style={{ fontSize: "0.62rem" }}>
                      {item.status.replace("_", " ")}
                    </span>
                  </div>

                  {item.status === "pending_review" && (
                    <button
                      onClick={() => handleApprove(item.id)}
                      className="btn btn-primary btn-sm"
                      style={{ padding: "6px 12px", fontSize: "0.74rem", gap: "4px" }}
                    >
                      <CheckCircle2 size={13} />
                      <span>Approve</span>
                    </button>
                  )}
                </div>
              </div>
            ))}

            {filteredQueue.length === 0 && (
              <div style={{ padding: "24px", textAlign: "center", color: "var(--text-muted)", fontSize: "0.82rem" }}>
                No submissions matching your filter criteria.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Faculty Curriculum & What-If Controls */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          
          {/* Quick Curriculum Authoring Card */}
          <div className="card" style={{ padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>
                Curriculum Authoring
              </h3>
              <span className="badge badge-blue">{modulesList.length} Active</span>
            </div>
            <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginBottom: "14px" }}>
              As a certified trainer, you have write access to author new micro-courses and edit syllabus content.
            </p>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <button
                onClick={handleOpenUploadModule}
                className="btn btn-primary"
                style={{ width: "100%", justifyContent: "center", gap: "8px", fontSize: "0.82rem" }}
              >
                <Plus size={15} />
                <span>Upload New Micro-Course</span>
              </button>

              <button
                onClick={() => setActiveTab("modules")}
                className="btn btn-secondary"
                style={{ width: "100%", justifyContent: "center", gap: "8px", fontSize: "0.82rem" }}
              >
                <BookOpen size={14} />
                <span>Manage & Edit Modules</span>
              </button>
            </div>
          </div>

          {/* Evaluator What-If Competency Adjuster Shortcut */}
          <div className="card" style={{ padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>
                What-If Competency Engine
              </h3>
              <span className="badge badge-emerald">FRAC Model</span>
            </div>
            <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginBottom: "14px" }}>
              Calibrate and stress-test the 12-axis FRAC competency radar to evaluate cohort promotions and remediation triggers.
            </p>

            <button
              onClick={() => setActiveTab("competency")}
              className="btn btn-secondary"
              style={{ width: "100%", justifyContent: "center", gap: "8px", fontSize: "0.82rem" }}
            >
              <Sliders size={14} color="var(--accent-primary)" />
              <span>Open FRAC Spider Simulator</span>
            </button>
          </div>

          {/* DWR Radar Simulator Dispatcher */}
          <div className="card" style={{ padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>
                Radar Simulator Testing
              </h3>
              <span className="badge badge-blue">60 FPS</span>
            </div>
            <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginBottom: "14px" }}>
              Test tactical radar sweeps and Doppler velocities before assigning scenario drills to trainees.
            </p>

            <button
              onClick={() => setActiveTab("radar")}
              className="btn btn-secondary"
              style={{ width: "100%", justifyContent: "center", gap: "8px", fontSize: "0.82rem" }}
            >
              <Radio size={14} color="var(--accent-primary)" />
              <span>Launch 60 FPS DWR Simulator</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
