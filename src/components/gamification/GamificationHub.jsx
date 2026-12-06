import React from "react";
import { useApp } from "../../context/AppContext";
import { 
  USER_LEVELS, 
  BADGES_CATALOG, 
  XP_RULES, 
  PEER_LEADERBOARD 
} from "../../data/badgesData";
import { 
  Flame, 
  Award, 
  ShieldAlert, 
  Zap, 
  Compass, 
  CloudRain, 
  Target, 
  Radio, 
  BookOpen, 
  CheckCircle, 
  Lock, 
  TrendingUp,
  Info
} from "lucide-react";

export const GamificationHub = () => {
  const { xp, streakDays, currentLevel, unlockedBadges, addToast } = useApp();

  const iconMap = {
    Compass: Compass,
    CloudRain: CloudRain,
    Award: Award,
    Zap: Zap,
    Target: Target,
    Flame: Flame,
    Radio: Radio,
    BookOpen: BookOpen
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
            <span className="badge badge-amber">GAMIFICATION & RETENTION</span>
            <span className="badge badge-cyan">PROJECT PROPOSED FEATURE</span>
          </div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "4px" }}>
            Operational Competency Progression & Badges
          </h1>
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
            Earn XP / Learning Points through verified simulations, maintain operational streaks, and unlock departmental badges.
          </p>
        </div>

        {/* Streak Counter Header Pill */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "8px 18px",
          background: "rgba(245, 158, 11, 0.12)",
          border: "1px solid rgba(245, 158, 11, 0.35)",
          borderRadius: "var(--radius-full)"
        }}>
          <Flame size={24} color="#F59E0B" className="animate-pulse-glow" />
          <div>
            <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>ACTIVE DISCIPLINE</div>
            <div className="mono" style={{ fontSize: "1.1rem", fontWeight: 800, color: "#FBBF24" }}>
              {streakDays} Days Continuous Streak
            </div>
          </div>
        </div>
      </div>

      {/* Mandatory Governance Notice */}
      <div className="compliance-banner">
        <Info size={16} color="var(--accent-amber)" style={{ flexShrink: 0, marginTop: "2px" }} />
        <div>
          <strong style={{ color: "var(--accent-amber)" }}>STRICT COMPLIANCE GUARDRAIL: </strong>
          <span>
            All rewards are strictly categorized as <strong>XP / Learning Points</strong>. 
            Points and badges are pedagogical incentives designed for operational retention and do NOT constitute official Civil Service appraisal credits or promotion criteria.
          </span>
        </div>
      </div>

      {/* 3 Operational Level Progression Tiers */}
      <div>
        <h2 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "14px" }}>
          Operational Tier Progression (Levels 1 to 3)
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "16px" }}>
          {USER_LEVELS.map((tier) => {
            const isCurrent = currentLevel.level === tier.level;
            const isCompleted = currentLevel.level > tier.level;

            return (
              <div
                key={tier.level}
                className={isCurrent ? "glass-panel glass-panel-cyan" : "glass-panel"}
                style={{
                  padding: "20px",
                  position: "relative",
                  overflow: "hidden"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "10px",
                      background: tier.badgeGlow,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 800,
                      color: tier.color
                    }}>
                      L{tier.level}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "var(--text-primary)" }}>{tier.name}</div>
                      <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{tier.statusText}</div>
                    </div>
                  </div>

                  {isCurrent && <span className="badge badge-cyan">CURRENT TIER</span>}
                  {isCompleted && <span className="badge badge-emerald"><CheckCircle size={11} /> ACHIEVED</span>}
                  {!isCurrent && !isCompleted && <span className="badge badge-slate"><Lock size={11} /> LOCKED</span>}
                </div>

                <div className="mono" style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: "8px" }}>
                  Threshold: <strong>{tier.minXp} - {tier.maxXp} XP</strong>
                </div>

                <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", lineHeight: "1.4" }}>
                  {tier.requirements}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 8 Glassmorphic Badges Showcase Grid */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
          <h2 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--text-primary)" }}>
            Operational Competency Badges (8 Total)
          </h2>
          <span className="badge badge-emerald">
            {unlockedBadges.length} / {BADGES_CATALOG.length} Badges Unlocked
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "16px" }}>
          {BADGES_CATALOG.map((badge) => {
            const isUnlocked = unlockedBadges.includes(badge.id);
            const IconComponent = iconMap[badge.icon] || Award;

            return (
              <div
                key={badge.id}
                className={isUnlocked ? "glass-panel glass-panel-emerald" : "glass-panel"}
                style={{
                  padding: "18px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  opacity: isUnlocked ? 1 : 0.65,
                  transition: "transform 0.2s, box-shadow 0.2s",
                  cursor: "default"
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                    <div style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "12px",
                      background: isUnlocked ? "rgba(16, 185, 129, 0.18)" : "rgba(255, 255, 255, 0.05)",
                      border: isUnlocked ? "1px solid var(--accent-emerald)" : "1px solid var(--border-glass)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}>
                      <IconComponent size={22} color={isUnlocked ? "var(--accent-emerald)" : "var(--text-muted)"} />
                    </div>

                    <span className={isUnlocked ? "badge badge-emerald" : "badge badge-slate"} style={{ fontSize: "0.65rem" }}>
                      {isUnlocked ? "UNLOCKED" : "LOCKED"}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "0.925rem", fontWeight: 700, color: isUnlocked ? "var(--text-primary)" : "var(--text-muted)", marginBottom: "4px" }}>
                    {badge.name}
                  </h3>

                  <p style={{ fontSize: "0.74rem", color: "var(--text-secondary)", lineHeight: "1.35", marginBottom: "10px" }}>
                    {badge.desc}
                  </p>
                </div>

                <div style={{
                  fontSize: "0.7rem",
                  color: isUnlocked ? "#34D399" : "var(--text-muted)",
                  paddingTop: "8px",
                  borderTop: "1px solid var(--border-glass)"
                }}>
                  {isUnlocked ? `Unlocked: ${badge.unlockedDate || "Current Session"}` : `Criteria: ${badge.unlockCriteria}`}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* XP Payout Matrix & Anonymized Peer Leaderboard */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 330px), 1fr))", gap: "20px" }}>
        
        {/* XP Payout Matrix */}
        <div className="glass-panel" style={{ padding: "20px" }}>
          <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "4px" }}>
            XP / Learning Points Attribution Schedule
          </h3>
          <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginBottom: "14px" }}>
            Automated learning points calculated for verified simulator and module tasks.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {XP_RULES.map((rule, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "10px 12px",
                  background: "var(--bg-card-subtle)",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border-subtle)",
                  fontSize: "0.78rem"
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>{rule.action}</div>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{rule.note}</div>
                </div>
                <span className="mono badge badge-amber" style={{ fontSize: "0.8rem", padding: "4px 8px" }}>
                  +{rule.points} XP
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Anonymized Peer Leaderboard */}
        <div className="glass-panel" style={{ padding: "20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
            <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)" }}>
              Anonymized Operational Cohort Leaderboard
            </h3>
            <span className="badge badge-cyan">PRIVACY COMPLIANT</span>
          </div>
          <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginBottom: "14px" }}>
            Ranks operational personnel by cumulative learning points to encourage peer motivation.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {PEER_LEADERBOARD.map((peer) => (
              <div
                key={peer.rank}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 12px",
                  borderRadius: "var(--radius-sm)",
                  border: peer.isCurrentUser ? "1px solid var(--accent-primary)" : "1px solid var(--border-subtle)",
                  background: peer.isCurrentUser ? "var(--accent-primary-subtle)" : "var(--bg-card-inset)",
                  fontSize: "0.78rem"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span className="mono" style={{ fontWeight: 800, width: "16px", color: peer.rank <= 3 ? "#F59E0B" : "var(--text-muted)" }}>
                    #{peer.rank}
                  </span>
                  <div>
                    <div style={{ fontWeight: peer.isCurrentUser ? 700 : 500, color: peer.isCurrentUser ? "var(--accent-cyan)" : "var(--text-primary)" }}>
                      {peer.alias}
                    </div>
                    <div style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>{peer.track}</div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "0.72rem", color: "#F59E0B", display: "flex", alignItems: "center", gap: "3px" }}>
                    <Flame size={12} color="#F59E0B" /> {peer.streak}d
                  </span>
                  <span className="mono" style={{ fontWeight: 700, color: "var(--text-primary)" }}>{peer.xp} XP</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
