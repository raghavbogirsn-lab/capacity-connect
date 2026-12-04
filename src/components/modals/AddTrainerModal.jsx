import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { 
  X, 
  UserPlus, 
  User, 
  GraduationCap, 
  Calendar, 
  Briefcase, 
  MapPin, 
  Mail, 
  Phone, 
  Award, 
  Building2,
  ShieldCheck,
  Sparkles
} from "lucide-react";

export const AddTrainerModal = () => {
  const { 
    activeModal, 
    setActiveModal, 
    handleAddTrainer, 
    userRole, 
    addToast 
  } = useApp();

  const [formData, setFormData] = useState({
    name: "",
    designation: "Trainer / Meteorological Specialist",
    specialisation: "Doppler Weather Radar (DWR) Diagnostics",
    education: "M.Sc. / Ph.D. in Atmospheric Sciences",
    age: 38,
    experience: "10+ Years Operational Weather Service",
    dob: "1988-06-15",
    email: "",
    phone: "",
    address: "",
    assignedStation: "National Weather Forecasting Centre (NWFC), New Delhi"
  });

  if (activeModal !== "addTrainer") return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      addToast("Missing Name", "Please enter the trainer's full name.", "warning");
      return;
    }

    if (!formData.email.trim()) {
      addToast("Missing Email", "Please enter a valid official email address.", "warning");
      return;
    }

    handleAddTrainer({
      ...formData,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      address: formData.address.trim(),
      education: formData.education.trim(),
      experience: formData.experience.trim(),
      specialisation: formData.specialisation.trim(),
      designation: formData.designation.trim(),
      age: Number(formData.age) || 35
    });

    // Reset form & close modal
    setFormData({
      name: "",
      designation: "Trainer / Meteorological Specialist",
      specialisation: "Doppler Weather Radar (DWR) Diagnostics",
      education: "M.Sc. / Ph.D. in Atmospheric Sciences",
      age: 38,
      experience: "10+ Years Operational Weather Service",
      dob: "1988-06-15",
      email: "",
      phone: "",
      address: "",
      assignedStation: "National Weather Forecasting Centre (NWFC), New Delhi"
    });

    setActiveModal(null);
  };

  return (
    <div className="modal-overlay" onClick={() => setActiveModal(null)}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ padding: "30px", maxWidth: "760px", maxHeight: "92vh" }}
      >
        {/* Modal Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <span className="badge badge-amber" style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                <ShieldCheck size={12} />
                <span>SYSTEM ADMINISTRATOR CADRE PRIVILEGE</span>
              </span>
              <span className="badge badge-emerald">FACULTY INDUCTION</span>
            </div>
            <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--text-primary)" }}>
              Add & Register New Cadre Trainer
            </h2>
            <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginTop: "2px" }}>
              Induct certified meteorological specialists and evaluators into the Capacity Connect Trainer Cadre.
            </p>
          </div>

          <button 
            onClick={() => setActiveModal(null)} 
            style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: "6px" }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Trainer Registration Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          
          {/* Row 1: Full Name & Designation */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
                <User size={12} />
                <span>TRAINER FULL NAME *</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Dr. Rajeshwari V. Nair"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                style={{ width: "100%" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
                <Briefcase size={12} />
                <span>DESIGNATION *</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Senior Radar Trainer / Chief Meteorologist"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                required
                style={{ width: "100%" }}
              />
            </div>
          </div>

          {/* Row 2: Specialisation & Education */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
                <Award size={12} />
                <span>SPECIALISATION AREA *</span>
              </label>
              <select
                value={formData.specialisation}
                onChange={(e) => setFormData({ ...formData, specialisation: e.target.value })}
                style={{ width: "100%" }}
              >
                <option value="Doppler Weather Radar (DWR) Diagnostics">Doppler Weather Radar (DWR) Diagnostics</option>
                <option value="Tropical Cyclone Track & Intensity Modeling">Tropical Cyclone Track & Intensity Modeling</option>
                <option value="Severe Convective Storms & Nowcasting">Severe Convective Storms & Nowcasting (≤ 6 hrs)</option>
                <option value="Aviation Meteorological Hazards & SIGMET">Aviation Meteorological Hazards & SIGMET</option>
                <option value="Numerical Weather Prediction (NWP) Data Assimilation">Numerical Weather Prediction (NWP) Data Assimilation</option>
                <option value="Hydrometeorological Flood & Flash Flood Modeling">Hydrometeorological Flood & Flash Flood Modeling</option>
                <option value="Satellite Meteorology & Insat-3D/3DR Interpretation">Satellite Meteorology & Insat-3D/3DR Interpretation</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
                <GraduationCap size={12} />
                <span>EDUCATION & HIGHEST QUALIFICATION *</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Ph.D. Atmospheric Physics / M.Sc. Meteorology"
                value={formData.education}
                onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                required
                style={{ width: "100%" }}
              />
            </div>
          </div>

          {/* Row 3: Age, Date of Birth & Experience */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 140px), 1fr))", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
                AGE *
              </label>
              <input
                type="number"
                min="24"
                max="75"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                required
                style={{ width: "100%", fontFamily: "var(--font-mono)" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
                <Calendar size={12} />
                <span>DATE OF BIRTH *</span>
              </label>
              <input
                type="date"
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                required
                style={{ width: "100%", fontFamily: "var(--font-mono)" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
                OPERATIONAL EXPERIENCE *
              </label>
              <input
                type="text"
                placeholder="e.g. 14 Years IMD Radar Network Operations"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                required
                style={{ width: "100%" }}
              />
            </div>
          </div>

          {/* Row 4: Email & Phone Number */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
                <Mail size={12} />
                <span>OFFICIAL EMAIL ADDRESS *</span>
              </label>
              <input
                type="email"
                placeholder="e.g. rajeshwari.nair@imd.gov.in"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                style={{ width: "100%" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
                <Phone size={12} />
                <span>OFFICIAL CONTACT PHONE *</span>
              </label>
              <input
                type="tel"
                placeholder="e.g. +91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                style={{ width: "100%", fontFamily: "var(--font-mono)" }}
              />
            </div>
          </div>

          {/* Row 5: Station Assignment */}
          <div>
            <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
              <Building2 size={12} />
              <span>ASSIGNED OPERATIONAL METEOROLOGICAL STATION / CENTRE</span>
            </label>
            <input
              type="text"
              placeholder="e.g. National Weather Forecasting Centre (NWFC), Mausam Bhawan, New Delhi"
              value={formData.assignedStation}
              onChange={(e) => setFormData({ ...formData, assignedStation: e.target.value })}
              style={{ width: "100%" }}
            />
          </div>

          {/* Row 6: Address */}
          <div>
            <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
              <MapPin size={12} />
              <span>RESIDENTIAL / OFFICIAL MAILING ADDRESS *</span>
            </label>
            <textarea
              rows="2"
              placeholder="Full official mailing address, building, district, state, and PIN code."
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
              style={{ width: "100%", resize: "vertical" }}
            />
          </div>

          {/* Action Buttons Footer */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid var(--border-subtle)",
            paddingTop: "18px",
            marginTop: "6px"
          }}>
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="btn btn-secondary"
            >
              Cancel
            </button>

            {/* Submit Button: Add Trainer */}
            <button
              type="submit"
              className="btn btn-primary"
              style={{ gap: "8px", padding: "10px 24px" }}
            >
              <UserPlus size={16} />
              <span>Add Trainer</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
