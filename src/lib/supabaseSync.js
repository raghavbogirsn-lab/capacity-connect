import { supabase } from "./supabaseClient";

const mapModuleFromDb = (row) => ({
  id: row.id,
  title: row.title,
  category: row.category,
  duration: row.duration,
  level: row.level,
  xpReward: row.xp_reward,
  shortDesc: row.short_desc,
  overview: row.overview,
  competencyVector: row.competency_vector,
  syllabus: Array.isArray(row.syllabus) ? row.syllabus : [],
  operationalTakeaway: row.operational_takeaway,
  attachments: Array.isArray(row.attachments) ? row.attachments : [],
  photos: Array.isArray(row.photos) ? row.photos : []
});

const mapModuleToDb = (mod, sortOrder = 100) => ({
  id: mod.id,
  title: mod.title,
  category: mod.category || "Functional: DWR",
  duration: mod.duration || "45 mins",
  level: mod.level || "Foundational",
  xp_reward: Number(mod.xpReward) || 50,
  short_desc: mod.shortDesc || "",
  overview: mod.overview || "",
  competency_vector: mod.competencyVector || "Functional: DWR Operation",
  syllabus: Array.isArray(mod.syllabus) ? mod.syllabus : [],
  operational_takeaway: mod.operationalTakeaway || "",
  attachments: Array.isArray(mod.attachments) ? mod.attachments : [],
  photos: Array.isArray(mod.photos) ? mod.photos : [],
  sort_order: sortOrder
});

const mapTrainerFromDb = (row) => ({
  id: row.id,
  name: row.name,
  designation: row.designation,
  specialisation: row.specialisation,
  education: row.education || "",
  age: row.age ?? "",
  experience: row.experience || "",
  dob: row.dob || "",
  email: row.email || "",
  phone: row.phone || "",
  address: row.address || "",
  assignedStation: row.assigned_station || "",
  status: row.status || "Active Duty"
});

const mapTrainerToDb = (trainer) => ({
  id: trainer.id,
  name: trainer.name,
  designation: trainer.designation || "Trainer",
  specialisation: trainer.specialisation || "Doppler Weather Radar (DWR) Operations",
  education: trainer.education || null,
  age: trainer.age !== undefined && trainer.age !== "" ? Number(trainer.age) : null,
  experience: trainer.experience || null,
  dob: trainer.dob || null,
  email: trainer.email || null,
  phone: trainer.phone || null,
  address: trainer.address || null,
  assigned_station: trainer.assignedStation || null,
  status: trainer.status || "Active Duty"
});

const mapLectureFromDb = (row, feedbacksByLecture) => ({
  id: row.id,
  moduleId: row.module_id,
  moduleTitle: row.module_title,
  title: row.title,
  instructor: row.instructor,
  instructorRole: row.instructor_role,
  duration: row.duration,
  videoLengthSeconds: row.video_length_seconds,
  difficulty: row.difficulty,
  views: row.views,
  likes: row.likes,
  avgRating: Number(row.avg_rating) || 5.0,
  description: row.description,
  topics: Array.isArray(row.topics) ? row.topics : [],
  videoUrl: row.video_url || undefined,
  feedbacks: feedbacksByLecture[row.id] || []
});

const mapProfileFromDb = (row) => ({
  user: {
    id: row.id,
    name: row.name,
    role: row.role,
    title: row.title,
    cadreId: row.cadre_id,
    station: row.station,
    avatarInitials: row.avatar_initials,
    badgeLabel: row.badge_label,
    badgeColor: row.badge_color,
    specialisation: row.specialisation || undefined,
    email: row.email
  },
  selectedRoleTrackId: row.selected_role_track_id,
  xp: row.xp,
  streakDays: row.streak_days,
  completedModules: Array.isArray(row.completed_modules) ? row.completed_modules : [],
  completedScenarios: Array.isArray(row.completed_scenarios) ? row.completed_scenarios : [],
  unlockedBadges: Array.isArray(row.unlocked_badges) ? row.unlocked_badges : [],
  competencyScores: row.competency_scores && typeof row.competency_scores === "object"
    ? row.competency_scores
    : null
});

export async function fetchInitialWorkspaceData(role) {
  if (!supabase) return null;

  const [modulesRes, trainersRes, lecturesRes, feedbackRes, profileRes] = await Promise.all([
    supabase.from("learning_modules").select("*").order("sort_order", { ascending: true }).order("id", { ascending: true }),
    supabase.from("trainers").select("*").order("created_at", { ascending: false }),
    supabase.from("video_lectures").select("*").order("created_at", { ascending: false }),
    supabase.from("lecture_feedback").select("*").order("created_at", { ascending: false }),
    supabase.from("profiles").select("*").eq("role", role).limit(1).maybeSingle()
  ]);

  const feedbacksByLecture = {};
  if (!feedbackRes.error && Array.isArray(feedbackRes.data)) {
    for (const f of feedbackRes.data) {
      if (!feedbacksByLecture[f.lecture_id]) feedbacksByLecture[f.lecture_id] = [];
      feedbacksByLecture[f.lecture_id].push({
        id: f.id,
        author: f.author,
        role: f.role,
        station: f.station,
        rating: f.rating,
        date: f.display_date || "Just now",
        comment: f.comment
      });
    }
  }

  return {
    modules: !modulesRes.error && modulesRes.data?.length ? modulesRes.data.map(mapModuleFromDb) : null,
    trainers: !trainersRes.error && trainersRes.data?.length ? trainersRes.data.map(mapTrainerFromDb) : null,
    lectures: !lecturesRes.error && lecturesRes.data?.length
      ? lecturesRes.data.map((l) => mapLectureFromDb(l, feedbacksByLecture))
      : null,
    profile: !profileRes.error && profileRes.data ? mapProfileFromDb(profileRes.data) : null
  };
}

