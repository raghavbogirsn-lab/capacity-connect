// Gamification & Engagement Architecture Data
// STRICT COMPLIANCE GUARDRAIL: Points labeled strictly as "XP / Learning Points"

export const USER_LEVELS = [
  {
    level: 1,
    name: "Radar Novice",
    minXp: 0,
    maxXp: 300,
    icon: "ShieldAlert",
    color: "#CD7F32", // Bronze
    badgeGlow: "rgba(205, 127, 50, 0.4)",
    requirements: "Complete basic DWR fundamentals, pass basic radar quiz, learn primary terminology (dBZ, PPI-Z).",
    statusText: "Foundational Cadet"
  },
  {
    level: 2,
    name: "Storm Tracker",
    minXp: 300,
    maxXp: 750,
    icon: "Zap",
    color: "#94A3B8", // Silver / Slate
    badgeGlow: "rgba(148, 163, 184, 0.5)",
    requirements: "Complete 2 weather operational scenario exercises, pass intermediate assessment, attain 500+ XP.",
    statusText: "Operational Specialist"
  },
  {
    level: 3,
    name: "Weather Operations Master",
    minXp: 750,
    maxXp: 1500,
    icon: "Award",
    color: "#F59E0B", // Gold
    badgeGlow: "rgba(245, 158, 11, 0.5)",
    requirements: "Complete advanced cyclone/thunderstorm scenarios, achieve 90%+ in operational master quiz.",
    statusText: "Command Ready Forecaster"
  }
];

export const BADGES_CATALOG = [
  {
    id: "badge_radar_novice",
    name: "Radar Novice",
    tier: "Level 1",
    icon: "Compass",
    desc: "Mastered fundamental radar terminology (dBZ, m/s, PPI-Z).",
    unlockCriteria: "Accumulate 100 XP & pass initial radar quiz",
    defaultUnlocked: true,
    unlockedDate: "2024-09-15"
  },
  {
    id: "badge_storm_tracker",
    name: "Storm Tracker",
    tier: "Level 2",
    icon: "CloudRain",
    desc: "Completed live severe convective cell diagnostics on radar simulator.",
    unlockCriteria: "Complete Scenario 1 (Severe Thunderstorm & Hailstorm)",
    defaultUnlocked: true,
    unlockedDate: "2024-09-21"
  },
  {
    id: "badge_operations_master",
    name: "Weather Operations Master",
    tier: "Level 3",
    icon: "Award",
    desc: "Achieved combat-readiness across multi-vector meteorological operations.",
    unlockCriteria: "Reach 750 XP and complete all 4 emergency scenarios",
    defaultUnlocked: false,
    unlockedDate: null
  },
  {
    id: "badge_quiz_ace",
    name: "Quiz Ace (90%+)",
    tier: "Mastery",
    icon: "Zap",
    desc: "Scored 90% or higher on the 15-question verified IMD assessment.",
    unlockCriteria: "Score >= 90% in official DWR radar quiz",
    defaultUnlocked: false,
    unlockedDate: null
  },
  {
    id: "badge_scenario_specialist",
    name: "Scenario Specialist",
    tier: "Operational",
    icon: "Target",
    desc: "Executed rapid operational decision matrices under time-pressure.",
    unlockCriteria: "Successfully complete 3 or more emergency scenarios",
    defaultUnlocked: false,
    unlockedDate: null
  },
  {
    id: "badge_learning_streak",
    name: "7-Day Operational Streak",
    tier: "Discipline",
    icon: "Flame",
    desc: "Maintained active daily operational training for 7 consecutive days.",
    unlockCriteria: "7 days consecutive login and module participation",
    defaultUnlocked: true,
    unlockedDate: "2024-09-27"
  },
  {
    id: "badge_radar_explorer",
    name: "Radar Explorer",
    tier: "Specialist",
    icon: "Radio",
    desc: "Interrogated all 5 IMD DWR products (PPI-Z, PPI-V, SRI, VVP-2, SW).",
    unlockCriteria: "Interact with every radar product in the DWR simulator",
    defaultUnlocked: true,
    unlockedDate: "2024-09-24"
  },
  {
    id: "badge_weather_knowledge_pro",
    name: "Weather Knowledge Pro",
    tier: "Academic",
    icon: "BookOpen",
    desc: "Completed foundational synoptic, thermodynamic, and radar modules.",
    unlockCriteria: "Complete at least 5 foundational learning micro-modules",
    defaultUnlocked: false,
    unlockedDate: null
  }
];

export const XP_RULES = [
  { action: "Module Completion", points: 50, note: "Awarded per finished micro-learning module" },
  { action: "Scenario Complete", points: 100, note: "Awarded upon successful decision tree execution" },
  { action: "Perfect Quiz (100%)", points: 25, note: "Bonus awarded for flawless assessment accuracy" },
  { action: "Daily Learning Streak", points: 10, note: "Daily login and simulation engagement reward" }
];

export const PEER_LEADERBOARD = [
  { rank: 1, alias: "Officer_Alpha_91", track: "Cyclone Forecaster", xp: 1240, streak: 14, badge: "Master" },
  { rank: 2, alias: "Trainee_Cadet_42", track: "Nowcasting Forecaster", xp: 980, streak: 11, badge: "Master" },
  { rank: 3, alias: "Met_Station_Delta", track: "Aviation Meteorological", xp: 820, streak: 9, badge: "Tracker" },
  { rank: 4, alias: "You (Current Trainee)", track: "Nowcasting Forecaster", xp: 470, streak: 7, badge: "Tracker", isCurrentUser: true },
  { rank: 5, alias: "Hydromet_Unit_07", track: "Hydrometeorological", xp: 410, streak: 5, badge: "Novice" },
  { rank: 6, alias: "Agro_Advisory_KVK", track: "Agrometeorological", xp: 350, streak: 4, badge: "Novice" }
];
