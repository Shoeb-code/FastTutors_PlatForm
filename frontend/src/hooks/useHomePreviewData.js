import { useEffect, useState } from "react";
import api from "../services/api";
import { getAllTutorsApi } from "../modules/home/service/tuitionApi";

let cachedPreview = null;
let inFlightPromise = null;

function scoreTutor(tutor) {
  return (
    (tutor?.profilePhoto ? 2 : 0) +
    (tutor?.headline ? 2 : 0) +
    (tutor?.subjects?.length ? 1 : 0)
  );
}

function fetchHomePreviewOnce() {
  if (cachedPreview) {
    return Promise.resolve(cachedPreview);
  }
  if (!inFlightPromise) {
    inFlightPromise = Promise.all([
      getAllTutorsApi({ page: 1, limit: 8 }).catch(() => null),
      api
        .get("/tuition/recent")
        .then((r) => r.data)
        .catch(() => null),
    ]).then(([tutorsRes, tuitionRes]) => {
      const rawTutors = Array.isArray(tutorsRes?.tutors)
        ? tutorsRes.tutors
        : [];
      const tutors = [...rawTutors]
        .sort((a, b) => scoreTutor(b) - scoreTutor(a))
        .slice(0, 2);

      const tuitionsList = Array.isArray(tuitionRes?.data)
        ? tuitionRes.data
        : [];
      const recentTuition = tuitionsList.length > 0 ? tuitionsList[0] : null;

      cachedPreview = { tutors, recentTuition };
      inFlightPromise = null;
      return cachedPreview;
    });
  }
  return inFlightPromise;
}

/**
 * Shared cached preview data for homepage sections (`HeroDiscovery`, `ParentShowcase`).
 * Ensures `/tutor` and `/tuition/recent` are fetched once in parallel and reused cleanly.
 */
export function useHomePreviewData() {
  const [state, setState] = useState(() => ({
    tutors: cachedPreview?.tutors || [],
    recentTuition: cachedPreview?.recentTuition || null,
    loading: !cachedPreview,
  }));

  useEffect(() => {
    if (cachedPreview) return;
    let active = true;
    fetchHomePreviewOnce().then((data) => {
      if (!active) return;
      setState({
        tutors: data.tutors,
        recentTuition: data.recentTuition,
        loading: false,
      });
    });
    return () => {
      active = false;
    };
  }, []);

  return state;
}