export async function fetchProfileByRole(role) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("role", role)
    .limit(1)
    .maybeSingle();

  if (error || !data) return null;
  return mapProfileFromDb(data);
}

export async function updateProfileInDb(profileId, updates) {
  if (!supabase || !profileId) return;
  const payload = {};
  if (updates.name !== undefined) payload.name = updates.name;
  if (updates.station !== undefined) payload.station = updates.station;
  if (updates.specialisation !== undefined) payload.specialisation = updates.specialisation;
  if (updates.selectedRoleTrackId !== undefined) payload.selected_role_track_id = updates.selectedRoleTrackId;
  if (updates.xp !== undefined) payload.xp = updates.xp;
  if (updates.streakDays !== undefined) payload.streak_days = updates.streakDays;
  if (updates.completedModules !== undefined) payload.completed_modules = updates.completedModules;
  if (updates.completedScenarios !== undefined) payload.completed_scenarios = updates.completedScenarios;
  if (updates.unlockedBadges !== undefined) payload.unlocked_badges = updates.unlockedBadges;
  if (updates.competencyScores !== undefined) payload.competency_scores = updates.competencyScores;

  if (Object.keys(payload).length === 0) return;

  const { error } = await supabase.from("profiles").update(payload).eq("id", profileId);
  if (error) console.warn("Supabase profile sync warning:", error.message);
}

export async function uploadModuleAssetToStorage(file, moduleId = "general", kind = "docs") {
  if (!supabase || !file) {
    return { ok: false, error: "Supabase client is not configured." };
  }

  const safeModuleId = String(moduleId || "general").replace(/[^a-zA-Z0-9_-]/g, "_");
  const safeName = String(file.name || "document").replace(/[^a-zA-Z0-9._-]/g, "_");
  const uniquePrefix = `${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const storagePath = `${safeModuleId}/${kind}/${uniquePrefix}_${safeName}`;

  const { error: uploadError } = await supabase.storage
    .from("module-assets")
    .upload(storagePath, file, {
      cacheControl: "3600",
      upsert: true,
      contentType: file.type || "application/octet-stream"
    });

  if (uploadError) {
    return { ok: false, error: uploadError.message };
  }

  const { data: publicData } = supabase.storage
    .from("module-assets")
    .getPublicUrl(storagePath);

  return {
    ok: true,
    asset: {
      id: `${kind}_${uniquePrefix}`,
      name: file.name,
      size: file.size,
      type: file.type || "application/octet-stream",
      url: publicData?.publicUrl || "",
      storagePath
    }
  };
}

export async function upsertModuleInDb(mod, sortOrder = 100) {
  if (!supabase) return { ok: false, error: "Supabase not configured" };
  const { error } = await supabase
    .from("learning_modules")
    .upsert(mapModuleToDb(mod, sortOrder), { onConflict: "id" });
  if (error) {
    console.warn("Supabase module upsert warning:", error.message);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function deleteModuleInDb(moduleId) {
  if (!supabase) return { ok: false, error: "Supabase not configured" };
  const { error } = await supabase.from("learning_modules").delete().eq("id", moduleId);
  if (error) {
    console.warn("Supabase module delete warning:", error.message);
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function upsertTrainerInDb(trainer) {
  if (!supabase) return;
  const { error } = await supabase
    .from("trainers")
    .upsert(mapTrainerToDb(trainer), { onConflict: "id" });
  if (error) console.warn("Supabase trainer upsert warning:", error.message);
}

export async function deleteTrainerInDb(trainerId) {
  if (!supabase) return;
  const { error } = await supabase.from("trainers").delete().eq("id", trainerId);
  if (error) console.warn("Supabase trainer delete warning:", error.message);
}

export async function insertLectureInDb(lecture) {
  if (!supabase) return;
  const { error } = await supabase.from("video_lectures").upsert(
    {
      id: lecture.id,
      module_id: lecture.moduleId,
      module_title: lecture.moduleTitle || "",
      title: lecture.title,
      instructor: lecture.instructor,
      instructor_role: lecture.instructorRole || "Trainer",
      duration: lecture.duration || "20 mins",
      video_length_seconds: Number(lecture.videoLengthSeconds) || 1200,
      difficulty: lecture.difficulty || "Foundational",
      views: Number(lecture.views) || 1,
      likes: Number(lecture.likes) || 0,
      avg_rating: Number(lecture.avgRating) || 5.0,
      description: lecture.description || "",
      topics: Array.isArray(lecture.topics) ? lecture.topics : [],
      video_url: lecture.videoUrl || null
    },
    { onConflict: "id" }
  );
  if (error) console.warn("Supabase lecture insert warning:", error.message);
}

export async function deleteLectureInDb(lectureId) {
  if (!supabase) return;
  const { error } = await supabase.from("video_lectures").delete().eq("id", lectureId);
  if (error) console.warn("Supabase lecture delete warning:", error.message);
}

export async function insertLectureFeedbackInDb(lectureId, feedback, newAvgRating) {
  if (!supabase) return;
  const { error: fbError } = await supabase.from("lecture_feedback").insert({
    id: feedback.id,
    lecture_id: lectureId,
    author: feedback.author,
    role: feedback.role,
    station: feedback.station,
    rating: feedback.rating,
    display_date: feedback.date || "Just now",
    comment: feedback.comment
  });
  if (fbError) {
    console.warn("Supabase feedback insert warning:", fbError.message);
    return;
  }
  const { error: avgError } = await supabase
    .from("video_lectures")
    .update({ avg_rating: Number(newAvgRating) })
    .eq("id", lectureId);
  if (avgError) console.warn("Supabase lecture rating update warning:", avgError.message);
}
