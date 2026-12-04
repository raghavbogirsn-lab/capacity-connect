import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import { 
  X, 
  Clock, 
  Award, 
  BookOpen, 
  CheckCircle, 
  Sparkles, 
  RotateCcw,
  Edit3,
  Paperclip,
  Image as ImageIcon,
  FileText,
  Download,
  ExternalLink
} from "lucide-react";

export const ModuleDetailModal = () => {
  const { 
    activeModal, 
    setActiveModal, 
    activeModuleData, 
    modulesList,
    completedModules, 
    handleCompleteModule,
    handleRestartModule,
    setEditingModuleData,
    userRole
  } = useApp();

  const [previewPhoto, setPreviewPhoto] = useState(null);

  if (activeModal !== "moduleDetail" || !activeModuleData) return null;

  const currentModule = modulesList?.find((m) => m.id === activeModuleData.id) || activeModuleData;
  const isCompleted = completedModules.includes(currentModule.id);
  const isInstructorOrAdmin = userRole === "trainer" || userRole === "admin";
  const hasPhotos = currentModule.photos && currentModule.photos.length > 0;
  const hasAttachments = currentModule.attachments && currentModule.attachments.length > 0;

  const formatFileSize = (bytes) => {
    if (!bytes || bytes === 0) return "0 KB";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  return (
    <div className="modal-overlay" onClick={() => setActiveModal(null)}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ padding: "28px", maxWidth: "720px", maxHeight: "90vh" }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px", flexWrap: "wrap" }}>
              <span className="mono badge badge-slate">{currentModule.id}</span>
              <span className="badge badge-cyan">{currentModule.category}</span>
              <span className="badge badge-emerald">+{currentModule.xpReward || 50} XP</span>
              {hasPhotos && <span className="badge badge-cyan"><ImageIcon size={10} /> {currentModule.photos.length} Photos</span>}
              {hasAttachments && <span className="badge badge-emerald"><Paperclip size={10} /> {currentModule.attachments.length} Files</span>}
            </div>
            <h2 style={{ fontSize: "1.25rem", fontWeight: 800, color: "var(--text-primary)" }}>
              {currentModule.title}
            </h2>
          </div>

          <button 
            onClick={() => setActiveModal(null)} 
            style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: "4px" }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Metadata info */}
        <div style={{
          display: "flex",
          gap: "16px",
          padding: "10px 14px",
          background: "var(--bg-card-subtle)",
          borderRadius: "var(--radius-sm)",
          border: "1px solid var(--border-subtle)",
          fontSize: "0.75rem",
          marginBottom: "16px",
          flexWrap: "wrap"
        }}>
          <div>Duration: <strong style={{ color: "var(--accent-primary)" }}>{currentModule.duration}</strong></div>
          <div>Level: <strong style={{ color: "var(--text-primary)" }}>{currentModule.level}</strong></div>
          <div>Competency: <strong style={{ color: "var(--accent-emerald)" }}>{currentModule.competencyVector}</strong></div>
        </div>

        {/* Overview */}
        <div style={{ marginBottom: "16px" }}>
          <h4 style={{ fontSize: "0.825rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "4px" }}>
            MODULE OVERVIEW & OPERATIONAL CONTEXT
          </h4>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", lineHeight: "1.45" }}>
            {currentModule.overview}
          </p>
        </div>

        {/* Syllabus breakdown */}
        <div style={{ marginBottom: "16px" }}>
          <h4 style={{ fontSize: "0.825rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "6px" }}>
            CURRICULUM TOPICS & PRACTICAL LABS
          </h4>
          <ul style={{ fontSize: "0.78rem", color: "var(--text-secondary)", paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "6px" }}>
            {(currentModule.syllabus || []).map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Attached Operational Photos & Imagery */}
        {hasPhotos && (
          <div style={{ marginBottom: "16px" }}>
            <h4 style={{ fontSize: "0.825rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <ImageIcon size={14} color="var(--accent-primary)" />
              <span>OPERATIONAL RADAR IMAGERY & CHARTS ({currentModule.photos.length})</span>
            </h4>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "10px" }}>
              {currentModule.photos.map((photo) => {
                const photoSrc = photo.url || photo.dataUrl;
                return (
                <div
                  key={photo.id}
                  onClick={() => setPreviewPhoto(photo)}
                  style={{
                    borderRadius: "var(--radius-md)",
                    overflow: "hidden",
                    border: "1px solid var(--border-medium)",
                    background: "var(--bg-card-inset)",
                    cursor: "pointer",
                    boxShadow: "var(--shadow-subtle)",
                    transition: "transform var(--transition-fast)"
                  }}
                  title="Click to view full image"
                >
                  <img
                    src={photoSrc}
                    alt={photo.name}
                    style={{ width: "100%", height: "95px", objectFit: "cover", display: "block" }}
                  />
                  <div style={{ padding: "6px 8px", fontSize: "0.68rem" }}>
                    <div style={{ fontWeight: 600, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {photo.name}
                    </div>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.62rem" }}>
                      {formatFileSize(photo.size)}
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Attached Documents & Manuals */}
        {hasAttachments && (
          <div style={{ marginBottom: "16px" }}>
            <h4 style={{ fontSize: "0.825rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <Paperclip size={14} color="var(--accent-emerald)" />
              <span>ATTACHED SOP DOCUMENTS & MANUALS ({currentModule.attachments.length})</span>
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {currentModule.attachments.map((file, idx) => {
                const fileSrc = file?.url || file?.dataUrl;
                const fileName = file?.name || `Document_${idx + 1}`;
                const downloadHref = fileSrc && !fileSrc.startsWith("data:")
                  ? `${fileSrc}${fileSrc.includes("?") ? "&" : "?"}download=${encodeURIComponent(fileName)}`
                  : fileSrc;
                return (
                <div
                  key={file?.id || idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "10px",
                    padding: "10px 12px",
                    background: "var(--bg-card-inset)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "var(--radius-sm)",
                    fontSize: "0.76rem"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", overflow: "hidden", minWidth: 0, flex: 1 }}>
                    <FileText size={15} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                    <span style={{ fontWeight: 600, color: "var(--text-primary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{fileName}</span>
                    <span className="mono" style={{ fontSize: "0.68rem", color: "var(--text-muted)", flexShrink: 0 }}>({formatFileSize(file?.size)})</span>
                  </div>

                  {fileSrc && (
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}>
                      <a
                        href={fileSrc}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                        style={{ padding: "4px 10px", fontSize: "0.72rem", gap: "4px" }}
                      >
                        <ExternalLink size={12} />
                        <span>View</span>
                      </a>
                      <a
                        href={downloadHref}
                        download={fileName}
                        className="btn btn-primary btn-sm"
                        style={{ padding: "4px 10px", fontSize: "0.72rem", gap: "4px" }}
                      >
                        <Download size={12} />
                        <span>Download</span>
                      </a>
                    </div>
                  )}
                </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Operational Takeaway */}
        <div style={{
          padding: "12px",
          background: "var(--accent-primary-subtle)",
          border: "1px solid var(--accent-primary-border)",
          borderRadius: "var(--radius-md)",
          fontSize: "0.76rem",
          marginBottom: "20px"
        }}>
          <strong style={{ color: "var(--accent-primary)" }}>Operational Takeaway: </strong>
          <span style={{ color: "var(--text-secondary)" }}>{currentModule.operationalTakeaway}</span>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            {isInstructorOrAdmin && (
              <button
                onClick={() => {
                  setEditingModuleData(currentModule);
                  setActiveModal("moduleEditor");
                }}
                className="btn btn-secondary btn-sm"
                style={{ 
                  fontSize: "0.78rem", 
                  borderColor: "var(--accent-primary-border)",
                  color: "var(--accent-primary)",
                  gap: "4px"
                }}
                title="Edit curriculum, syllabus topics, and attachments"
              >
                <Edit3 size={13} color="var(--accent-primary)" />
                <span>Edit Module</span>
              </button>
            )}

            {isCompleted && (
              <button
                onClick={() => {
                  handleRestartModule(currentModule.id);
                }}
                className="btn btn-secondary btn-sm"
                style={{ 
                  fontSize: "0.78rem", 
                  borderColor: "var(--accent-amber-border)",
                  color: "var(--accent-amber)",
                  gap: "6px"
                }}
                title="Reset completion status to retrain this module from the start"
              >
                <RotateCcw size={13} color="var(--accent-amber)" />
                <span>Restart Module</span>
              </button>
            )}
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={() => setActiveModal(null)} className="btn btn-secondary">
              Close Syllabus
            </button>
            <button
              onClick={() => {
                handleCompleteModule(currentModule.id);
                setActiveModal(null);
              }}
              disabled={isCompleted}
              className={isCompleted ? "btn btn-secondary" : "btn btn-primary"}
              style={{ opacity: isCompleted ? 0.6 : 1 }}
            >
              <span>{isCompleted ? "Already Completed" : "Mark as Completed (+50 XP)"}</span>
            </button>
          </div>
        </div>

        {/* Full Image Preview Overlay */}
        {previewPhoto && (
          <div 
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0, 0, 0, 0.85)",
              zIndex: 2000,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px"
            }}
            onClick={() => setPreviewPhoto(null)}
          >
            <div style={{ position: "relative", maxWidth: "90vw", maxHeight: "85vh" }} onClick={(e) => e.stopPropagation()}>
              <img
                src={previewPhoto.url || previewPhoto.dataUrl}
                alt={previewPhoto.name}
                style={{ maxWidth: "100%", maxHeight: "80vh", borderRadius: "var(--radius-md)", display: "block", boxShadow: "var(--shadow-float)" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px", color: "#FFFFFF" }}>
                <span style={{ fontSize: "0.85rem", fontWeight: 600 }}>{previewPhoto.name}</span>
                <button
                  onClick={() => setPreviewPhoto(null)}
                  className="btn btn-secondary btn-sm"
                  style={{ color: "#FFFFFF", borderColor: "rgba(255,255,255,0.3)" }}
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
