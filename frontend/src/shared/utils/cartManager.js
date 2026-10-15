import { addSavedTutorApi, removeSavedTutorApi, getSavedTutorsApi } from "../../modules/parent/services/parentApi.js";

export const getActiveCartKey = (userId = null) => {
  const uid = userId || (typeof localStorage !== "undefined" ? localStorage.getItem("fasttutors_current_user_id") : null);
  return uid ? `fasttutors_saved_tutors_${uid}` : null;
};

export const setCurrentCartUser = (userId) => {
  try {
    if (userId) {
      localStorage.setItem("fasttutors_current_user_id", String(userId));
    } else {
      localStorage.removeItem("fasttutors_current_user_id");
    }
    notifyCartUpdate();
  } catch (e) {
    // ignore
  }
};

export const getLocalSavedTutors = (userId = null) => {
  try {
    const key = getActiveCartKey(userId);
    if (!key) return [];
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const saveLocalSavedTutors = (tutors, userId = null) => {
  try {
    const key = getActiveCartKey(userId);
    if (!key) return;
    localStorage.setItem(key, JSON.stringify(tutors || []));
    notifyCartUpdate();
  } catch (e) {
    console.error("Local storage error:", e);
  }
};

export const notifyCartUpdate = () => {
  try {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("fasttutors_cart_updated", {
          detail: { count: getLocalSavedTutors().length },
        })
      );
    }
  } catch (e) {
    // ignore
  }
};

export const normalizeTutorForCart = (tutor) => {
  if (!tutor) return null;
  const id = tutor._id || tutor.id;
  const userId = typeof tutor.userId === "object" ? tutor.userId?._id : tutor.userId || id;
  const name = tutor.name || tutor.userId?.name || "Tutor";
  const profilePhoto = tutor.profilePhoto || tutor.userId?.profilePhoto || "";
  const headline = tutor.headline || "";
  const pricing = tutor.pricing || {};
  const subjects = Array.isArray(tutor.subjects) ? tutor.subjects : [];
  const location = tutor.location || {};
  const isVerified = Boolean(tutor.isVerified);
  const averageRating = tutor.averageRating ?? tutor.analytics?.averageRating ?? 5.0;

  return {
    ...tutor,
    _id: id,
    id: id,
    userId: userId,
    name,
    profilePhoto,
    headline,
    pricing,
    subjects,
    location,
    isVerified,
    averageRating,
  };
};

export const isTutorSaved = (tutorId, localList = null, userId = null) => {
  if (!tutorId) return false;
  const targetId = String(tutorId);
  const list = localList || getLocalSavedTutors(userId);
  return list.some((t) => {
    if (!t) return false;
    if (typeof t === "string") return t === targetId;
    const tid = t._id || t.id || t.tutorId;
    const uid = typeof t.userId === "object" ? t.userId?._id : t.userId;
    return (
      (tid && String(tid) === targetId) ||
      (uid && String(uid) === targetId)
    );
  });
};

export const addTutorToCart = async (tutor, isAuthenticated = false, userId = null) => {
  const tutorId = tutor?._id || tutor?.id;
  if (!tutorId) return false;

  // STRICT: Only authenticated parents can shortlist/cart tutors
  if (!isAuthenticated || !userId) {
    console.warn("FastTutors: User must be logged in as parent to shortlist a tutor.");
    return false;
  }

  const current = getLocalSavedTutors(userId);
  const exists = isTutorSaved(tutorId, current, userId);

  if (!exists) {
    const normalized = normalizeTutorForCart(tutor);
    if (normalized) {
      current.push(normalized);
      saveLocalSavedTutors(current, userId);
    }
  }

  // Persist to parent's MongoDB record
  try {
    await addSavedTutorApi(tutorId);
  } catch (err) {
    console.warn("Backend save failed, saved locally:", err);
  }

  return true;
};

export const removeTutorFromCart = async (tutorId, isAuthenticated = false, userId = null) => {
  if (!tutorId || !isAuthenticated || !userId) return false;
  const targetId = String(tutorId);

  const current = getLocalSavedTutors(userId);
  const updated = current.filter((t) => {
    if (!t) return false;
    if (typeof t === "string") return t !== targetId;
    const tid = t._id || t.id || t.tutorId;
    const uid = typeof t.userId === "object" ? t.userId?._id : t.userId;
    return String(tid) !== targetId && (!uid || String(uid) !== targetId);
  });

  saveLocalSavedTutors(updated, userId);

  // Remove from MongoDB
  try {
    await removeSavedTutorApi(tutorId);
  } catch (err) {
    console.warn("Backend remove failed, updated locally:", err);
  }

  return true;
};

export const syncCartWithBackend = async (userId = null) => {
  try {
    const response = await getSavedTutorsApi();
    const apiTutors = Array.isArray(response?.savedTutors)
      ? response.savedTutors
      : Array.isArray(response?.data)
      ? response.data
      : Array.isArray(response)
      ? response
      : [];

    const normalizedList = apiTutors.map(normalizeTutorForCart).filter(Boolean);
    saveLocalSavedTutors(normalizedList, userId);
    return normalizedList;
  } catch (err) {
    console.warn("Cart backend sync failed:", err);
    return getLocalSavedTutors(userId);
  }
};
