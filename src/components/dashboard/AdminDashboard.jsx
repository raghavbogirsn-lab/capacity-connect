import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  ShieldCheck,
  Server,
  Cloud,
  Lock,
  Users,
  UserPlus,
  Activity,
  CheckCircle2,
  AlertTriangle,
  FileText,
  KeyRound,
  Download,
  Building2,
  Radio,
  ExternalLink,
  ChevronRight,
  Database
} from "lucide-react";

export const AdminDashboard = () => {
  const { 
    currentUser, 
    trainersList, 
    setActiveModal, 
    setActiveTab, 
    addToast,
    isOnline,
    toggleNetworkState 
  } = useApp();

  const [auditLogs] = useState([
    {
      id: "log_01",
      timestamp: "10:14:22 IST",
      event: "OAuth 2.0 Token Issued (Trainee Session)",
      sourceIp: "10.24.8.112 (MeghRaj Cloud VPC)",
      status: "Verified",
      severity: "info"
    },
    {
      id: "log_02",
      timestamp: "09:58:05 IST",
      event: "Trainer Cadre Induction Verified",
      sourceIp: "IMD HQ Mausam Bhawan Security Node",
      status: "STQC Compliant",
      severity: "success"
    },
    {
      id: "log_03",
      timestamp: "09:41:18 IST",
      event: "CIA Triad Integrity Check: Radar Doppler Telemetry",
      sourceIp: "45 Stations Heartbeat Sync",
      status: "Integrity 100%",
      severity: "info"
    },
    {
      id: "log_04",
      timestamp: "09:12:44 IST",
      event: "Parichay Gov SSO Gateway Handshake",
      sourceIp: "api.parichay.nic.in (Govt of India)",
      status: "Success",
      severity: "success"
    },
    {
      id: "log_05",
      timestamp: "08:30:00 IST",
      event: "PWA Local Cache Synchronization Check",
      sourceIp: "Encrypted IndexedDB Client Storage",
      status: "Synchronized",
      severity: "info"
    }
  ]);

  const handleExportAudit = () => {
    addToast(
      "STQC Audit Log Exported",
      "Official cryptographically signed audit trail downloaded for compliance review.",
      "success"
    );
  };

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
          background: "radial-gradient(circle, var(--accent-amber-subtle) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none"
        }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <span className="badge badge-amber" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                <ShieldCheck size={12} />
                <span>SYSTEM ADMINISTRATOR CONTROL CONSOLE</span>
              </span>
              <span className="badge badge-blue">INFRASTRUCTURE & CADRE</span>
            </div>

            <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
              Welcome, {currentUser.name}
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", maxWidth: "680px", marginTop: "4px" }}>
              Monitor system-wide health, induct and manage trainer faculty cadre, inspect STQC security telemetry, and verify MeghRaj Gov Cloud connectivity.
            </p>
          </div>

          {/* Primary Quick CTAs */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <button
              id="admin-btn-add-trainer"
              onClick={() => setActiveModal("addTrainer")}
              className="btn btn-primary"
              style={{ gap: "8px", padding: "10px 18px", fontSize: "0.84rem" }}
            >
              <UserPlus size={15} />
              <span>Add Trainer</span>
            </button>

            <button
              onClick={handleExportAudit}
              className="btn btn-secondary"
              style={{ gap: "8px", padding: "10px 18px", fontSize: "0.84rem" }}
              title="Export official STQC security logs"
            >
              <Download size={14} color="var(--accent-primary)" />
              <span>Export Audit Log</span>
            </button>
          </div>
        </div>

        {/* Key System Admin Telemetry Strip */}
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
              background: "var(--accent-emerald-subtle)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--accent-emerald)"
            }}>
              <Cloud size={20} />
            </div>
            <div>
              <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--text-primary)" }}>
                MeghRaj 99.98%
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600 }}>
                CLOUD SLA UPTIME
              </div>
            </div>
          </div>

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
                {trainersList.length}
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600 }}>
                REGISTERED CADRE TRAINERS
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
              <ShieldCheck size={20} />
            </div>
            <div>
              <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--text-primary)" }}>
                98.6%
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600 }}>
                STQC COMPLIANCE SCORE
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
              <Radio size={20} />
            </div>
            <div>
              <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--text-primary)" }}>
                45 Stations
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600 }}>
                DWR RADAR TELEMETRY
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Two-Column Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "24px" }}>
        
        {/* Left: STQC Security & Authentication Events */}
        <div className="card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h2 style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--text-primary)" }}>
                STQC Security & Audit Trail
              </h2>
              <p style={{ fontSize: "0.76rem", color: "var(--text-secondary)" }}>
                Real-time cryptographic access events, OAuth 2.0 gateway handshakes, and node verification.
              </p>
            </div>

            <button
              onClick={() => setActiveTab("security")}
              className="btn btn-secondary btn-sm"
              style={{ fontSize: "0.74rem" }}
            >
              Full Security Suite →
            </button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {auditLogs.map((log) => (
              <div
                key={log.id}
                style={{
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-md)",
                  padding: "12px 16px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px"
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)" }}>
                      {log.event}
                    </span>
                    <span className="badge badge-emerald" style={{ fontSize: "0.6rem" }}>
                      {log.status}
                    </span>
                  </div>

                  <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginTop: "2px", fontFamily: "var(--font-mono)" }}>
                    {log.sourceIp}
                  </div>
                </div>

                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                  {log.timestamp}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Cadre Faculty Quick Management */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          
          {/* Trainer Faculty Card */}
          <div className="card" style={{ padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>
                Trainer Cadre Roster
              </h3>
              <span className="badge badge-amber">{trainersList.length} Inducted</span>
            </div>
            <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginBottom: "14px" }}>
              Only System Administrators can induct new meteorological trainers, assign radar stations, and set faculty privileges.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "14px" }}>
              {trainersList.slice(0, 3).map((trainer) => (
                <div
                  key={trainer.id}
                  style={{
                    padding: "8px 10px",
                    background: "var(--bg-card-inset)",
                    borderRadius: "var(--radius-sm)",
                    border: "1px solid var(--border-subtle)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                  }}
                >
                  <div>
                    <div style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-primary)" }}>
                      {trainer.name}
                    </div>
                    <div style={{ fontSize: "0.67rem", color: "var(--accent-primary)" }}>
                      {trainer.specialisation}
                    </div>
                  </div>

                  <span className="badge badge-blue" style={{ fontSize: "0.58rem" }}>
                    {trainer.designation}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={() => setActiveModal("addTrainer")}
                className="btn btn-primary"
                style={{ flex: 1, justifyContent: "center", gap: "6px", fontSize: "0.8rem" }}
              >
                <UserPlus size={14} />
                <span>+ Add Trainer</span>
              </button>

              <button
                onClick={() => setActiveTab("trainers")}
                className="btn btn-secondary"
                style={{ flex: 1, justifyContent: "center", gap: "6px", fontSize: "0.8rem" }}
              >
                <Users size={14} />
                <span>Manage Cadre</span>
              </button>
            </div>
          </div>

          {/* Cloud Node Status Card */}
          <div className="card" style={{ padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <h3 style={{ fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)" }}>
                MeghRaj Cloud Nodes
              </h3>
              <span className="badge badge-emerald">All Systems Healthy</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.75rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 8px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-sm)" }}>
                <span>NIC Shastri Park (Primary Core)</span>
                <span style={{ color: "var(--accent-emerald)", fontWeight: 700 }}>Active</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 8px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-sm)" }}>
                <span>Hyderabad DR Centre (Hot Standby)</span>
                <span style={{ color: "var(--accent-emerald)", fontWeight: 700 }}>Synced</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 8px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-sm)" }}>
                <span>Chennai Coastal Radar Ingestion</span>
                <span style={{ color: "var(--accent-emerald)", fontWeight: 700 }}>Online</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
