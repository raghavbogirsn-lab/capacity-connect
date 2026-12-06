import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  UserPlus,
  Users,
  ShieldCheck,
  Search,
  Award,
  GraduationCap,
  Calendar,
  Briefcase,
  MapPin,
  Mail,
  Phone,
  Building2,
  Trash2,
  CheckCircle2,
  ExternalLink,
  Filter
} from "lucide-react";

export const TrainerCadreManagement = () => {
  const { 
    trainersList, 
    handleDeleteTrainer, 
    setActiveModal, 
    userRole 
  } = useApp();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialisation, setSelectedSpecialisation] = useState("all");

  const specialisations = [
    "all",
    "Doppler Weather Radar (DWR) Diagnostics",
    "Tropical Cyclone Track & Intensity Modeling",
    "Severe Convective Storms & Nowcasting",
    "Aviation Meteorological Hazards & SIGMET",
    "Numerical Weather Prediction (NWP) Data Assimilation"
  ];

  const filteredTrainers = trainersList.filter((trainer) => {
    const matchesSearch = 
      trainer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      trainer.specialisation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (trainer.assignedStation && trainer.assignedStation.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (trainer.education && trainer.education.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesSpec = 
      selectedSpecialisation === "all" || 
      trainer.specialisation === selectedSpecialisation;

    return matchesSearch && matchesSpec;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header Banner */}
      <div className="card" style={{ padding: "28px", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute",
          top: "-30px",
          right: "-30px",
          width: "200px",
          height: "200px",
          background: "radial-gradient(circle, var(--accent-primary-subtle) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none"
        }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <span className="badge badge-amber" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                <ShieldCheck size={12} />
                <span>SYSTEM ADMINISTRATOR PRIVILEGE</span>
              </span>
              <span className="badge badge-blue">IMD CADRE MANAGEMENT</span>
            </div>

            <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
              Trainer & Evaluator Cadre Faculty
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", maxWidth: "700px", marginTop: "4px" }}>
              Roster of certified meteorological instructors, radar evaluators, and nowcasting mentors.
              Authorized System Administrators can induct new trainers with verified qualifications and operational credentials.
            </p>
          </div>

          {/* Add Trainer Primary CTA */}
          <button
            id="btn-add-trainer-main"
            onClick={() => setActiveModal("addTrainer")}
            className="btn btn-primary"
            style={{
              padding: "10px 22px",
              fontSize: "0.85rem",
              fontWeight: 700,
              gap: "8px",
              boxShadow: "0 4px 14px rgba(22, 140, 131, 0.28)"
            }}
          >
            <UserPlus size={16} />
            <span>Add Trainer</span>
          </button>
        </div>

        {/* Quick Cadre Metrics */}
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
                {trainersList.length}
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600 }}>
                REGISTERED TRAINERS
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
              <CheckCircle2 size={20} />
            </div>
            <div>
              <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--text-primary)" }}>
                100%
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600 }}>
                ACTIVE OPERATIONAL CADRE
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
              <Building2 size={20} />
            </div>
            <div>
              <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--text-primary)" }}>
                Pan-India
              </div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600 }}>
                DWR & NWFC STATIONS
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="card" style={{ padding: "16px 20px" }}>
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: "1 1 320px", minWidth: "260px" }}>
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search by trainer name, specialisation, qualification or station..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                background: "transparent",
                border: "none",
                outline: "none",
                fontSize: "0.85rem",
                color: "var(--text-primary)"
              }}
            />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Filter size={14} color="var(--text-muted)" />
            <span style={{ fontSize: "0.74rem", color: "var(--text-muted)", fontWeight: 600 }}>Filter:</span>
            <select
              value={selectedSpecialisation}
              onChange={(e) => setSelectedSpecialisation(e.target.value)}
              style={{
                fontSize: "0.78rem",
                padding: "6px 12px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-subtle)",
                background: "var(--bg-card-subtle)",
                color: "var(--text-primary)"
              }}
            >
              <option value="all">All Specialisations ({trainersList.length})</option>
              {specialisations.filter(s => s !== "all").map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Trainer Cards Roster Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
        gap: "20px"
      }}>
        {filteredTrainers.map((trainer) => (
          <div
            key={trainer.id}
            className="card"
            style={{
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "transform var(--transition-fast), border-color var(--transition-fast)",
              position: "relative"
            }}
          >
            {/* Top Identity Block */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    background: "linear-gradient(135deg, var(--accent-primary) 0%, #263F3B 100%)",
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: "1.1rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 10px rgba(22, 140, 131, 0.25)"
                  }}>
                    {trainer.name.split(" ").map(n => n[0]).filter(Boolean).slice(0, 2).join("")}
                  </div>

                  <div>
                    <h3 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1.2 }}>
                      {trainer.name}
                    </h3>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "3px" }}>
                      <span className="badge badge-blue" style={{ fontSize: "0.68rem" }}>
                        {trainer.designation || "Trainer"}
                      </span>
                      <span className="badge badge-emerald" style={{ fontSize: "0.65rem" }}>
                        {trainer.status || "Active Duty"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Delete button (Admin privilege) */}
                <button
                  onClick={() => handleDeleteTrainer(trainer.id)}
                  title="Remove trainer from cadre"
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "var(--text-muted)",
                    cursor: "pointer",
                    padding: "6px",
                    borderRadius: "var(--radius-sm)",
                    transition: "color var(--transition-fast)"
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-rose)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {/* Specialisation Pill */}
              <div style={{
                background: "var(--bg-card-subtle)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-sm)",
                padding: "8px 12px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "16px"
              }}>
                <Award size={14} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-primary)" }}>
                  {trainer.specialisation}
                </div>
              </div>

              {/* Detailed Trainer Attributes */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.77rem", color: "var(--text-secondary)" }}>
                
                {/* Education */}
                <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                  <GraduationCap size={14} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                  <span>
                    <strong style={{ color: "var(--text-primary)" }}>Education: </strong>
                    {trainer.education}
                  </span>
                </div>

                {/* Experience */}
                <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                  <Briefcase size={14} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                  <span>
                    <strong style={{ color: "var(--text-primary)" }}>Experience: </strong>
                    {trainer.experience}
                  </span>
                </div>

                {/* Age & Date of Birth */}
                <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                  <Calendar size={14} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                  <span>
                    <strong style={{ color: "var(--text-primary)" }}>Age: </strong>
                    {trainer.age} yrs &nbsp;|&nbsp; 
                    <strong style={{ color: "var(--text-primary)" }}> DOB: </strong>
                    <span style={{ fontFamily: "var(--font-mono)" }}>{trainer.dob}</span>
                  </span>
                </div>

                {/* Station */}
                {trainer.assignedStation && (
                  <div style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                    <Building2 size={14} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                    <span>
                      <strong style={{ color: "var(--text-primary)" }}>Station: </strong>
                      {trainer.assignedStation}
                    </span>
                  </div>
                )}

                {/* Contact: Email & Phone */}
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: "6px",
                  padding: "8px 10px",
                  background: "var(--bg-canvas)",
                  borderRadius: "var(--radius-sm)",
                  marginTop: "4px"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                    <Mail size={13} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem" }}>{trainer.email}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                    <Phone size={13} color="var(--accent-emerald)" style={{ flexShrink: 0 }} />
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.74rem" }}>{trainer.phone}</span>
                  </div>
                </div>

                {/* Address */}
                {trainer.address && (
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "9px", marginTop: "2px" }}>
                    <MapPin size={14} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: "2px" }} />
                    <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", lineHeight: 1.3 }}>
                      {trainer.address}
                    </span>
                  </div>
                )}

              </div>
            </div>

            {/* Bottom Status bar */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid var(--border-subtle)",
              marginTop: "16px",
              paddingTop: "12px"
            }}>
              <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                ID: <span style={{ fontFamily: "var(--font-mono)" }}>{trainer.id}</span>
              </span>

              <span className="badge badge-slate" style={{ fontSize: "0.68rem" }}>
                FRAC Certified Evaluator
              </span>
            </div>

          </div>
        ))}

        {filteredTrainers.length === 0 && (
          <div className="card" style={{
            gridColumn: "1 / -1",
            padding: "48px 24px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px"
          }}>
            <Users size={36} color="var(--text-muted)" />
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)" }}>
              No Trainers Found
            </h3>
            <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", maxWidth: "420px" }}>
              {searchTerm 
                ? "No trainer matches your search query. Try clearing the search or filter."
                : "No trainers registered yet. Click 'Add Trainer' to induct your first cadre trainer."}
            </p>
            <button
              onClick={() => setActiveModal("addTrainer")}
              className="btn btn-primary btn-sm"
              style={{ gap: "6px", marginTop: "8px" }}
            >
              <UserPlus size={14} />
              <span>Add Trainer</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
