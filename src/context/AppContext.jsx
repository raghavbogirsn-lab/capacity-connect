import React, { createContext, useContext, useState, useEffect } from "react";
import { IMD_ROLE_TRACKS, DEFAULT_TRAINEE_SCORES, FRAC_VECTORS } from "../data/competencyData";
import { BADGES_CATALOG, USER_LEVELS } from "../data/badgesData";
import { LEARNING_MODULES } from "../data/modulesData";
import { WEATHER_SCENARIOS } from "../data/scenariosData";
import { DEFAULT_VIDEO_LECTURES } from "../data/videoLecturesData";
import confetti from "canvas-confetti";
import { isSupabaseConfigured } from "../lib/supabaseClient";
import {
  fetchInitialWorkspaceData,
  updateProfileInDb,
  upsertModuleInDb,
  deleteModuleInDb,
  upsertTrainerInDb,
  deleteTrainerInDb,
  insertLectureInDb,
  deleteLectureInDb,
  insertLectureFeedbackInDb
} from "../lib/supabaseSync";

// Default IMD Meteorological Trainer Cadre Faculty
export const DEFAULT_TRAINERS = [
  {
    id: "tr_01",
    name: "Dr. Arvind Rao",
    designation: "Senior Radar Trainer",
    specialisation: "Doppler Weather Radar (DWR) Diagnostics",
    education: "Ph.D. Atmospheric Physics (IIT Delhi)",
    age: 44,
    experience: "16 Years Operational IMD Cadre",
    dob: "1982-04-12",
    email: "arvind.rao@imd.gov.in",
    phone: "+91 98102 34567",
    address: "IMD HQ, Mausam Bhawan, Lodhi Road, New Delhi - 110003",
    assignedStation: "Delhi NCR DWR Station",
    status: "Active Duty"
  },
  {
    id: "tr_02",
    name: "Prof. Meera Kulkarni",
    designation: "Cyclone Operations Trainer",
    specialisation: "Tropical Cyclone Track & Intensity Modeling",
    education: "M.Sc. Physical Oceanography & Meteorology",
    age: 39,
    experience: "12 Years Coastal Warning Lead",
    dob: "1987-11-25",
    email: "meera.kulkarni@imd.gov.in",
    phone: "+91 97234 56789",
    address: "Cyclone Warning Centre, Visakhapatnam, Andhra Pradesh",
    assignedStation: "Bay of Bengal Warning Radar Center",
    status: "Active Duty"
  }
];

