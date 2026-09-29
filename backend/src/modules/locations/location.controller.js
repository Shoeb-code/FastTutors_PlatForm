import {
  autocompleteLocation,
  reverseLocation,
} from "./location.service.js";

/**
 * GET /api/location/autocomplete?q=New Delhi
 */
export const autocomplete = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const locations = await autocompleteLocation(q);

    return res.status(200).json({
      success: true,
      data: locations,
    });
  } catch (error) {
    console.error("Location autocomplete error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch location suggestions",
    });
  }
};

/**
 * GET /api/location/reverse?latitude=28.6139&longitude=77.2090
 */
export const reverseGeocode = async (req, res) => {
  try {
    const { latitude, longitude } = req.query;

    if (
      latitude === undefined ||
      longitude === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Latitude and longitude are required",
      });
    }

    const lat = Number(latitude);
    const lng = Number(longitude);

    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      return res.status(400).json({
        success: false,
        message: "Invalid latitude or longitude",
      });
    }

    if (lat < -90 || lat > 90) {
      return res.status(400).json({
        success: false,
        message: "Latitude must be between -90 and 90",
      });
    }

    if (lng < -180 || lng > 180) {
      return res.status(400).json({
        success: false,
        message: "Longitude must be between -180 and 180",
      });
    }

    const location = await reverseLocation(lat, lng);

    if (!location) {
      return res.status(404).json({
        success: false,
        message: "No address found for this location",
      });
    }

    return res.status(200).json({
      success: true,
      data: location,
    });
  } catch (error) {
    console.error("Reverse geocoding error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to determine address",
    });
  }
};