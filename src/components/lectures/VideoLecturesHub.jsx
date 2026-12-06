import React, { useState } from "react";
import { useApp } from "../../context/AppContext";
import {
  Video,
  Play,
  Upload,
  Trash2,
  Star,
  Clock,
  User,
  Search,
  Filter,
  MessageSquare,
  BookOpen,
  Award,
  Sparkles,
  ShieldCheck,
  Eye,
  ChevronRight
} from "lucide-react";

export const VideoLecturesHub = () => {
  const { 
    videoLectures, 
    handleDeleteVideoLecture, 
    setActiveLectureData, 
    setActiveModal, 
    userRole, 
    modulesList 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedModule, setSelectedModule] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  const canUploadOrDelete = userRole === "trainer" || userRole === "admin";

  const handleWatchLecture = (lecture) => {
    setActiveLectureData(lecture);
    setActiveModal("videoPlayer");
  };

  const handleOpenUpload = () => {
    setActiveModal("uploadVideo");
  };

  // Filter video lectures
  const filteredLectures = videoLectures.filter((lecture) => {
    const matchesSearch = 
      lecture.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lecture.moduleTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lecture.instructor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lecture.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (lecture.topics && lecture.topics.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchesModule = selectedModule === "all" || lecture.moduleId === selectedModule;
    const matchesDiff = selectedDifficulty === "all" || lecture.difficulty === selectedDifficulty;

    return matchesSearch && matchesModule && matchesDiff;
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      
      {/* Header Card */}
      <div className="card" style={{ padding: "28px", position: "relative", overflow: "hidden" }}>
        <div style={{
          position: "absolute",
          top: "-30px",
          right: "-30px",
          width: "220px",
          height: "220px",
          background: "radial-gradient(circle, var(--accent-primary-subtle) 0%, transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none"
        }} />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px" }}>
        <div style={{ minWidth: 0, flex: "1 1 280px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", flexWrap: "wrap" }}>
              <span className="badge badge-blue" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                <Video size={12} />
                <span>OPERATIONAL VIDEO CLASSROOM</span>
              </span>
              <span className="badge badge-emerald">WMO & IMD CADRE SYLLABUS</span>
              {canUploadOrDelete && (
                <span className="badge badge-amber" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                  <ShieldCheck size={12} />
                  <span>FACULTY UPLOAD PRIVILEGE ACTIVE</span>
                </span>
              )}
            </div>

            <h1 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
              Video Lectures & Radar Masterclasses
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", maxWidth: "720px", marginTop: "4px" }}>
              Comprehensive video lectures indexed according to each operational module. Watch Doppler radar interpretations, review synoptic soundings, and submit interactive feedback and doubts.
              {canUploadOrDelete && " As a Trainer or Administrator, you can upload new lectures and manage curriculum videos."}
            </p>
          </div>

          {/* Primary Action Button (Trainer & Admin only) */}
          {canUploadOrDelete && (
            <button
              id="btn-upload-video-lecture"
              onClick={handleOpenUpload}
              className="btn btn-primary"
              style={{
                padding: "10px 20px",
                fontSize: "0.85rem",
                fontWeight: 700,
                gap: "8px",
                boxShadow: "0 4px 14px rgba(22, 140, 131, 0.28)"
              }}
            >
              <Upload size={16} />
              <span>Upload Video Lecture</span>
            </button>
          )}
        </div>

        {/* Classroom Quick Stats Strip */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "14px",
          marginTop: "24px",
          paddingTop: "20px",
          borderTop: "1px solid var(--border-subtle)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "38px",
              height: "38px",
              borderRadius: "8px",
              background: "var(--accent-primary-subtle)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--accent-primary)"
            }}>
              <Video size={18} />
            </div>
            <div>
              <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--text-primary)" }}>
                {videoLectures.length}
              </div>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 600 }}>
                VIDEO LECTURES
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "38px",
              height: "38px",
              borderRadius: "8px",
              background: "var(--accent-emerald-subtle)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--accent-emerald)"
            }}>
              <BookOpen size={18} />
            </div>
            <div>
              <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--text-primary)" }}>
                22 Modules
              </div>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 600 }}>
                CURRICULUM MAPPING
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "38px",
              height: "38px",
              borderRadius: "8px",
              background: "var(--accent-amber-subtle)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--accent-amber)"
            }}>
              <Star size={18} />
            </div>
            <div>
              <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--text-primary)" }}>
                4.9 / 5.0
              </div>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 600 }}>
                AVERAGE CADRE RATING
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{
              width: "38px",
              height: "38px",
              borderRadius: "8px",
              background: "var(--bg-card-subtle)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-secondary)"
            }}>
              <MessageSquare size={18} />
            </div>
            <div>
              <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--text-primary)" }}>
                {videoLectures.reduce((acc, l) => acc + (l.feedbacks ? l.feedbacks.length : 0), 0)}
              </div>
              <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 600 }}>
                TRAINEE FEEDBACKS
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="card" style={{ padding: "16px 20px" }}>
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          
          {/* Search Input */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: "1 1 300px", minWidth: "240px" }}>
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder="Search lectures by title, module, instructor, or Doppler topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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

          {/* Module Filter Dropdown */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Filter size={14} color="var(--text-muted)" />
              <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600 }}>Module:</span>
              <select
                value={selectedModule}
                onChange={(e) => setSelectedModule(e.target.value)}
                style={{
                  fontSize: "0.78rem",
                  padding: "6px 12px",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border-subtle)",
                  background: "var(--bg-card-subtle)",
                  color: "var(--text-primary)",
                  maxWidth: "200px"
                }}
              >
                <option value="all">All Modules ({videoLectures.length})</option>
                {modulesList.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.id}: {m.title.substring(0, 28)}...
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value)}
              style={{
                fontSize: "0.78rem",
                padding: "6px 12px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-subtle)",
                background: "var(--bg-card-subtle)",
                color: "var(--text-primary)"
              }}
            >
              <option value="all">All Levels</option>
              <option value="Foundational">Foundational</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

        </div>
      </div>

      {/* Video Lectures Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 330px), 1fr))",
        gap: "22px"
      }}>
        {filteredLectures.map((lecture) => (
          <div
            key={lecture.id}
            className="card"
            style={{
              padding: "0",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transition: "transform var(--transition-fast), border-color var(--transition-fast), box-shadow var(--transition-fast)",
              position: "relative"
            }}
          >
            {/* Top Video Preview & Thumbnail Canvas */}
            <div 
              onClick={() => handleWatchLecture(lecture)}
              style={{
                height: "185px",
                background: "linear-gradient(135deg, #0A0F1D 0%, #172554 50%, #0F172A 100%)",
                position: "relative",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden"
              }}
            >
              {/* Radar sweep ambient circles */}
              <div style={{
                position: "absolute",
                width: "220px",
                height: "220px",
                borderRadius: "50%",
                border: "1px solid rgba(85, 184, 154, 0.28)",
                boxShadow: "inset 0 0 20px rgba(22, 140, 131, 0.14)"
              }} />
              <div style={{
                position: "absolute",
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                border: "1px dashed rgba(16, 185, 129, 0.3)"
              }} />

              {/* Module Badge Overlay (Top Left) */}
              <div style={{ position: "absolute", top: "12px", left: "12px", display: "flex", gap: "6px" }}>
                <span className="badge badge-blue" style={{ fontSize: "0.68rem", fontWeight: 700 }}>
                  {lecture.moduleId}
                </span>
                <span className="badge badge-slate" style={{ fontSize: "0.64rem" }}>
                  {lecture.difficulty}
                </span>
              </div>

              {/* Duration Badge Overlay (Top Right) */}
              <div style={{
                position: "absolute",
                top: "12px",
                right: "12px",
                background: "rgba(0, 0, 0, 0.75)",
                backdropFilter: "blur(6px)",
                padding: "3px 8px",
                borderRadius: "var(--radius-sm)",
                fontSize: "0.7rem",
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                gap: "4px",
                fontWeight: 600
              }}>
                <Clock size={11} color="var(--accent-amber)" />
                <span>{lecture.duration}</span>
              </div>

              {/* Central Glowing Play Button */}
              <div style={{
                width: "56px",
                height: "56px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #168C83 0%, #263F3B 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 6px 20px rgba(22, 140, 131, 0.45)",
                color: "#fff",
                transition: "transform 0.2s ease",
                zIndex: 2
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                <Play size={22} fill="#FFFFFF" style={{ marginLeft: "3px" }} />
              </div>

              {/* Bottom Video Info Ribbon */}
              <div style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "8px 12px",
                background: "linear-gradient(to top, rgba(10, 15, 29, 0.95), transparent)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "0.7rem",
                color: "rgba(255, 255, 255, 0.8)"
              }}>
                <span style={{ fontWeight: 600 }}>{lecture.moduleTitle}</span>
                <span style={{ display: "flex", alignItems: "center", gap: "3px", color: "var(--accent-amber)" }}>
                  <Star size={11} fill="currentColor" />
                  <strong>{lecture.avgRating}</strong>
                </span>
              </div>
            </div>

            {/* Card Content */}
            <div style={{ padding: "18px 20px", display: "flex", flexDirection: "column", gap: "12px", flex: 1 }}>
              <div>
                <h3 
                  onClick={() => handleWatchLecture(lecture)}
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 700,
                    color: "var(--text-primary)",
                    lineHeight: 1.3,
                    cursor: "pointer",
                    transition: "color var(--transition-fast)"
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--accent-primary)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                >
                  {lecture.title}
                </h3>

                <p style={{
                  fontSize: "0.78rem",
                  color: "var(--text-secondary)",
                  marginTop: "6px",
                  lineHeight: 1.45,
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden"
                }}>
                  {lecture.description}
                </p>
              </div>

              {/* Topics Pills */}
              {lecture.topics && lecture.topics.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                  {lecture.topics.slice(0, 3).map((topic, i) => (
                    <span 
                      key={i} 
                      style={{
                        fontSize: "0.65rem",
                        padding: "2px 7px",
                        background: "var(--bg-card-inset)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "var(--radius-sm)",
                        color: "var(--text-muted)"
                      }}
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              )}

              {/* Instructor & Feedback Meta */}
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingTop: "10px",
                borderTop: "1px solid var(--border-subtle)",
                fontSize: "0.74rem",
                color: "var(--text-muted)"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <User size={13} color="var(--accent-primary)" />
                  <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{lecture.instructor}</span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                    <MessageSquare size={12} color="var(--accent-emerald)" />
                    <span>{lecture.feedbacks ? lecture.feedbacks.length : 0} reviews</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Action Footer */}
            <div style={{
              padding: "12px 20px",
              background: "var(--bg-card-subtle)",
              borderTop: "1px solid var(--border-subtle)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <div style={{ display: "flex", gap: "8px", flex: 1 }}>
                <button
                  id={`watch-btn-${lecture.id}`}
                  onClick={() => handleWatchLecture(lecture)}
                  className="btn btn-primary btn-sm"
                  style={{ gap: "6px", fontSize: "0.78rem", padding: "6px 14px", flex: 1, justifyContent: "center" }}
                >
                  <Play size={12} fill="currentColor" />
                  <span>Watch Lecture</span>
                </button>

                <button
                  id={`feedback-btn-${lecture.id}`}
                  onClick={() => handleWatchLecture(lecture)}
                  className="btn btn-secondary btn-sm"
                  style={{ gap: "4px", fontSize: "0.78rem", padding: "6px 10px" }}
                  title="Watch and submit feedback"
                >
                  <Star size={12} color="var(--accent-amber)" />
                  <span>Feedback</span>
                </button>
              </div>

              {/* Delete button (Trainer & Admin only) */}
              {canUploadOrDelete && (
                <button
                  id={`delete-btn-${lecture.id}`}
                  onClick={() => handleDeleteVideoLecture(lecture.id)}
                  title="Delete Video Lecture (Trainer/Admin privilege)"
                  style={{
                    marginLeft: "8px",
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
              )}
            </div>

          </div>
        ))}

        {filteredLectures.length === 0 && (
          <div className="card" style={{
            gridColumn: "1 / -1",
            padding: "48px 24px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px"
          }}>
            <Video size={40} color="var(--text-muted)" />
            <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-primary)" }}>
              No Video Lectures Found
            </h3>
            <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", maxWidth: "420px" }}>
              {searchQuery || selectedModule !== "all"
                ? "No lectures match your search or module filter. Try adjusting your filters."
                : "No video lectures published yet. Faculty trainers can click 'Upload Video Lecture' to add one."}
            </p>
            {canUploadOrDelete && (
              <button
                onClick={handleOpenUpload}
                className="btn btn-primary btn-sm"
                style={{ gap: "6px", marginTop: "8px" }}
              >
                <Upload size={14} />
                <span>Upload First Lecture</span>
              </button>
            )}
          </div>
        )}
      </div>

    </div>
  );
};