// Default Entity Profiles
export const DEFAULT_USERS = {
  trainee: {
    id: "usr_trainee_01",
    name: "Officer Raghav Kumar",
    role: "trainee",
    title: "Probationary Radar Forecaster",
    cadreId: "IMD-TR-2026-884",
    station: "Delhi NCR Radar Command",
    avatarInitials: "RK",
    badgeLabel: "Trainee Officer",
    badgeColor: "badge-blue",
    email: "raghav.kumar@imd.gov.in"
  },
  trainer: {
    id: "usr_trainer_01",
    name: "Prof. Meera Kulkarni",
    role: "trainer",
    title: "Chief Evaluator & Radar Faculty",
    cadreId: "IMD-FAC-2018-042",
    station: "Bay of Bengal Cyclone Warning Centre",
    avatarInitials: "MK",
    badgeLabel: "Trainer",
    badgeColor: "badge-emerald",
    specialisation: "Tropical Cyclone Track & Intensity Modeling",
    email: "meera.kulkarni@imd.gov.in"
  },
  admin: {
    id: "usr_admin_01",
    name: "Dr. Arvind Rao",
    role: "admin",
    title: "System Administrator & Security Lead",
    cadreId: "IMD-ADM-2012-003",
    station: "IMD HQ, Mausam Bhawan, New Delhi",
    avatarInitials: "AR",
    badgeLabel: "System Administrator",
    badgeColor: "badge-amber",
    email: "arvind.rao@imd.gov.in"
  }
};

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // View Management ('landing' | 'app')
  const [currentView, setCurrentView] = useState("landing");
  // Navigation within App
  const [activeTab, setActiveTab] = useState("dashboard");

  // Theme Management ('light' | 'dark') - Defaults to Mint & Deep-Teal Light
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("cc_theme_v2") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("cc_theme_v2", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      return next;
    });
  };

  // User & Role Management
  const [userRole, setUserRoleState] = useState(() => {
    return localStorage.getItem("cc_user_role") || "trainee";
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const savedRole = localStorage.getItem("cc_user_role") || "trainee";
    return DEFAULT_USERS[savedRole] || DEFAULT_USERS.trainee;
  });

  const setUserRole = (role) => {
    setUserRoleState(role);
    const fallbackProfile = DEFAULT_USERS[role] || DEFAULT_USERS.trainee;
    setCurrentUser(fallbackProfile);
    localStorage.setItem("cc_user_role", role);
    if (isSupabaseConfigured && isOnline) {
      fetchInitialWorkspaceData(role).then((data) => {
        if (!data) return;
        if (data.modules) setModulesList(data.modules);
        if (data.trainers) setTrainersList(data.trainers);
        if (data.lectures) setVideoLectures(data.lectures);
        if (data.profile) applyProfileSnapshot(data.profile);
      });
    }
  };

  const handleLogin = (role, customData = {}) => {
    const baseProfile = DEFAULT_USERS[role] || DEFAULT_USERS.trainee;
    const userProfile = {
      ...baseProfile,
      ...customData
    };
    setUserRoleState(role);
    setCurrentUser(userProfile);
    localStorage.setItem("cc_user_role", role);
    setCurrentView("app");
    setActiveTab("dashboard");

    if (isSupabaseConfigured && isOnline) {
      fetchInitialWorkspaceData(role).then((data) => {
        if (!data) return;
        if (data.modules) setModulesList(data.modules);
        if (data.trainers) setTrainersList(data.trainers);
        if (data.lectures) setVideoLectures(data.lectures);
        if (data.profile) {
          const mergedUser = { ...data.profile.user, ...customData };
          applyProfileSnapshot({ ...data.profile, user: mergedUser });
          if (Object.keys(customData).length > 0) {
            updateProfileInDb(mergedUser.id, {
              name: mergedUser.name,
              station: mergedUser.station,
              specialisation: mergedUser.specialisation
            });
          }
        }
      });
    }

    addToast(
      "Authenticated Successfully",
      `Logged in as ${userProfile.name} (${userProfile.badgeLabel}). Welcome to your dedicated workstation.`,
      "success"
    );
  };

  const handleLogout = () => {
    setCurrentView("landing");
    addToast(
      "Signed Out",
      "You have been safely signed out. Returning to institutional landing portal.",
      "info"
    );
  };

  const [selectedRoleTrackId, setSelectedRoleTrackIdState] = useState("nowcasting_forecaster");
  
  // User Profile & Gamification
  const [xp, setXp] = useState(470);
  const [streakDays, setStreakDays] = useState(7);
  const [completedModules, setCompletedModules] = useState(["M01", "M03", "M05"]);
  const [completedScenarios, setCompletedScenarios] = useState(["scen_1"]);
  const [unlockedBadges, setUnlockedBadges] = useState([
    "badge_radar_novice",
    "badge_storm_tracker",
    "badge_learning_streak",
    "badge_radar_explorer"
  ]);

  // Competency Scores across 12 nodes
  const [competencyScores, setCompetencyScores] = useState({ ...DEFAULT_TRAINEE_SCORES });
  const [dbConnected, setDbConnected] = useState(isSupabaseConfigured);

  const applyProfileSnapshot = (profileData) => {
    if (!profileData) return;
    if (profileData.user) setCurrentUser(profileData.user);
    if (profileData.selectedRoleTrackId) setSelectedRoleTrackIdState(profileData.selectedRoleTrackId);
    if (typeof profileData.xp === "number") setXp(profileData.xp);
    if (typeof profileData.streakDays === "number") setStreakDays(profileData.streakDays);
    if (Array.isArray(profileData.completedModules)) setCompletedModules(profileData.completedModules);
    if (Array.isArray(profileData.completedScenarios)) setCompletedScenarios(profileData.completedScenarios);
    if (Array.isArray(profileData.unlockedBadges)) setUnlockedBadges(profileData.unlockedBadges);
    if (profileData.competencyScores && Object.keys(profileData.competencyScores).length > 0) {
      setCompetencyScores(profileData.competencyScores);
    }
  };

  const setSelectedRoleTrackId = (trackId) => {
    setSelectedRoleTrackIdState(trackId);
    if (isSupabaseConfigured && isOnline) {
      updateProfileInDb(currentUser?.id, { selectedRoleTrackId: trackId });
    }
  };

  // Network State & Offline PWA Simulator
  const [isOnline, setIsOnline] = useState(true);
  const [offlineSyncQueue, setOfflineSyncQueue] = useState([]);
  
  // Toast Notifications
  const [toasts, setToasts] = useState([
    {
      id: "t_welcome",
      type: "info",
      title: "Capacity Connect Active",
      message: "Operational readiness system initialized. FRAC competency models loaded.",
      time: "Just now"
    }
  ]);

  // Modals & Drawers
  const [activeModal, setActiveModal] = useState(null); // 'fracDossier' | 'moduleDetail' | 'notificationDrawer' | 'moduleEditor'
  const [activeModuleData, setActiveModuleData] = useState(null);
  const [editingModuleData, setEditingModuleData] = useState(null); // null for new, or module object for edit

  // Dynamic Learning Modules Catalog (Custom Trainer/Admin modules supported)
  const [modulesList, setModulesList] = useState(() => {
    const saved = localStorage.getItem("cc_custom_modules");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((m) => ({
            ...m,
            syllabus: Array.isArray(m?.syllabus) ? m.syllabus : [],
            attachments: Array.isArray(m?.attachments)
              ? m.attachments.filter((a) => a && (a.url || (a.dataUrl && a.dataUrl.length < 500000)))
              : [],
            photos: Array.isArray(m?.photos)
              ? m.photos.filter((p) => p && (p.url || (p.dataUrl && p.dataUrl.length < 500000)))
              : []
          }));
        }
      } catch (e) {
        console.error("Failed to parse saved custom modules", e);
      }
    }
    return LEARNING_MODULES;
  });

  useEffect(() => {
    try {
      localStorage.setItem("cc_custom_modules", JSON.stringify(modulesList));
    } catch (e) {
      console.warn("Storage quota exceeded or error saving modules", e);
    }
  }, [modulesList]);

  // Trainer Cadre Faculty List (System Administrator managed)
  const [trainersList, setTrainersList] = useState(() => {
    const saved = localStorage.getItem("cc_trainers_list");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error("Failed to parse saved trainers list", e);
      }
    }
    return DEFAULT_TRAINERS;
  });

  useEffect(() => {
    try {
      localStorage.setItem("cc_trainers_list", JSON.stringify(trainersList));
    } catch (e) {
      console.warn("Storage quota exceeded or error saving trainers list", e);
    }
  }, [trainersList]);

  // Video Lectures List (Managed by Trainers & Admins, watched by all)
  const [videoLectures, setVideoLectures] = useState(() => {
    const saved = localStorage.getItem("cc_video_lectures");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.error("Failed to parse saved video lectures", e);
      }
    }
    return DEFAULT_VIDEO_LECTURES;
  });

  useEffect(() => {
    try {
      localStorage.setItem("cc_video_lectures", JSON.stringify(videoLectures));
    } catch (e) {
      console.warn("Storage quota exceeded saving video lectures", e);
    }
  }, [videoLectures]);

  const [activeLectureData, setActiveLectureData] = useState(null);

  // Hydrate workspace tables from isolated Capacity Connect Supabase database on mount
  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;
    fetchInitialWorkspaceData(userRole)
      .then((data) => {
        if (!active || !data) return;
        if (data.modules) setModulesList(data.modules);
        if (data.trainers) setTrainersList(data.trainers);
        if (data.lectures) setVideoLectures(data.lectures);
        if (data.profile) applyProfileSnapshot(data.profile);
        setDbConnected(true);
      })
      .catch((err) => {
        console.warn("Supabase initial hydration fell back to local cache:", err);
        if (active) setDbConnected(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Handler: Add Video Lecture (Trainer & Admin)
  const handleAddVideoLecture = (newLecture) => {
    const generatedId = newLecture.id || `lec_${Date.now()}`;
    const finalized = {
      ...newLecture,
      id: generatedId,
      instructor: newLecture.instructor || currentUser?.name || "Trainer",
      instructorRole: newLecture.instructorRole || currentUser?.badgeLabel || "Trainer",
      views: 1,
      likes: 0,
      avgRating: 5.0,
      feedbacks: []
    };
    setVideoLectures((prev) => [finalized, ...prev]);
    if (isSupabaseConfigured && isOnline) {
      insertLectureInDb(finalized);
    }
    addToast(
      "Video Lecture Uploaded",
      `"${finalized.title}" is now available in the Module ${finalized.moduleId} classroom.`,
      "success"
    );
    return finalized;
  };

  // Handler: Delete Video Lecture (Trainer & Admin)
  const handleDeleteVideoLecture = (lectureId) => {
    setVideoLectures((prev) => prev.filter((l) => l.id !== lectureId));
    if (activeLectureData?.id === lectureId) {
      setActiveLectureData(null);
    }
    if (isSupabaseConfigured && isOnline) {
      deleteLectureInDb(lectureId);
    }
    addToast("Video Lecture Removed", "The lecture video has been deleted from curriculum.", "info");
  };

  // Handler: Add Feedback to Video Lecture (Trainee, Trainer, Admin)
  const handleAddFeedback = (lectureId, feedbackData) => {
    const newFeedback = {
      id: `fb_${Date.now()}`,
      author: currentUser?.name || "Officer Trainee",
      role: userRole,
      station: currentUser?.station || "IMD Field Station",
      rating: Number(feedbackData.rating) || 5,
      date: "Just now",
      comment: feedbackData.comment
    };

    const targetLecture = videoLectures.find((l) => l.id === lectureId);
    const nextFeedbacks = [newFeedback, ...(targetLecture?.feedbacks || [])];
    const nextTotal = nextFeedbacks.reduce((sum, f) => sum + f.rating, 0);
    const nextAvg = Number((nextTotal / nextFeedbacks.length).toFixed(1));

    setVideoLectures((prev) =>
      prev.map((lec) => (lec.id === lectureId ? { ...lec, feedbacks: nextFeedbacks, avgRating: nextAvg } : lec))
    );

    if (activeLectureData?.id === lectureId) {
      setActiveLectureData((prev) => (prev ? { ...prev, feedbacks: nextFeedbacks, avgRating: nextAvg } : prev));
    }

    if (isSupabaseConfigured && isOnline) {
      insertLectureFeedbackInDb(lectureId, newFeedback, nextAvg);
    }

    addToast(
      "Feedback Submitted",
      "Your rating and remarks have been recorded for this module lecture.",
      "success"
    );
  };

  // Handler: Add Trainer
  const handleAddTrainer = (newTrainer) => {
    const generatedId = newTrainer.id || `tr_${Date.now()}`;
    const finalizedTrainer = {
      ...newTrainer,
      id: generatedId,
      designation: newTrainer.designation || "Trainer",
      specialisation: newTrainer.specialisation || "Doppler Weather Radar (DWR) Operations",
      status: "Active Duty"
    };

    setTrainersList((prev) => [finalizedTrainer, ...prev]);
    if (isSupabaseConfigured && isOnline) {
      upsertTrainerInDb(finalizedTrainer);
    }
    addToast(
      "Trainer Added Successfully",
      `"${finalizedTrainer.name}" registered as ${finalizedTrainer.designation} (${finalizedTrainer.specialisation}).`,
      "success"
    );
    return finalizedTrainer;
  };

  // Handler: Delete Trainer
  const handleDeleteTrainer = (trainerId) => {
    setTrainersList((prev) => prev.filter((t) => t.id !== trainerId));
    if (isSupabaseConfigured && isOnline) {
      deleteTrainerInDb(trainerId);
    }
    addToast("Trainer Removed", "Trainer faculty has been de-registered.", "info");
  };

  // Helper: Toast trigger
  const addToast = (title, message, type = "info") => {
    const newToast = {
      id: "toast_" + Date.now() + "_" + Math.random().toString(36).substring(2, 5),
      title,
      message,
      type, // 'info' | 'success' | 'warning' | 'alert'
      time: "Just now"
    };
    setToasts((prev) => [newToast, ...prev.slice(0, 19)]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Toggle Network State (Online vs Offline Local Backup)
  const toggleNetworkState = () => {
    if (isOnline) {
      setIsOnline(false);
      addToast(
        "Connection Lost (Simulated)",
        "Connection lost. Your current progress is saved locally in encrypted storage.",
        "warning"
      );
    } else {
      setIsOnline(true);
      addToast(
        "Connection Restored",
        "Connection restored. Syncing saved progress with server...",
        "info"
      );
      setTimeout(() => {
        const queueCount = offlineSyncQueue.length;
        setOfflineSyncQueue([]);
        addToast(
          "Sync Complete",
          `Sync completed successfully. ${queueCount > 0 ? queueCount + " records synchronized." : "Competency graph updated."}`,
          "success"
        );
      }, 1400);
    }
  };

  // Determine current user level based on XP
  const currentLevel = 
    xp >= 750 ? USER_LEVELS[2] : 
    xp >= 300 ? USER_LEVELS[1] : 
    USER_LEVELS[0];

  // Selected Role Track Object
  const currentRoleTrack = IMD_ROLE_TRACKS.find((t) => t.id === selectedRoleTrackId) || IMD_ROLE_TRACKS[1];

  // Calculate Operational Readiness Score (ORS) Dial: 0 to 100%
  // ORS = w1(Domain) + w2(Functional) + w3(Behavioural)
  const calculateReadinessScore = (scores, track) => {
    const targets = track.targets;
    let vectorRatios = { functional: 0, domain: 0, behavioural: 0 };
    
    Object.keys(FRAC_VECTORS).forEach((vecKey) => {
      const keys = FRAC_VECTORS[vecKey].keys;
      let sumRatio = 0;
      keys.forEach((k) => {
        const userVal = scores[k] || 0;
        const targetVal = targets[k] || 100;
        sumRatio += Math.min(1, userVal / targetVal);
      });
      vectorRatios[vecKey] = (sumRatio / keys.length) * 100;
    });

    const ors = 
      vectorRatios.domain * FRAC_VECTORS.domain.weight +
      vectorRatios.functional * FRAC_VECTORS.functional.weight +
      vectorRatios.behavioural * FRAC_VECTORS.behavioural.weight;

    return {
      ors: Math.round(ors),
      vectorRatios
    };
  };

  const { ors: readinessScore, vectorRatios } = calculateReadinessScore(competencyScores, currentRoleTrack);

  // Complete a Module
  const handleCompleteModule = (moduleId) => {
    if (completedModules.includes(moduleId)) {
      addToast("Module Already Completed", "You have already earned XP for this module.", "info");
      return;
    }

    const mod = modulesList.find((m) => m.id === moduleId);
    const addedXp = mod ? mod.xpReward : 50;

    const newCompleted = [...completedModules, moduleId];
    setCompletedModules(newCompleted);

    const newXp = xp + addedXp;
    setXp(newXp);

    // Boost matching competency
    const updatedScores = { ...competencyScores };
    if (moduleId === "M05") updatedScores.dwr_operation = Math.min(100, (updatedScores.dwr_operation || 50) + 12);
    if (moduleId === "M07") updatedScores.severe_storms_nowcasting = Math.min(100, (updatedScores.severe_storms_nowcasting || 44) + 16);
    if (moduleId === "M08") updatedScores.cyclone_forecasting = Math.min(100, (updatedScores.cyclone_forecasting || 50) + 15);
    if (moduleId === "M11") updatedScores.specialized_science = Math.min(100, (updatedScores.specialized_science || 56) + 14);
    if (moduleId === "M15") updatedScores.warning_communication = Math.min(100, (updatedScores.warning_communication || 58) + 10);
    setCompetencyScores(updatedScores);

    // Check Badges
    let nextBadges = unlockedBadges;
    if (newCompleted.length >= 5 && !unlockedBadges.includes("badge_weather_knowledge_pro")) {
      nextBadges = [...unlockedBadges, "badge_weather_knowledge_pro"];
      setUnlockedBadges(nextBadges);
      addToast("New Badge Earned!", "Unlocked: Weather Knowledge Pro Badge", "success");
      confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
    }

    if (!isOnline) {
      setOfflineSyncQueue((q) => [...q, { type: "MODULE_COMPLETE", moduleId, timestamp: Date.now() }]);
      addToast("Progress Saved Locally", `Module ${moduleId} marked complete. +${addedXp} XP queued for sync.`, "warning");
    } else {
      if (isSupabaseConfigured) {
        updateProfileInDb(currentUser?.id, {
          completedModules: newCompleted,
          xp: newXp,
          competencyScores: updatedScores,
          unlockedBadges: nextBadges
        });
      }
      addToast("Module Completed!", `+${addedXp} XP / Learning Points awarded for ${mod?.title || moduleId}`, "success");
    }
  };

  // Restart / Reset a Module for Re-training
  const handleRestartModule = (moduleId) => {
    const mod = modulesList.find((m) => m.id === moduleId);
    const modTitle = mod?.title || moduleId;

    const nextCompleted = completedModules.filter((id) => id !== moduleId);
    setCompletedModules(nextCompleted);
    if (isSupabaseConfigured && isOnline) {
      updateProfileInDb(currentUser?.id, { completedModules: nextCompleted });
    }

    addToast(
      "Module Restarted",
      `"${modTitle}" has been reset. You can now re-study and complete it again.`,
      "info"
    );
  };

  // Add new module (Trainer / Admin)
  const handleAddModule = async (newMod) => {
    const generatedId = newMod.id || `M${String(modulesList.length + 1).padStart(2, "0")}`;
    const finalizedMod = {
      ...newMod,
      id: generatedId,
      xpReward: Number(newMod.xpReward) || 50,
      duration: newMod.duration || "45 mins",
      level: newMod.level || "Foundational",
      category: newMod.category || "Functional: DWR",
      competencyVector: newMod.competencyVector || "Functional: DWR Operation",
      shortDesc: newMod.shortDesc || "Practical meteorological operational module.",
      overview: newMod.overview || "In-depth operational procedure module.",
      syllabus: newMod.syllabus && newMod.syllabus.length > 0 ? newMod.syllabus : ["Unit 1: Fundamentals", "Unit 2: Tactical Procedures"],
      operationalTakeaway: newMod.operationalTakeaway || "Applied operational readiness skill.",
      attachments: newMod.attachments || [],
      photos: newMod.photos || []
    };

    setModulesList((prev) => [finalizedMod, ...prev]);
    if (isSupabaseConfigured && isOnline) {
      const res = await upsertModuleInDb(finalizedMod, modulesList.length + 1);
      if (!res?.ok) {
        addToast(
          "Cloud Sync Error",
          `Module saved locally, but Supabase sync failed: ${res?.error || "Unknown error"}`,
          "warning"
        );
        return finalizedMod;
      }
    }
    addToast(
      "Module Uploaded",
      `"${finalizedMod.title}" successfully published to the catalog & database.`,
      "success"
    );
    return finalizedMod;
  };

  // Update existing module (Trainer / Admin)
  const handleUpdateModule = async (updatedMod) => {
    const existing = modulesList.find((m) => m.id === updatedMod.id);
    const merged = existing ? { ...existing, ...updatedMod } : updatedMod;
    setModulesList((prev) =>
      prev.map((mod) => (mod.id === updatedMod.id ? merged : mod))
    );
    if (activeModuleData?.id === merged.id) {
      setActiveModuleData(merged);
    }
    if (isSupabaseConfigured && isOnline) {
      const idx = modulesList.findIndex((m) => m.id === updatedMod.id);
      const res = await upsertModuleInDb(merged, idx >= 0 ? idx + 1 : 100);
      if (!res?.ok) {
        addToast(
          "Cloud Sync Error",
          `Changes kept locally, but Supabase save failed: ${res?.error || "Unknown error"}`,
          "warning"
        );
        return false;
      }
    }
    addToast(
      "Module Updated",
      `Changes and attachments for "${merged.title}" saved to database.`,
      "success"
    );
    return true;
  };

  // Delete module (Trainer / Admin)
  const handleDeleteModule = (moduleId) => {
    setModulesList((prev) => prev.filter((m) => m.id !== moduleId));
    const nextCompleted = completedModules.filter((id) => id !== moduleId);
    setCompletedModules(nextCompleted);
    if (isSupabaseConfigured && isOnline) {
      deleteModuleInDb(moduleId);
      updateProfileInDb(currentUser?.id, { completedModules: nextCompleted });
    }
    addToast(
      "Module Removed",
      `Module ${moduleId} has been deleted from the curriculum.`,
      "info"
    );
  };

  // Complete a Scenario
  const handleCompleteScenario = (scenarioId, accuracyScore = 100) => {
    const nextScenarios = completedScenarios.includes(scenarioId)
      ? completedScenarios
      : [...completedScenarios, scenarioId];
    setCompletedScenarios(nextScenarios);

    const addedXp = 100;
    const nextXp = xp + addedXp;
    setXp(nextXp);

    // Update relevant competencies
    const nextScores = {
      ...competencyScores,
      stress_decision_making: Math.min(100, (competencyScores.stress_decision_making || 48) + 12),
      severe_storms_nowcasting: Math.min(100, (competencyScores.severe_storms_nowcasting || 44) + 10)
    };
    setCompetencyScores(nextScores);

    addToast("Scenario Completed!", `Scenario finalized with high accuracy! +${addedXp} XP / Learning Points.`, "success");
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.5 } });

    // Check Scenario Specialist badge
    let nextBadges = unlockedBadges;
    if (nextScenarios.length >= 3 && !unlockedBadges.includes("badge_scenario_specialist")) {
      nextBadges = [...unlockedBadges, "badge_scenario_specialist"];
      setUnlockedBadges(nextBadges);
      addToast("Badge Unlocked!", "You earned the Scenario Specialist Badge!", "success");
    }

    if (isSupabaseConfigured && isOnline) {
      updateProfileInDb(currentUser?.id, {
        completedScenarios: nextScenarios,
        xp: nextXp,
        competencyScores: nextScores,
        unlockedBadges: nextBadges
      });
    }
  };

  // Submit Quiz Results
  const handleSubmitQuiz = (scorePercent) => {
    let earnedXp = 50; // pass reward
    if (scorePercent === 100) {
      earnedXp += 25; // perfect quiz bonus
    }

    const nextXp = xp + earnedXp;
    setXp(nextXp);

    // Update radar & DWR competencies
    const nextScores = {
      ...competencyScores,
      dwr_operation: Math.min(100, (competencyScores.dwr_operation || 52) + 15),
      severe_storms_nowcasting: Math.min(100, (competencyScores.severe_storms_nowcasting || 44) + 12)
    };
    setCompetencyScores(nextScores);

    addToast(
      "Assessment Finalized!",
      `Score: ${scorePercent}% | +${earnedXp} XP / Learning Points synced with FRAC Radar.`,
      "success"
    );

    // Unlock Quiz Ace if >= 90%
    let nextBadges = unlockedBadges;
    if (scorePercent >= 90 && !unlockedBadges.includes("badge_quiz_ace")) {
      nextBadges = [...unlockedBadges, "badge_quiz_ace"];
      setUnlockedBadges(nextBadges);
      addToast("Elite Achievement!", "Unlocked Badge: Quiz Ace (90%+ Accuracy)", "success");
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
    }

    if (isSupabaseConfigured && isOnline) {
      updateProfileInDb(currentUser?.id, {
        xp: nextXp,
        competencyScores: nextScores,
        unlockedBadges: nextBadges
      });
    }
  };

  // Trainer / Evaluator What-If Competency Adjuster
  const updateCompetencyScore = (key, value) => {
    const nextScores = {
      ...competencyScores,
      [key]: Math.max(0, Math.min(100, Number(value)))
    };
    setCompetencyScores(nextScores);
    if (isSupabaseConfigured && isOnline) {
      updateProfileInDb(currentUser?.id, { competencyScores: nextScores });
    }
  };

  // Reset to default baseline
  const resetCompetencyScores = () => {
    const baseline = { ...DEFAULT_TRAINEE_SCORES };
    setCompetencyScores(baseline);
    if (isSupabaseConfigured && isOnline) {
      updateProfileInDb(currentUser?.id, { competencyScores: baseline });
    }
    addToast("Competency Reset", "Restored standard baseline trainee assessment values.", "info");
  };

  return (
    <AppContext.Provider
      value={{
        currentView,
        setCurrentView,
        theme,
        toggleTheme,
        activeTab,
        setActiveTab,
        userRole,
        setUserRole,
        currentUser,
        setCurrentUser,
        DEFAULT_USERS,
        handleLogin,
        handleLogout,
        selectedRoleTrackId,
        setSelectedRoleTrackId,
        currentRoleTrack,
        xp,
        setXp,
        streakDays,
        currentLevel,
        completedModules,
        completedScenarios,
        unlockedBadges,
        competencyScores,
        readinessScore,
        vectorRatios,
        isOnline,
        dbConnected,
        toggleNetworkState,
        offlineSyncQueue,
        toasts,
        addToast,
        removeToast,
        activeModal,
        setActiveModal,
        activeModuleData,
        setActiveModuleData,
        editingModuleData,
        setEditingModuleData,
        modulesList,
        handleAddModule,
        handleUpdateModule,
        handleDeleteModule,
        trainersList,
        handleAddTrainer,
        handleDeleteTrainer,
        videoLectures,
        handleAddVideoLecture,
        handleDeleteVideoLecture,
        handleAddFeedback,
        activeLectureData,
        setActiveLectureData,
        handleCompleteModule,
        handleRestartModule,
        handleCompleteScenario,
        handleSubmitQuiz,
        updateCompetencyScore,
        resetCompetencyScores
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
