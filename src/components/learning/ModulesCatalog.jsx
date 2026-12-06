import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { 
  BookOpen, 
  Clock, 
  CheckCircle, 
  Search, 
  Filter, 
  Award, 
  ArrowRight,
  Sparkles,
  Layers,
  RotateCcw,
  Plus,
  Edit3,
  ShieldCheck,
  Paperclip,
  Image as ImageIcon
} from "lucide-react";

export const ModulesCatalog = () => {
  const { 
    completedModules, 
    handleCompleteModule, 
    handleRestartModule, 
    setActiveModal, 
    setActiveModuleData,
    userRole,
    modulesList,
    setEditingModuleData
  } = useApp();

  const isInstructorOrAdmin = userRole === "trainer" || userRole === "admin";

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { id: "all", label: `All ${modulesList.length} Modules` },
    { id: "Functional: DWR", label: "Radar Operations & Calibration" },
    { id: "Domain: Severe Weather", label: "Severe Storms & Nowcasting" },
    { id: "Domain: Cyclone", label: "Cyclone Forecasting" },
    { id: "Domain: Aviation", label: "Aviation Meteorology" },
    { id: "Domain: Hydromet", label: "Hydromet & Agromet" },
    { id: "Behavioural", label: "Crisis Leadership & Compliance" }
  ];

  const filteredModules = modulesList.filter((mod) => {
    const matchesCategory = selectedCategory === "all" || mod.category.includes(selectedCategory.split(":")[0]);
    const matchesSearch = 
      mod.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mod.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mod.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleOpenDetail = (mod) => {
    setActiveModuleData(mod);
    setActiveModal("moduleDetail");
  };

  const handleOpenEditor = (mod = null) => {
    setEditingModuleData(mod);
    setActiveModal("moduleEditor");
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
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <span className="badge badge-cyan">{modulesList.length} OPERATIONAL MICRO-MODULES</span>
            <span className="badge badge-emerald">WMO & IMD SOP ALIGNED</span>
            {isInstructorOrAdmin && (
              <span className="badge badge-amber" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <ShieldCheck size={12} />
                <span>{userRole === "admin" ? "ADMINISTRATOR" : "TRAINER"} CADRE ACTIVE</span>
              </span>
            )}
          </div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "4px" }}>
            Meteorological Operations & Capacity Catalog
          </h1>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
            Hands-on learning units mapped directly to FRAC competency vectors. +50 XP / Learning Points per module.
          </p>
        </div>

        {/* Progress summary & Instructor Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          
          {/* UPLOAD NEW MODULE BUTTON - Only visible to Trainer & Admin */}
          {isInstructorOrAdmin && (
            <button
              id="catalog-upload-module-btn"
              onClick={() => handleOpenEditor(null)}
              className="btn btn-primary"
              style={{ gap: "8px", fontSize: "0.82rem" }}
            >
              <Plus size={15} />
              <span>Upload New Module</span>
            </button>
          )}

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            background: "var(--bg-card-subtle)",
            padding: "8px 16px",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border-subtle)"
          }}>
            <div>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>COMPLETION TRACKER</div>
              <div className="mono" style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--accent-emerald)" }}>
                {completedModules.length} / {modulesList.length} Done
              </div>
            </div>
            <Award size={24} color="var(--accent-emerald)" />
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center", justifyContent: "space-between" }}>
        
        {/* Category Pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={selectedCategory === cat.id ? "btn btn-primary btn-sm" : "btn btn-secondary btn-sm"}
              style={{ fontSize: "0.75rem", padding: "5px 12px" }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div style={{ position: "relative", flex: "1 1 220px", minWidth: 0, maxWidth: "100%" }}>
          <Search size={15} color="var(--text-muted)" style={{ position: "absolute", left: "10px", top: "10px" }} />
          <input
            type="text"
            placeholder={`Search ${modulesList.length} modules...`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: "100%",
              padding: "7px 12px 7px 32px",
              background: "var(--bg-card-inset)",
              border: "1px solid var(--border-medium)",
              borderRadius: "var(--radius-md)",
              color: "var(--text-primary)",
              fontSize: "0.8rem",
              outline: "none"
            }}
          />
        </div>

      </div>

      {/* Modules Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 310px), 1fr))", gap: "18px" }}>
        {filteredModules.map((mod) => {
          const isDone = completedModules.includes(mod.id);
          const photosArr = Array.isArray(mod.photos) ? mod.photos : [];
          const attachmentsArr = Array.isArray(mod.attachments) ? mod.attachments : [];
          const hasPhotos = photosArr.length > 0;
          const hasFiles = attachmentsArr.length > 0;

          return (
            <div
              key={mod.id}
              className={isDone ? "glass-panel glass-panel-emerald" : "glass-panel"}
              style={{
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "14px",
                position: "relative"
              }}
            >
              {/* Card Header */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span className="mono badge badge-slate" style={{ fontSize: "0.68rem" }}>
                      {mod.id}
                    </span>
                    {hasPhotos && (
                      <span className="badge badge-cyan" style={{ fontSize: "0.6rem", padding: "1px 6px" }}>
                        <ImageIcon size={10} /> {photosArr.length}
                      </span>
                    )}
                    {hasFiles && (
                      <span className="badge badge-emerald" style={{ fontSize: "0.6rem", padding: "1px 6px" }}>
                        <Paperclip size={10} /> {attachmentsArr.length}
                      </span>
                    )}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    {isDone ? (
                      <span className="badge badge-emerald">
                        <CheckCircle size={12} /> Completed
                      </span>
                    ) : (
                      <span className="badge badge-cyan">
                        +{mod.xpReward} XP
                      </span>
                    )}

                    {/* Quick Edit shortcut on header for Trainer / Admin */}
                    {isInstructorOrAdmin && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenEditor(mod);
                        }}
                        style={{
                          background: "var(--bg-card-subtle)",
                          border: "1px solid var(--border-subtle)",
                          borderRadius: "var(--radius-xs)",
                          color: "var(--accent-primary)",
                          padding: "3px 6px",
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "3px",
                          fontSize: "0.65rem",
                          fontWeight: 700
                        }}
                        title="Edit module"
                      >
                        <Edit3 size={11} />
                        <span>Edit</span>
                      </button>
                    )}
                  </div>
                </div>

                <h3 style={{ fontSize: "0.98rem", fontWeight: 700, color: "var(--text-primary)", lineHeight: "1.35", marginBottom: "6px" }}>
                  {mod.title}
                </h3>

                <p style={{ fontSize: "0.76rem", color: "var(--text-secondary)", lineHeight: "1.4" }}>
                  {mod.shortDesc}
                </p>

                {hasFiles && (
                  <button
                    type="button"
                    onClick={() => handleOpenDetail(mod)}
                    style={{
                      marginTop: "10px",
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "7px 10px",
                      borderRadius: "var(--radius-sm)",
                      background: "var(--accent-emerald-subtle)",
                      border: "1px solid var(--accent-emerald-border)",
                      color: "var(--accent-emerald)",
                      fontSize: "0.74rem",
                      fontWeight: 600,
                      cursor: "pointer"
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: "6px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      <Paperclip size={13} style={{ flexShrink: 0 }} />
                      <span>{attachmentsArr.length} PDF / SOP Attached: {attachmentsArr[0]?.name}</span>
                    </span>
                    <ArrowRight size={13} style={{ flexShrink: 0 }} />
                  </button>
                )}
              </div>

              {/* Card Footer Metadata & Actions */}
              <div>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.72rem",
                  color: "var(--text-muted)",
                  padding: "8px 0",
                  borderTop: "1px solid var(--border-glass)",
                  borderBottom: "1px solid var(--border-glass)",
                  marginBottom: "12px"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <Clock size={13} />
                    <span>{mod.duration}</span>
                  </div>
                  <div>Level: <span style={{ color: "var(--text-primary)" }}>{mod.level}</span></div>
                  <div><span style={{ color: "var(--accent-cyan)" }}>{mod.competencyVector}</span></div>
                </div>

                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <button
                    onClick={() => handleOpenDetail(mod)}
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1, fontSize: "0.75rem", minWidth: "105px" }}
                  >
                    <BookOpen size={13} />
                    <span>Syllabus</span>
                  </button>

                  {/* EDIT BUTTON - Only visible to Trainer & Admin */}
                  {isInstructorOrAdmin && (
                    <button
                      onClick={() => handleOpenEditor(mod)}
                      className="btn btn-secondary btn-sm"
                      style={{ 
                        fontSize: "0.75rem",
                        borderColor: "var(--accent-primary-border)",
                        color: "var(--accent-primary)",
                        gap: "4px"
                      }}
                      title="Edit this module's syllabus and attachments"
                    >
                      <Edit3 size={13} />
                      <span>Edit</span>
                    </button>
                  )}

                  {isDone ? (
                    <button
                      onClick={() => handleRestartModule(mod.id)}
                      className="btn btn-secondary btn-sm"
                      style={{ 
                        flex: 1, 
                        fontSize: "0.75rem", 
                        borderColor: "var(--accent-amber-border)",
                        color: "var(--accent-amber)",
                        gap: "6px",
                        minWidth: "90px"
                      }}
                      title="Restart this module to re-study curriculum and retake training"
                    >
                      <RotateCcw size={13} color="var(--accent-amber)" />
                      <span>Restart</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleCompleteModule(mod.id)}
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1, fontSize: "0.75rem", minWidth: "120px" }}
                    >
                      <span>Complete (+{mod.xpReward || 50} XP)</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
