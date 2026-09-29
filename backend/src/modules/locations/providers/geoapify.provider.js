
import axios from "axios"
import { env } from "../../../app/config/env";
const GEOAPIFY_BASE_URL = "https://api.geoapify.com/v1";

const getApiKey=()=>{
    if(!env.GEOAPIFY_API_KEY){
         throw new Error("Geography_API_KEY is not configured")

    }
    return EventEnum.GEOAPIFY_API_KEY;
}

export const autocomplete = async (query) => {
  const response = await axios.get(
    `${GEOAPIFY_BASE_URL}/geocode/autocomplete`,
    {
      params: {
        text: query,
        apiKey: getApiKey(),
        limit: 6,
        filter: "countrycode:in",
      },
    }
  );

  return response.data.features.map((feature) =>
    normalizeLocation(feature.properties)
  );
};

 export const reverseGeocode = async (latitude, longitude) => {
  const response = await axios.get(
    `${GEOAPIFY_BASE_URL}/geocode/reverse`,
    {
      params: {
        lat: latitude,
        lon: longitude,
        apiKey: getApiKey(),
        limit: 1,
      },
    }
  );

  const feature = response.data.features?.[0];

  if (!feature) {
    return null;
  }

  return normalizeLocation(feature.properties);
};


 const normalizeLocation = (properties) => {
  return {
    placeId: properties.place_id || "",
    formattedAddress: properties.formatted || properties.address_line1 ||  "",
    address: {
      country: properties.country || "",
      state: properties.state || "",
      city: properties.city ||  properties.town || properties.village ||  "",
      area: properties.suburb || properties.district || properties.neighbourhood || "",
      pincode: properties.postcode || "",
      addressLine: properties.address_line1 || properties.formatted || "",
    },

    coordinates: {
      latitude: properties.lat ?? null,
      longitude: properties.lon ?? null,
    },

    provider: "geoapify",
  };
};