import axios from "axios";
import { env } from "../../../app/config/env.js";

const MAPBOX_BASE_URL = "https://api.mapbox.com";

const getApiToken = () => {
  return env.MAPBOX_SECRET_TOKEN || "";
};

/**
 * Forward Geocoding
 *
 * Converts:
 * address / pincode / place name
 *
 * into:
 * location suggestions + coordinates
 */
export const autocomplete = async (query) => {
  if (!query || !query.trim()) {
    return [];
  }

  if (!env.MAPBOX_SECRET_TOKEN) {
    return [];
  }

  const response = await axios.get(
    `${MAPBOX_BASE_URL}/search/geocode/v6/forward`,
    {
      params: {
        q: query.trim(),

        access_token: getApiToken(),

        // Restrict search to India
        country: "IN",

        // Number of suggestions
        limit: 6,
      },

      timeout: 8000,
    }
  );

  return (response.data.features || []).map(normalizeLocation);
};

/**
 * Reverse Geocoding
 *
 * Converts:
 * latitude + longitude
 *
 * into:
 * address information
 */
export const reverseGeocode = async (latitude, longitude) => {
  if (
    latitude === undefined ||
    longitude === undefined ||
    latitude === null ||
    longitude === null
  ) {
    throw new Error("Latitude and longitude are required");
  }

  if (!env.MAPBOX_SECRET_TOKEN) {
    return null;
  }

  const response = await axios.get(
    `${MAPBOX_BASE_URL}/search/geocode/v6/reverse`,
    {
      params: {
        longitude,
        latitude,

        access_token: getApiToken(),

        country: "IN",
      },

      timeout: 8000,
    }
  );

  const feature = response.data.features?.[0];

  if (!feature) {
    return null;
  }

  return normalizeLocation(feature);
};

/**
 * Normalize Mapbox response
 *
 * Keeps Mapbox-specific response details
 * away from the rest of your application.
 */
const normalizeLocation = (feature) => {
  const properties = feature.properties || {};

  const coordinates = feature.geometry?.coordinates || [];

  const context = properties.context || {};

  return {
    placeId: feature.id || "",

    formattedAddress:
      properties.full_address ||
      properties.name_preferred ||
      properties.name ||
      "",

    address: {
      country:
        context.country?.name ||
        "",

      state:
        context.region?.name ||
        "",

      city:
        context.place?.name ||
        context.locality?.name ||
        context.district?.name ||
        "",

      area:
        context.neighborhood?.name ||
        context.locality?.name ||
        "",

      pincode:
        context.postcode?.name ||
        "",

      addressLine:
        properties.full_address ||
        properties.name ||
        "",
    },

    coordinates: {
      longitude: coordinates[0] ?? null,
      latitude: coordinates[1] ?? null,
    },

    provider: "mapbox",
  };
};