import React, { useState, useEffect, useRef } from "react";
import { useApp } from "../../context/AppContext";
import {
  X,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Star,
  Send,
  MessageSquare,
  Clock,
  User,
  BookOpen,
  Award,
  CheckCircle2,
  Sparkles,
  Radio,
  Share2
} from "lucide-react";

export const VideoPlayerModal = () => {
  const { 
    activeModal, 
    setActiveModal, 
    activeLectureData, 
    handleAddFeedback, 
    currentUser, 
    userRole, 
    addToast 
  } = useApp();

  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(135); // simulated seconds
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [userRating, setUserRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState("");
  const [hoverRating, setHoverRating] = useState(0);

  const canvasRef = useRef(null);
  const sweepAngleRef = useRef(0);
  const animFrameRef = useRef(null);

  const durationSec = activeLectureData?.videoLengthSeconds || 1440;

  // 60 FPS Animated Doppler Radar Lecture Canvas
  useEffect(() => {
    if (activeModal !== "videoPlayer") return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;

    const size = canvas.width;
    const center = size / 2;
    const r = center - 10;

    const render = () => {
      // Dark radar backdrop
      ctx.fillStyle = "#070B14";
      ctx.fillRect(0, 0, size, size);

      // Radar Range Rings
      ctx.strokeStyle = "rgba(59, 130, 246, 0.25)";
      ctx.lineWidth = 1;
      [0.25, 0.5, 0.75, 1].forEach((step) => {
        ctx.beginPath();
        ctx.arc(center, center, r * step, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Azimuth Crosshairs
      ctx.beginPath();
      ctx.moveTo(center, 10);
      ctx.lineTo(center, size - 10);
      ctx.moveTo(10, center);
      ctx.lineTo(size - 10, center);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.1)";
      ctx.stroke();

      // Simulated convective storm core / velocity dipole echo
      const stormX = center + Math.sin(sweepAngleRef.current * 0.02) * 50;
      const stormY = center - 35;
      const grad = ctx.createRadialGradient(stormX, stormY, 4, stormX, stormY, 45);
      grad.addColorStop(0, "rgba(225, 29, 72, 0.85)"); // 65 dBZ Core
      grad.addColorStop(0.4, "rgba(245, 158, 11, 0.7)"); // 45 dBZ
      grad.addColorStop(0.8, "rgba(16, 185, 129, 0.4)"); // 25 dBZ
      grad.addColorStop(1, "rgba(16, 185, 129, 0)"); // decay
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(stormX, stormY, 45, 0, Math.PI * 2);
      ctx.fill();

      // Velocity Dipole (Green toward, Red away)
      ctx.fillStyle = "rgba(16, 185, 129, 0.5)";
      ctx.beginPath();
      ctx.arc(stormX - 12, stormY, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(239, 68, 68, 0.5)";
      ctx.beginPath();
      ctx.arc(stormX + 12, stormY, 14, 0, Math.PI * 2);
      ctx.fill();

      // Rotating Radar Beam Sweep Line (only advances when playing)
      if (isPlaying) {
        sweepAngleRef.current = (sweepAngleRef.current + 2.2 * playbackSpeed) % 360;
      }
      const rad = (sweepAngleRef.current * Math.PI) / 180;
      const sx = center + r * Math.sin(rad);
      const sy = center - r * Math.cos(rad);

      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.lineTo(sx, sy);
      ctx.strokeStyle = "#38BDF8";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Beam flare glow
      ctx.beginPath();
      ctx.arc(sx, sy, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#38BDF8";
      ctx.fill();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [activeModal, isPlaying, playbackSpeed]);

  // Video progress timer
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentTime((prev) => (prev >= durationSec ? 0 : prev + 1));
    }, 1000 / playbackSpeed);
    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, durationSec]);

  if (activeModal !== "videoPlayer" || !activeLectureData) return null;

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!feedbackText.trim()) {
      addToast("Empty Feedback", "Please write a comment or remark with your review.", "warning");
      return;
    }

    handleAddFeedback(activeLectureData.id, {
      rating: userRating,
      comment: feedbackText.trim()
    });

    setFeedbackText("");
  };

  return (
    <div className="modal-overlay" onClick={() => setActiveModal(null)}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()}
        style={{
          padding: "24px 28px",
          maxWidth: "880px",
          maxHeight: "94vh",
          display: "flex",
          flexDirection: "column",
          gap: "18px"
        }}
      >
        {/* Top Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
              <span className="badge badge-blue">
                {activeLectureData.moduleId}: {activeLectureData.moduleTitle}
              </span>
              <span className="badge badge-slate">{activeLectureData.difficulty}</span>
              <span className="badge badge-emerald" style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <Radio size={11} />
                <span>60 FPS DWR RADAR SIMULATION</span>
              </span>
            </div>

            <h2 style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--text-primary)", lineHeight: 1.25 }}>
              {activeLectureData.title}
            </h2>

            <div style={{ fontSize: "0.76rem", color: "var(--text-secondary)", marginTop: "4px", display: "flex", alignItems: "center", gap: "10px" }}>
              <span>Lecturer: <strong style={{ color: "var(--text-primary)" }}>{activeLectureData.instructor}</strong> ({activeLectureData.instructorRole})</span>
              <span>•</span>
              <span style={{ display: "flex", alignItems: "center", gap: "3px", color: "var(--accent-amber)" }}>
                <Star size={12} fill="currentColor" />
                <strong>{activeLectureData.avgRating}</strong> ({activeLectureData.feedbacks ? activeLectureData.feedbacks.length : 0} reviews)
              </span>
            </div>
          </div>

          <button 
            onClick={() => setActiveModal(null)} 
            style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: "6px" }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Video Player Display Container */}
        <div style={{
          background: "#050811",
          borderRadius: "var(--radius-md)",
          overflow: "hidden",
          border: "1px solid var(--border-medium)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          position: "relative"
        }}>
          {/* Simulated 60 FPS Weather Canvas Screen */}
          <div style={{ position: "relative", width: "100%", height: "320px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <canvas
              ref={canvasRef}
              width={480}
              height={320}
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />

            {/* Video Watermark & Telemetry Overlay */}
            <div style={{
              position: "absolute",
              top: "14px",
              left: "16px",
              background: "rgba(0, 0, 0, 0.7)",
              backdropFilter: "blur(6px)",
              padding: "4px 10px",
              borderRadius: "var(--radius-sm)",
              fontSize: "0.72rem",
              color: "#38BDF8",
              fontFamily: "var(--font-mono)",
              display: "flex",
              alignItems: "center",
              gap: "6px"
            }}>
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10B981" }} />
              <span>IMD DWR LIVE REC • S-BAND 2.8 GHz</span>
            </div>

            {/* Big Play overlay when paused */}
            {!isPlaying && (
              <div 
                onClick={() => setIsPlaying(true)}
                style={{
                  position: "absolute",
                  width: "68px",
                  height: "68px",
                  borderRadius: "50%",
                  background: "rgba(37, 99, 235, 0.85)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  cursor: "pointer",
                  boxShadow: "0 0 25px rgba(37, 99, 235, 0.6)"
                }}
              >
                <Play size={28} fill="#FFFFFF" style={{ marginLeft: "3px" }} />
              </div>
            )}
          </div>

          {/* Player Controls Bar */}
          <div style={{
            background: "rgba(10, 15, 29, 0.95)",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            padding: "10px 16px",
            display: "flex",
            flexDirection: "column",
            gap: "8px"
          }}>
            {/* Timeline Seekbar */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "0.72rem", color: "#94A3B8", fontFamily: "var(--font-mono)", minWidth: "40px" }}>
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min="0"
                max={durationSec}
                value={currentTime}
                onChange={(e) => setCurrentTime(Number(e.target.value))}
                style={{ flex: 1, accentColor: "var(--accent-primary)", cursor: "pointer" }}
              />
              <span style={{ fontSize: "0.72rem", color: "#94A3B8", fontFamily: "var(--font-mono)", minWidth: "40px" }}>
                {formatTime(durationSec)}
              </span>
            </div>

            {/* Control Buttons Strip */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  style={{
                    background: "var(--accent-primary)",
                    border: "none",
                    borderRadius: "50%",
                    width: "32px",
                    height: "32px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    cursor: "pointer"
                  }}
                >
                  {isPlaying ? <Pause size={15} /> : <Play size={15} fill="#fff" style={{ marginLeft: "2px" }} />}
                </button>

                <button
                  onClick={() => setCurrentTime((t) => Math.max(0, t - 10))}
                  style={{ background: "transparent", border: "none", color: "#94A3B8", cursor: "pointer" }}
                  title="Rewind 10s"
                >
                  <RotateCcw size={16} />
                </button>

                <button
                  onClick={() => setIsMuted(!isMuted)}
                  style={{ background: "transparent", border: "none", color: "#94A3B8", cursor: "pointer" }}
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
              </div>

              {/* Speed & Actions */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ display: "flex", gap: "4px" }}>
                  {[1, 1.25, 1.5, 2].map((spd) => (
                    <button
                      key={spd}
                      onClick={() => setPlaybackSpeed(spd)}
                      style={{
                        background: playbackSpeed === spd ? "var(--accent-primary)" : "rgba(255, 255, 255, 0.08)",
                        color: playbackSpeed === spd ? "#fff" : "#94A3B8",
                        border: "none",
                        borderRadius: "var(--radius-sm)",
                        padding: "2px 6px",
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        cursor: "pointer"
                      }}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => addToast("Fullscreen Mode", "Video playback maximized.", "info")}
                  style={{ background: "transparent", border: "none", color: "#94A3B8", cursor: "pointer" }}
                  title="Fullscreen"
                >
                  <Maximize2 size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Lecture Notes & Interactive Feedback */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "20px", marginTop: "4px" }}>
          
          {/* Left: Synopsis & Key Topics */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div>
              <h4 style={{ fontSize: "0.88rem", fontWeight: 700, color: "var(--text-primary)" }}>
                Lecture Synopsis & Operational Takeaways
              </h4>
              <p style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginTop: "4px", lineHeight: 1.5 }}>
                {activeLectureData.description}
              </p>
            </div>

            {activeLectureData.topics && (
              <div>
                <h5 style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: "6px" }}>
                  Core Topics Covered:
                </h5>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {activeLectureData.topics.map((t, idx) => (
                    <span key={idx} className="badge badge-slate" style={{ fontSize: "0.68rem" }}>
                      ✓ {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Feedback & Ratings */}
          <div style={{
            background: "var(--bg-card-subtle)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "var(--radius-md)",
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            maxHeight: "340px",
            overflowY: "auto"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <MessageSquare size={14} color="var(--accent-primary)" />
                <span style={{ fontSize: "0.82rem", fontWeight: 700, color: "var(--text-primary)" }}>
                  Feedback & Doubts ({activeLectureData.feedbacks ? activeLectureData.feedbacks.length : 0})
                </span>
              </div>

              <span className="badge badge-amber" style={{ fontSize: "0.65rem" }}>
                ★ {activeLectureData.avgRating} Avg Rating
              </span>
            </div>

            {/* Interactive Feedback Form (Trainee, Trainer & Admin can submit) */}
            <form onSubmit={handleFeedbackSubmit} style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontWeight: 600 }}>Your Rating:</span>
                <div style={{ display: "flex", gap: "4px" }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setUserRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      style={{
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        padding: "0",
                        color: (hoverRating || userRating) >= star ? "var(--accent-amber)" : "var(--text-muted)",
                        transition: "color var(--transition-fast)"
                      }}
                    >
                      <Star size={16} fill={(hoverRating || userRating) >= star ? "currentColor" : "none"} />
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", gap: "6px" }}>
                <textarea
                  rows="2"
                  placeholder={`Write your feedback or ask a technical doubt as ${currentUser?.name || "Officer"}...`}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  required
                  style={{
                    flex: 1,
                    fontSize: "0.76rem",
                    padding: "6px 10px",
                    resize: "none"
                  }}
                />
                <button
                  type="submit"
                  className="btn btn-primary btn-sm"
                  style={{ alignSelf: "flex-end", padding: "6px 12px" }}
                  title="Submit feedback"
                >
                  <Send size={12} />
                </button>
              </div>
            </form>

            {/* Previous Feedbacks List */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "6px" }}>
              {activeLectureData.feedbacks && activeLectureData.feedbacks.map((fb) => (
                <div
                  key={fb.id}
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "var(--radius-sm)",
                    padding: "8px 10px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-primary)" }}>
                        {fb.author}
                      </span>
                      <span className={`badge ${
                        fb.role === "trainer" 
                          ? "badge-emerald" 
                          : fb.role === "admin" 
                          ? "badge-amber" 
                          : "badge-blue"
                      }`} style={{ fontSize: "0.58rem", padding: "1px 5px" }}>
                        {fb.role}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "2px", color: "var(--accent-amber)" }}>
                      {[...Array(fb.rating)].map((_, i) => (
                        <Star key={i} size={10} fill="currentColor" />
                      ))}
                    </div>
                  </div>

                  <p style={{ fontSize: "0.72rem", color: "var(--text-secondary)", lineHeight: 1.35 }}>
                    {fb.comment}
                  </p>

                  <div style={{ fontSize: "0.62rem", color: "var(--text-muted)" }}>
                    {fb.station} • {fb.date}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
