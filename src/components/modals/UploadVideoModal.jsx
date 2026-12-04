import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  X,
  Upload,
  Video,
  FileVideo,
  CheckCircle2,
  AlertCircle,
  Clock,
  User,
  BookOpen,
  Award,
  Layers,
  Sparkles,
  Link,
  ShieldCheck
} from "lucide-react";

export const UploadVideoModal = () => {
  const { 
    activeModal, 
    setActiveModal, 
    handleAddVideoLecture, 
    modulesList, 
    currentUser, 
    addToast 
  } = useApp();

  const [formData, setFormData] = useState({
    moduleId: "M03",
    title: "",
    duration: "25 mins",
    difficulty: "Intermediate",
    description: "",
    topics: "Doppler Velocity Interpretation, Nyquist Unfolding, Staggered PRF",
    videoSourceType: "file", // 'file' | 'url'
    videoUrl: "",
    selectedFileName: null,
    fileSizeMb: null
  });

  const [dragOver, setDragOver] = useState(false);

  if (activeModal !== "uploadVideo") return null;

  const handleFileDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer ? e.dataTransfer.files : e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      setFormData((prev) => ({
        ...prev,
        selectedFileName: file.name,
        fileSizeMb: (file.size / (1024 * 1024)).toFixed(1)
      }));
      addToast("Video File Attached", `Attached "${file.name}" for processing.`, "info");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      addToast("Missing Title", "Please enter a title for the video lecture.", "warning");
      return;
    }

    const selectedMod = modulesList.find((m) => m.id === formData.moduleId);
    const parsedTopics = formData.topics
      ? formData.topics.split(",").map((t) => t.trim()).filter(Boolean)
      : [];

    handleAddVideoLecture({
      moduleId: formData.moduleId,
      moduleTitle: selectedMod ? selectedMod.title : `Module ${formData.moduleId}`,
      title: formData.title.trim(),
      instructor: currentUser?.name || "Trainer Faculty",
      instructorRole: currentUser?.badgeLabel || "Trainer",
      duration: formData.duration || "20 mins",
      difficulty: formData.difficulty,
      description: formData.description.trim() || `Operational video lecture for ${formData.moduleId}: ${selectedMod?.title}`,
      topics: parsedTopics.length > 0 ? parsedTopics : ["Doppler Radar Diagnostics", "Operational SOP"],
      videoFileName: formData.selectedFileName || "doppler_lecture_stream.mp4",
      videoUrl: formData.videoUrl || ""
    });

    // Reset & Close
    setFormData({
      moduleId: "M03",
      title: "",
      duration: "25 mins",
      difficulty: "Intermediate",
      description: "",
      topics: "Doppler Velocity Interpretation, Nyquist Unfolding, Staggered PRF",
      videoSourceType: "file",
      videoUrl: "",
      selectedFileName: null,
      fileSizeMb: null
    });

    setActiveModal(null);
  };

  return (
    <div className="modal-overlay" onClick={() => setActiveModal(null)}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ padding: "30px", maxWidth: "720px", maxHeight: "92vh" }}
      >
        {/* Top Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <span className="badge badge-emerald" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                <ShieldCheck size={12} />
                <span>FACULTY LECTURE PUBLISHING CONSOLE</span>
              </span>
              <span className="badge badge-blue">CURRICULUM MAPPED</span>
            </div>

            <h2 style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--text-primary)" }}>
              Upload & Publish Video Lecture
            </h2>
            <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: "2px" }}>
              Attach recorded masterclasses, tactical weather radar demonstrations, or simulation walkthroughs mapped to modules.
            </p>
          </div>

          <button 
            onClick={() => setActiveModal(null)} 
            style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: "6px" }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Upload Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          
          {/* Row 1: Module Picker & Difficulty */}
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
                <BookOpen size={12} />
                <span>SELECT ASSOCIATED MODULE *</span>
              </label>
              <select
                value={formData.moduleId}
                onChange={(e) => setFormData({ ...formData, moduleId: e.target.value })}
                required
                style={{ width: "100%" }}
              >
                {modulesList.map((mod) => (
                  <option key={mod.id} value={mod.id}>
                    {mod.id}: {mod.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
                <Layers size={12} />
                <span>COMPLEXITY LEVEL</span>
              </label>
              <select
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                style={{ width: "100%" }}
              >
                <option value="Foundational">Foundational</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced (Operational Command)</option>
              </select>
            </div>
          </div>

          {/* Row 2: Lecture Title */}
          <div>
            <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
              <Video size={12} />
              <span>VIDEO LECTURE TITLE *</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Doppler Velocity Fold Identification & Dual-PRF Algorithms"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              style={{ width: "100%" }}
            />
          </div>

          {/* Row 3: Estimated Duration & Instructor */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
                <Clock size={12} />
                <span>ESTIMATED DURATION</span>
              </label>
              <input
                type="text"
                placeholder="e.g. 24 mins"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                style={{ width: "100%" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
                <User size={12} />
                <span>LECTURER / INSTRUCTOR</span>
              </label>
              <input
                type="text"
                value={currentUser?.name || "Prof. Meera Kulkarni"}
                disabled
                style={{ width: "100%", background: "var(--bg-card-inset)", color: "var(--text-secondary)" }}
              />
            </div>
          </div>

          {/* Row 4: Drag & Drop Video File Attachment */}
          <div>
            <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "5px", marginBottom: "4px" }}>
              <FileVideo size={12} />
              <span>ATTACH LECTURE VIDEO FILE OR MP4 MEDIA</span>
            </label>

            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleFileDrop}
              style={{
                border: `2px dashed ${dragOver ? "var(--accent-primary)" : "var(--border-medium)"}`,
                borderRadius: "var(--radius-md)",
                padding: "24px 16px",
                textAlign: "center",
                background: dragOver ? "var(--accent-primary-subtle)" : "var(--bg-card-subtle)",
                transition: "all var(--transition-fast)",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px"
              }}
              onClick={() => document.getElementById("video-file-input").click()}
            >
              <input
                id="video-file-input"
                type="file"
                accept="video/*,.mp4,.webm,.mkv"
                style={{ display: "none" }}
                onChange={handleFileDrop}
              />

              <div style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: "var(--bg-card-inset)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--accent-primary)"
              }}>
                <Upload size={20} />
              </div>

              <div>
                <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  {formData.selectedFileName 
                    ? `Attached: ${formData.selectedFileName} (${formData.fileSizeMb} MB)`
                    : "Drag and drop your MP4/WebM video lecture here, or Browse"}
                </div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: "2px" }}>
                  Supports High-Definition Radar captures, animated slides, and voice-over lectures (Up to 500 MB)
                </div>
              </div>
            </div>
          </div>

          {/* Row 5: Description & Syllabus Coverage */}
          <div>
            <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
              LECTURE SYNOPSIS & OPERATIONAL TAKEAWAYS
            </label>
            <textarea
              rows="3"
              placeholder="Outline the core meteorological principles demonstrated, radar velocity signatures analyzed, and operational forecasting rules of thumb."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              style={{ width: "100%", resize: "vertical" }}
            />
          </div>

          {/* Row 6: Subtopics Tags */}
          <div>
            <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
              SUBTOPICS & RADAR SIGNATURES (Comma-separated)
            </label>
            <input
              type="text"
              placeholder="e.g. Velocity Dipoles, TVS Signatures, Nyquist Folding, CAP Dissemination"
              value={formData.topics}
              onChange={(e) => setFormData({ ...formData, topics: e.target.value })}
              style={{ width: "100%" }}
            />
          </div>

          {/* Action Footer */}
          <div style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid var(--border-subtle)",
            paddingTop: "16px",
            marginTop: "6px"
          }}>
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="btn btn-secondary"
            >
              Cancel
            </button>

            <button
              type="submit"
              id="upload-video-submit-btn"
              className="btn btn-primary"
              style={{ gap: "8px", padding: "10px 22px" }}
            >
              <Upload size={15} />
              <span>Publish Video Lecture</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
