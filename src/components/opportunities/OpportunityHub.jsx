import React, { useState } from "react";
import { GOVERNMENT_SCHEMES, SCHEME_TABS, WORKFLOW_PIPELINE_STEPS } from "../../data/schemesData";
import { useApp } from "../../context/AppContext";
import { 
  Building2, 
  Search, 
  ExternalLink, 
  CheckCircle, 
  AlertTriangle, 
  Filter, 
  Sliders, 
  GraduationCap, 
  MapPin, 
  Users, 
  FileCheck, 
  ChevronRight,
  ShieldCheck,
  Briefcase,
  Coins
} from "lucide-react";

export const OpportunityHub = () => {
  const { addToast } = useApp();

  // User Profile Filter State
  const [userAge, setUserAge] = useState(24);
  const [userEducation, setUserEducation] = useState("B.Sc");
  const [userCategory, setUserCategory] = useState("General");
  const [userRegion, setUserRegion] = useState("Urban");
  const [activeTab, setActiveTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Eligibility evaluation logic
  const isEligible = (scheme) => {
    const crit = scheme.eligibilityCriteria;
    const ageMatch = userAge >= crit.minAge && userAge <= crit.maxAge;
    const eduMatch = crit.allowedEducation.some((edu) => 
      userEducation.toLowerCase().includes(edu.toLowerCase()) || edu.toLowerCase().includes(userEducation.toLowerCase())
    );
    const catMatch = crit.categories.includes(userCategory);
    const regMatch = crit.regions.includes(userRegion);

    return ageMatch && eduMatch && catMatch && regMatch;
  };

  const filteredSchemes = GOVERNMENT_SCHEMES.filter((scheme) => {
    const matchesTab = activeTab === "all" || scheme.categoryTab === activeTab;
    const matchesSearch = 
      scheme.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.ministry.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scheme.shortName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const handleExternalApply = (scheme) => {
    addToast(
      "Portal Redirect",
      `Redirecting to official ${scheme.ministry} portal: ${scheme.officialUrl}`,
      "info"
    );
    window.open(scheme.officialUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Top Header */}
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
            <span className="badge badge-emerald">CENTRAL GOVERNMENT OPPORTUNITY HUB</span>
            <span className="badge badge-cyan">10 VERIFIED CENTRAL SCHEMES</span>
          </div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "4px" }}>
            Government Scheme Discovery & Career Opportunities
          </h1>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
            Dynamic profile-matching engine connecting meteorological competencies with PMKVY 4.0, NATS, NAPS, FutureSkills PRIME, and NCS.
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span className="badge badge-cyan" style={{ fontSize: "0.78rem", padding: "6px 14px" }}>
            Source-First Verification Policy Enforced
          </span>
        </div>
      </div>

      {/* Mandatory Compliance Disclaimer Box */}
      <div className="compliance-banner">
        <AlertTriangle size={18} color="var(--accent-amber)" style={{ flexShrink: 0, marginTop: "2px" }} />
        <div>
          <strong style={{ color: "var(--accent-amber)" }}>MANDATORY LEGAL DISCLAIMER: </strong>
          <span>
            Based on the information provided in your profile, you may meet the listed eligibility criteria. 
            Capacity Connect is an educational facilitator and does not guarantee admissions or stipends. 
            Please verify current official guidelines, notification dates, and vacancy circulars directly on the official Ministry portals before applying.
          </span>
        </div>
      </div>

      {/* 10-Step Workflow Pipeline Visualizer */}
      <div className="glass-panel" style={{ padding: "20px" }}>
        <div style={{ fontSize: "0.825rem", fontWeight: 700, color: "var(--accent-primary)", marginBottom: "12px" }}>
          END-TO-END OPERATIONAL TALENT PIPELINE (10 STAGES)
        </div>
        
        <div style={{
          display: "flex",
          gap: "8px",
          overflowX: "auto",
          paddingBottom: "8px"
        }}>
          {WORKFLOW_PIPELINE_STEPS.map((s) => (
            <div
              key={s.step}
              style={{
                minWidth: "140px",
                padding: "10px 12px",
                background: "var(--bg-card-subtle)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-md)",
                fontSize: "0.72rem"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--accent-primary)", fontWeight: 700 }}>
                <span className="mono">0{s.step}</span>
                <span>{s.title}</span>
              </div>
              <p style={{ color: "var(--text-secondary)", marginTop: "4px", fontSize: "0.68rem", lineHeight: "1.35" }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Trainee Profile Matcher & Filter Sidebar */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: "20px" }}>
        
        {/* Profile Attributes Filter Panel */}
        <div className="glass-panel" style={{ padding: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
            <Sliders size={18} color="var(--accent-primary)" />
            <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
              Trainee Eligibility Profile Matcher
            </h3>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px", fontSize: "0.8rem" }}>
            {/* Age Slider */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
                <span style={{ color: "var(--text-secondary)" }}>Candidate Age</span>
                <span className="mono" style={{ fontWeight: 700, color: "var(--accent-primary)" }}>{userAge} Years</span>
              </div>
              <input
                type="range"
                min="15"
                max="55"
                value={userAge}
                onChange={(e) => setUserAge(Number(e.target.value))}
                style={{ width: "100%", cursor: "pointer" }}
              />
            </div>

            {/* Educational Qualification */}
            <div>
              <label style={{ display: "block", color: "var(--text-secondary)", marginBottom: "4px" }}>
                Educational Qualification
              </label>
              <select
                value={userEducation}
                onChange={(e) => setUserEducation(e.target.value)}
                style={{
                  width: "100%",
                  background: "var(--bg-card-inset)",
                  color: "var(--text-primary)",
                  border: "1px solid var(--border-medium)",
                  borderRadius: "var(--radius-sm)",
                  padding: "8px 10px",
                  fontSize: "0.8rem"
                }}
              >
                <option value="B.Sc">B.Sc (Physics / Math / IT / Meteorology)</option>
                <option value="Graduate">Graduate / B.Tech (Electronics / CS)</option>
                <option value="Diploma">Diploma Technician (Polytechnic)</option>
                <option value="12th">12th Standard (Science Stream)</option>
                <option value="10th">10th Standard / Matriculation</option>
              </select>
            </div>

            {/* Social Category */}
            <div>
              <label style={{ display: "block", color: "var(--text-secondary)", marginBottom: "4px" }}>
                Social Category Eligibility
              </label>
              <div style={{ display: "flex", gap: "6px" }}>
                {["General", "OBC", "SC", "ST", "EWS"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setUserCategory(cat)}
                    style={{
                      flex: 1,
                      padding: "6px 0",
                      background: userCategory === cat ? "var(--accent-primary-subtle)" : "var(--bg-card-subtle)",
                      border: userCategory === cat ? "1px solid var(--accent-primary-border)" : "1px solid var(--border-subtle)",
                      color: userCategory === cat ? "var(--accent-primary)" : "var(--text-secondary)",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      cursor: "pointer"
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Region (Urban vs Rural) */}
            <div>
              <label style={{ display: "block", color: "var(--text-secondary)", marginBottom: "4px" }}>
                Location / Operational Region
              </label>
              <div style={{ display: "flex", gap: "8px" }}>
                {["Urban", "Rural"].map((reg) => (
                  <button
                    key={reg}
                    onClick={() => setUserRegion(reg)}
                    style={{
                      flex: 1,
                      padding: "6px 0",
                      background: userRegion === reg ? "var(--accent-emerald-subtle)" : "var(--bg-card-subtle)",
                      border: userRegion === reg ? "1px solid var(--accent-emerald-border)" : "1px solid var(--border-subtle)",
                      color: userRegion === reg ? "var(--accent-emerald)" : "var(--text-secondary)",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      cursor: "pointer"
                    }}
                  >
                    {reg} Area
                  </button>
                ))}
              </div>
            </div>

            <div style={{
              padding: "10px",
              background: "rgba(255, 255, 255, 0.02)",
              borderRadius: "var(--radius-sm)",
              fontSize: "0.72rem",
              color: "var(--text-muted)"
            }}>
              Current Profile: {userAge} yrs • {userEducation} • {userCategory} • {userRegion} Region
            </div>
          </div>
        </div>

        {/* 4 Functional Category Tabs & Search */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          
          {/* Tabs row */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {SCHEME_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={activeTab === tab.id ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm"}
                style={{ fontSize: "0.75rem" }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div style={{ position: "relative" }}>
            <Search size={15} color="var(--text-muted)" style={{ position: "absolute", left: "12px", top: "11px" }} />
            <input
              type="text"
              placeholder="Search central schemes by title or ministry..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 12px 8px 36px",
                background: "var(--bg-card-inset)",
                border: "1px solid var(--border-medium)",
                borderRadius: "var(--radius-md)",
                color: "var(--text-primary)",
                fontSize: "0.825rem",
                outline: "none"
              }}
            />
          </div>

          <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
            Showing <strong>{filteredSchemes.length}</strong> government opportunities matching active filters.
          </div>
        </div>

      </div>

      {/* Scheme Cards Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 330px), 1fr))", gap: "20px" }}>
        {filteredSchemes.map((scheme) => {
          const matched = isEligible(scheme);

          return (
            <div
              key={scheme.id}
              className={matched ? "glass-panel glass-panel-emerald" : "glass-panel"}
              style={{
                padding: "22px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "16px",
                position: "relative"
              }}
            >
              <div>
                {/* Badges & Match Tag */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                  <span className="badge badge-slate" style={{ fontSize: "0.68rem" }}>
                    {scheme.shortName}
                  </span>
                  {matched ? (
                    <span className="badge badge-emerald">
                      <CheckCircle size={12} /> Matched Eligibility
                    </span>
                  ) : (
                    <span className="badge badge-slate">
                      Criteria Check Req
                    </span>
                  )}
                </div>

                {/* Scheme Title */}
                <h3 style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--text-primary)", lineHeight: "1.35", marginBottom: "4px" }}>
                  {scheme.title}
                </h3>

                <div style={{ fontSize: "0.72rem", color: "var(--accent-primary)", fontWeight: 600, marginBottom: "8px" }}>
                  {scheme.ministry}
                </div>

                <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", lineHeight: "1.4", marginBottom: "12px" }}>
                  {scheme.tagline}
                </p>

                {/* Funding / Stipend Pill */}
                <div style={{
                  padding: "8px 12px",
                  background: "var(--accent-amber-subtle)",
                  border: "1px solid var(--accent-amber-border)",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "0.75rem",
                  color: "var(--accent-amber)",
                  fontWeight: 600,
                  marginBottom: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px"
                }}>
                  <Coins size={14} color="var(--accent-amber)" />
                  <span>{scheme.stipendOrFunding}</span>
                </div>

                {/* Key Benefits List */}
                <ul style={{ fontSize: "0.74rem", color: "var(--text-secondary)", paddingLeft: "16px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  {scheme.keyBenefits.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              </div>

              {/* Bottom Card Source-First Footer */}
              <div>
                <div style={{
                  padding: "10px",
                  background: "var(--bg-card-inset)",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border-subtle)",
                  fontSize: "0.68rem",
                  color: "var(--text-muted)",
                  lineHeight: "1.35",
                  marginBottom: "12px"
                }}>
                  <div><strong>Source:</strong> Official Ministry Portal | Verified: {scheme.lastVerified}</div>
                  <div style={{ marginTop: "2px", fontStyle: "italic" }}>
                    "Based on profile data, you may meet criteria. Verify on official guidelines before applying."
                  </div>
                </div>

                <button
                  onClick={() => handleExternalApply(scheme)}
                  className="btn btn-primary"
                  style={{ width: "100%", fontSize: "0.78rem" }}
                >
                  <span>Apply via Official Ministry Portal</span>
                  <ExternalLink size={13} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
