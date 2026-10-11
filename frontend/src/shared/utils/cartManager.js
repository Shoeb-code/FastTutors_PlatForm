import { addSavedTutorApi, removeSavedTutorApi, getSavedTutorsApi } from "../../modules/parent/services/parentApi.js";

const LOCAL_STORAGE_CART_KEY = "fasttutors_saved_tutors";

export const getLocalSavedTutors = () => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const saveLocalSavedTutors = (tutors) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_CART_KEY, JSON.stringify(tutors));
  } catch (e) {
    console.error("Local storage error:", e);
  }
};

export const isTutorSaved = (tutorId, localList = null) => {
  if (!tutorId) return false;
  const list = localList || getLocalSavedTutors();
  return list.some((t) => (t._id || t.id || t) === tutorId);
};

export const addTutorToCart = async (tutor, isAuthenticated = false) => {
  const tutorId = tutor._id || tutor.id;
  if (!tutorId) return false;

  // Save to local storage
  const current = getLocalSavedTutors();
  const exists = current.some((t) => (t._id || t.id) === tutorId);
  if (!exists) {
    current.push(tutor);
    saveLocalSavedTutors(current);
  }

  // If authenticated, sync with backend
  if (isAuthenticated) {
    try {
      await addSavedTutorApi(tutorId);
    } catch (err) {
      console.warn("Backend save failed, saved locally:", err);
    }
  }

  return true;
};

export const removeTutorFromCart = async (tutorId, isAuthenticated = false) => {
  if (!tutorId) return false;

  // Remove from local storage
  const current = getLocalSavedTutors();
  const updated = current.filter((t) => (t._id || t.id) !== tutorId);
  saveLocalSavedTutors(updated);

  // If authenticated, remove from backend
  if (isAuthenticated) {
    try {
      await removeSavedTutorApi(tutorId);
    } catch (err) {
      console.warn("Backend remove failed, updated locally:", err);
    }
  }

  return true;
};
