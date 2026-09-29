import {
  autocomplete as mapboxAutocomplete,
  reverseGeocode as mapboxReverseGeocode,
} from "./providers/mapbox.provider.js";

/**
 * Get location suggestions
 */
export const autocompleteLocation = async (query) => {
  if (!query || !query.trim()) {
    return [];
  }

  return await mapboxAutocomplete(query);
};

/**
 * Get address from coordinates
 */
export const reverseLocation = async (latitude, longitude) => {
  return await mapboxReverseGeocode(latitude, longitude);
};