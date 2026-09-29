const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

export const getMapboxToken = () => {
  if (!MAPBOX_TOKEN) {
    console.error("Mapbox access token is missing.");
    return null;
  }

  return MAPBOX_TOKEN;
};

/**
 * Convert browser coordinates into a readable address.
 */
export const reverseGeocode = async (latitude, longitude) => {
  const token = getMapboxToken();

  if (!token) {
    throw new Error("Mapbox access token is not configured.");
  }

  const url = `https://api.mapbox.com/search/geocode/v6/reverse` +
    `?longitude=${longitude}` +
    `&latitude=${latitude}` +
    `&access_token=${token}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Unable to detect your location.");
  }

  const data = await response.json();

  return data;
};

/**
 * Extract useful address fields from Mapbox response.
 */
export const parseMapboxAddress = (feature) => {
  if (!feature) {
    return {
      country: "",
      state: "",
      city: "",
      area: "",
      address: "",
      pincode: "",
      latitude: null,
      longitude: null,
    };
  }

  const properties = feature.properties || {};
  const context = properties.context || {};

  return {
    country:
      context.country?.name ||
      "",

    state:
      context.region?.name ||
      "",

    city:
      context.place?.name ||
      context.locality?.name ||
      "",

    area:
      context.locality?.name ||
      context.neighborhood?.name ||
      "",

    address:
      properties.full_address ||
      properties.name ||
      "",

    pincode:
      context.postcode?.name ||
      "",

    latitude:
      feature.geometry?.coordinates?.[1] ?? null,

    longitude:
      feature.geometry?.coordinates?.[0] ?? null,
  };
};

/**
 * Get user's current browser location.
 */
export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(
        new Error(
          "Location services are not supported by this browser."
        )
      );
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            reject(
              new Error(
                "Location permission was denied. Please allow location access."
              )
            );
            break;

          case error.POSITION_UNAVAILABLE:
            reject(
              new Error(
                "Your current location could not be determined."
              )
            );
            break;

          case error.TIMEOUT:
            reject(
              new Error(
                "Location request timed out. Please try again."
              )
            );
            break;

          default:
            reject(
              new Error(
                "Unable to determine your current location."
              )
            );
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  });
};