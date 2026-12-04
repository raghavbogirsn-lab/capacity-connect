import React, { useState, useEffect, useRef } from "react";
import { useApp } from "../../context/AppContext";
import { isSupabaseConfigured } from "../../lib/supabaseClient";
import { uploadModuleAssetToStorage } from "../../lib/supabaseSync";
import { 
  X, 
  Upload, 
  Image as ImageIcon, 
  FileText, 
  Paperclip, 
  Trash2, 
  Plus, 
  CheckCircle, 
  AlertCircle,
  Sparkles,
  ShieldCheck,
  Eye
} from "lucide-react";

export const ModuleEditorModal = () => {
  const { 
    activeModal, 
    setActiveModal, 
    editingModuleData, 
    handleAddModule, 
    handleUpdateModule, 
    handleDeleteModule,
    userRole,
    modulesList,
    addToast,
    isOnline
  } = useApp();

  const isEditMode = Boolean(editingModuleData);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [savingModule, setSavingModule] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    id: "",
    title: "",
    category: "Functional: DWR",
    duration: "45 mins",
    level: "Foundational",
    xpReward: 50,
    shortDesc: "",
    overview: "",
    competencyVector: "Functional: DWR Operation",
    syllabus: [""],
    operationalTakeaway: "",
    attachments: [],
    photos: []
  });

  const photoInputRef = useRef(null);
  const fileInputRef = useRef(null);

  // Initialize form when editing or opening
  useEffect(() => {
    if (activeModal === "moduleEditor") {
      if (editingModuleData) {
        setFormData({
          id: editingModuleData.id || "",
          title: editingModuleData.title || "",
          category: editingModuleData.category || "Functional: DWR",
          duration: editingModuleData.duration || "45 mins",
          level: editingModuleData.level || "Foundational",
          xpReward: editingModuleData.xpReward || 50,
          shortDesc: editingModuleData.shortDesc || "",
          overview: editingModuleData.overview || "",
          competencyVector: editingModuleData.competencyVector || "Functional: DWR Operation",
          syllabus: editingModuleData.syllabus && editingModuleData.syllabus.length > 0 
            ? [...editingModuleData.syllabus] 
            : ["Unit 1: Fundamentals"],
          operationalTakeaway: editingModuleData.operationalTakeaway || "",
          attachments: editingModuleData.attachments ? [...editingModuleData.attachments] : [],
          photos: editingModuleData.photos ? [...editingModuleData.photos] : []
        });
      } else {
        // New Module Defaults
        const nextNum = modulesList.length + 1;
        const nextId = `M${String(nextNum).padStart(2, "0")}`;
        setFormData({
          id: nextId,
          title: "",
          category: "Functional: DWR",
          duration: "45 mins",
          level: "Foundational",
          xpReward: 50,
          shortDesc: "",
          overview: "",
          competencyVector: "Functional: DWR Operation",
          syllabus: ["Unit 1: Overview & Theoretical Foundations", "Unit 2: Tactical Procedures & Calibration"],
          operationalTakeaway: "",
          attachments: [],
          photos: []
        });
      }
    }
  }, [activeModal, editingModuleData, modulesList.length]);

  if (activeModal !== "moduleEditor") return null;

  // Format bytes to KB/MB
  const formatFileSize = (bytes) => {
    if (!bytes || bytes === 0) return "0 KB";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

  const readFileAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => resolve(event.target.result);
      reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
      reader.readAsDataURL(file);
    });

  // Handle Photo Attachment (uploads to Supabase Storage when online)
  const handlePhotoUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploadingMedia(true);
    try {
      for (const file of files) {
        if (!file.type.startsWith("image/")) {
          addToast("Invalid File Type", `${file.name} is not an image.`, "warning");
          continue;
        }

        if (isSupabaseConfigured && isOnline) {
          const uploadRes = await uploadModuleAssetToStorage(file, formData.id || "general", "photos");
          if (uploadRes.ok) {
            setFormData((prev) => ({
              ...prev,
              photos: [...prev.photos, uploadRes.asset]
            }));
            addToast("Photo Uploaded", `${file.name} uploaded to cloud storage.`, "success");
            continue;
          }
          addToast("Upload Failed", `${file.name}: ${uploadRes.error}`, "warning");
          continue;
        }

        const dataUrl = await readFileAsDataUrl(file);
        const photoObj = {
          id: "photo_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
          name: file.name,
          size: file.size,
          type: file.type,
          dataUrl
        };
        setFormData((prev) => ({
          ...prev,
          photos: [...prev.photos, photoObj]
        }));
        addToast("Photo Attached", `Attached ${file.name} locally.`, "success");
      }
    } finally {
      setUploadingMedia(false);
      if (photoInputRef.current) photoInputRef.current.value = "";
    }
  };

  const removePhoto = (photoId) => {
    setFormData((prev) => ({
      ...prev,
      photos: prev.photos.filter((p) => p.id !== photoId)
    }));
  };

  // Handle Document / PDF Attachment (uploads to Supabase Storage when online)
  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploadingMedia(true);
    try {
      for (const file of files) {
        if (isSupabaseConfigured && isOnline) {
          const uploadRes = await uploadModuleAssetToStorage(file, formData.id || "general", "docs");
          if (uploadRes.ok) {
            setFormData((prev) => ({
              ...prev,
              attachments: [...prev.attachments, uploadRes.asset]
            }));
            addToast("Document Uploaded", `${file.name} uploaded and ready to save.`, "success");
            continue;
          }
          addToast("Upload Failed", `${file.name}: ${uploadRes.error}`, "warning");
          continue;
        }

        if (file.size > 1024 * 1024) {
          addToast("File Too Large Offline", `${file.name} exceeds 1 MB offline cache limit. Connect online to upload to cloud.`, "warning");
          continue;
        }

        const dataUrl = await readFileAsDataUrl(file);
        const fileObj = {
          id: "file_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
          name: file.name,
          size: file.size,
          type: file.type || "application/octet-stream",
          dataUrl
        };
        setFormData((prev) => ({
          ...prev,
          attachments: [...prev.attachments, fileObj]
        }));
        addToast("Document Attached", `Attached ${file.name} locally.`, "success");
      }
    } finally {
      setUploadingMedia(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const removeAttachment = (fileId) => {
    setFormData((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((a) => a.id !== fileId)
    }));
  };

  // Syllabus topic management
  const handleAddSyllabusTopic = () => {
    setFormData((prev) => ({
      ...prev,
      syllabus: [...prev.syllabus, ""]
    }));
  };

  const handleSyllabusChange = (index, value) => {
    const updated = [...formData.syllabus];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, syllabus: updated }));
  };

  const handleRemoveSyllabusTopic = (index) => {
    if (formData.syllabus.length <= 1) return;
    setFormData((prev) => ({
      ...prev,
      syllabus: prev.syllabus.filter((_, i) => i !== index)
    }));
  };

  // Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (uploadingMedia) {
      addToast("Upload in Progress", "Please wait for the file upload to finish before saving.", "info");
      return;
    }

    if (!formData.title.trim()) {
      addToast("Missing Information", "Please enter a module title.", "warning");
      return;
    }

    if (!formData.shortDesc.trim()) {
      addToast("Missing Information", "Please provide a short description for the card.", "warning");
      return;
    }

    const cleanSyllabus = formData.syllabus.filter((s) => s.trim().length > 0);
    const finalizedData = {
      ...formData,
      title: formData.title.trim(),
      shortDesc: formData.shortDesc.trim(),
      overview: formData.overview.trim() || formData.shortDesc.trim(),
      operationalTakeaway: formData.operationalTakeaway.trim() || "Operational readiness procedure verified.",
      syllabus: cleanSyllabus.length > 0 ? cleanSyllabus : ["Unit 1: Fundamentals"]
    };

    setSavingModule(true);
    try {
      if (isEditMode) {
        await handleUpdateModule(finalizedData);
      } else {
        await handleAddModule(finalizedData);
      }
      setActiveModal(null);
    } finally {
      setSavingModule(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={() => setActiveModal(null)}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{ padding: "30px", maxWidth: "800px", maxHeight: "92vh" }}
      >
        {/* Modal Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "20px" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
              <span className="badge badge-amber" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <ShieldCheck size={12} />
                <span>{userRole === "admin" ? "ADMINISTRATOR" : "TRAINER"} PRIVILEGES</span>
              </span>
              <span className="badge badge-slate">{isEditMode ? "EDITING EXISTING MODULE" : "UPLOAD NEW MODULE"}</span>
            </div>
            <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--text-primary)" }}>
              {isEditMode ? `Edit Module: ${formData.title || formData.id}` : "Upload New Operational Learning Module"}
            </h2>
            <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginTop: "2px" }}>
              Publish verified syllabus curricula, operational attachments, and radar imagery directly to the trainee catalog.
            </p>
          </div>

          <button 
            onClick={() => setActiveModal(null)} 
            style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: "6px" }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          
          {/* Row 1: ID, Title & Category */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))", gap: "12px" }}>
            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
                MODULE ID
              </label>
              <input
                type="text"
                value={formData.id}
                onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                required
                style={{ width: "100%", fontWeight: 700, fontFamily: "var(--font-mono)" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
                MODULE TITLE *
              </label>
              <input
                type="text"
                placeholder="e.g. Mesoscale Convective Systems (MCS) Radar Identification"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
                style={{ width: "100%" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
                CATEGORY CLASSIFICATION
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                style={{ width: "100%" }}
              >
                <option value="Functional: DWR">Functional: DWR Radar Operations</option>
                <option value="Domain: Severe Weather">Domain: Severe Weather & Nowcasting</option>
                <option value="Domain: Cyclone">Domain: Cyclone Forecasting</option>
                <option value="Domain: Aviation">Domain: Aviation Meteorology</option>
                <option value="Domain: Hydromet">Domain: Hydromet & Flood Advisory</option>
                <option value="Domain: Meteorology">Domain: Synoptic & Thermodynamics</option>
                <option value="Behavioural">Behavioural: Crisis Leadership</option>
              </select>
            </div>
          </div>

          {/* Row 2: Competency Vector, Level, Duration & XP */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 140px), 1fr))", gap: "12px" }}>
            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
                COMPETENCY VECTOR MAPPING
              </label>
              <input
                type="text"
                placeholder="e.g. Functional: DWR Operation"
                value={formData.competencyVector}
                onChange={(e) => setFormData({ ...formData, competencyVector: e.target.value })}
                style={{ width: "100%" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
                CADRE LEVEL
              </label>
              <select
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                style={{ width: "100%" }}
              >
                <option value="Foundational">Foundational</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
                DURATION
              </label>
              <input
                type="text"
                placeholder="e.g. 45 mins"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                style={{ width: "100%" }}
              />
            </div>

            <div>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
                XP REWARD
              </label>
              <input
                type="number"
                min="10"
                max="250"
                step="10"
                value={formData.xpReward}
                onChange={(e) => setFormData({ ...formData, xpReward: Number(e.target.value) })}
                style={{ width: "100%", fontFamily: "var(--font-mono)" }}
              />
            </div>
          </div>

          {/* Row 3: Short Description */}
          <div>
            <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
              SHORT SUMMARY (DISPLAYED ON CATALOG CARD) *
            </label>
            <textarea
              rows="2"
              placeholder="Concise 1-2 sentence synopsis of the operational module."
              value={formData.shortDesc}
              onChange={(e) => setFormData({ ...formData, shortDesc: e.target.value })}
              required
              style={{ width: "100%", resize: "vertical" }}
            />
          </div>

          {/* Row 4: Detailed Overview & Operational Context */}
          <div>
            <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
              DETAILED OPERATIONAL OVERVIEW & METHODOLOGY
            </label>
            <textarea
              rows="3"
              placeholder="Comprehensive explanation of operational procedures, WMO standards, or radar diagnostics covered in this course."
              value={formData.overview}
              onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
              style={{ width: "100%", resize: "vertical" }}
            />
          </div>

          {/* Row 5: Dynamic Syllabus Topics */}
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)" }}>
                CURRICULUM TOPICS & PRACTICAL LABS ({formData.syllabus.length} TOPICS)
              </label>
              <button
                type="button"
                onClick={handleAddSyllabusTopic}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: "0.7rem", padding: "3px 10px", gap: "4px" }}
              >
                <Plus size={12} />
                <span>Add Topic</span>
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {formData.syllabus.map((topic, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span className="mono" style={{ fontSize: "0.75rem", color: "var(--text-muted)", width: "24px" }}>
                    #{idx + 1}
                  </span>
                  <input
                    type="text"
                    placeholder={`Topic ${idx + 1} curriculum description`}
                    value={topic}
                    onChange={(e) => handleSyllabusChange(idx, e.target.value)}
                    style={{ flex: 1 }}
                  />
                  {formData.syllabus.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSyllabusTopic(idx)}
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "var(--accent-rose)",
                        cursor: "pointer",
                        padding: "6px"
                      }}
                      title="Remove topic"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Row 6: Operational Takeaway */}
          <div>
            <label style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: "4px" }}>
              OPERATIONAL TAKEAWAY & DUTY ACTION
            </label>
            <input
              type="text"
              placeholder="e.g. Mastered cross-checking PPI-Z core reflectivity against vertical RHI cuts for storm severity."
              value={formData.operationalTakeaway}
              onChange={(e) => setFormData({ ...formData, operationalTakeaway: e.target.value })}
              style={{ width: "100%" }}
            />
          </div>

          {/* ================================================================
              ATTACHMENTS SECTION: PHOTOS & DOCUMENTS
              ================================================================ */}
          <div style={{
            background: "var(--bg-card-inset)",
            border: "1px solid var(--border-medium)",
            borderRadius: "var(--radius-lg)",
            padding: "18px",
            display: "flex",
            flexDirection: "column",
            gap: "18px"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Paperclip size={16} color="var(--accent-primary)" />
              <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
                Operational Media & Document Attachments
              </h3>
            </div>

            {/* Hidden file inputs */}
            <input
              ref={photoInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
              style={{ display: "none" }}
            />

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.doc,.docx,.ppt,.pptx,.txt,.csv,.json"
              multiple
              onChange={handleFileUpload}
              style={{ display: "none" }}
            />

            {/* Attach Buttons Row */}
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => photoInputRef.current?.click()}
                disabled={uploadingMedia || savingModule}
                className="btn btn-secondary btn-sm"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 16px",
                  borderColor: "var(--accent-primary-border)"
                }}
              >
                <ImageIcon size={14} color="var(--accent-primary)" />
                <span style={{ fontWeight: 600 }}>
                  {uploadingMedia ? "Uploading..." : "Attach Photos / Radar Imagery"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingMedia || savingModule}
                className="btn btn-secondary btn-sm"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "8px 16px",
                  borderColor: "var(--accent-emerald-border)"
                }}
              >
                <FileText size={14} color="var(--accent-emerald)" />
                <span style={{ fontWeight: 600 }}>
                  {uploadingMedia ? "Uploading..." : "Attach PDF / SOP Manuals"}
                </span>
              </button>
            </div>

            {/* Photos Preview Gallery */}
            {formData.photos.length > 0 && (
              <div>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", marginBottom: "8px" }}>
                  ATTACHED PHOTOS ({formData.photos.length})
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: "10px" }}>
                  {formData.photos.map((photo) => (
                    <div 
                      key={photo.id}
                      style={{
                        position: "relative",
                        borderRadius: "var(--radius-md)",
                        overflow: "hidden",
                        border: "1px solid var(--border-subtle)",
                        background: "var(--bg-surface)",
                        boxShadow: "var(--shadow-subtle)"
                      }}
                    >
                      <img 
                        src={photo.url || photo.dataUrl} 
                        alt={photo.name}
                        style={{ width: "100%", height: "90px", objectFit: "cover", display: "block" }} 
                      />
                      <div style={{ padding: "6px 8px", fontSize: "0.68rem" }}>
                        <div style={{ fontWeight: 600, color: "var(--text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                          {photo.name}
                        </div>
                        <div style={{ color: "var(--text-muted)", fontSize: "0.62rem" }}>
                          {formatFileSize(photo.size)}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removePhoto(photo.id)}
                        style={{
                          position: "absolute",
                          top: "4px",
                          right: "4px",
                          width: "20px",
                          height: "20px",
                          borderRadius: "50%",
                          background: "rgba(0, 0, 0, 0.75)",
                          color: "#FFFFFF",
                          border: "none",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                        title="Remove photo"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Documents Preview Chips */}
            {formData.attachments.length > 0 && (
              <div>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--text-muted)", marginBottom: "8px" }}>
                  ATTACHED DOCUMENTS ({formData.attachments.length})
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {formData.attachments.map((file) => (
                    <div 
                      key={file.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "8px 12px",
                        background: "var(--bg-surface)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "var(--radius-sm)",
                        fontSize: "0.78rem"
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "10px", overflow: "hidden" }}>
                        <FileText size={16} color="var(--accent-primary)" style={{ flexShrink: 0 }} />
                        <div style={{ overflow: "hidden" }}>
                          <span style={{ fontWeight: 600, color: "var(--text-primary)", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>
                            {file.name}
                          </span>
                          <span className="mono" style={{ fontSize: "0.68rem", color: "var(--text-muted)", marginLeft: "8px" }}>
                            ({formatFileSize(file.size)})
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeAttachment(file.id)}
                        style={{
                          background: "transparent",
                          border: "none",
                          color: "var(--accent-rose)",
                          cursor: "pointer",
                          padding: "4px"
                        }}
                        title="Remove attachment"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Form Actions Footer */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid var(--border-subtle)", paddingTop: "16px" }}>
            <div>
              {isEditMode && (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Are you sure you want to remove module "${formData.title}"?`)) {
                      handleDeleteModule(formData.id);
                      setActiveModal(null);
                    }
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ color: "var(--accent-rose)", borderColor: "var(--accent-rose-border)" }}
                >
                  <Trash2 size={13} />
                  <span>Delete Module</span>
                </button>
              )}
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="btn btn-secondary"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={uploadingMedia || savingModule}
                className="btn btn-primary"
                style={{ gap: "6px", opacity: uploadingMedia || savingModule ? 0.7 : 1 }}
              >
                <Upload size={14} />
                <span>
                  {uploadingMedia
                    ? "Uploading File..."
                    : savingModule
                    ? "Saving to Database..."
                    : isEditMode
                    ? "Save Changes"
                    : "Publish Module"}
                </span>
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};
