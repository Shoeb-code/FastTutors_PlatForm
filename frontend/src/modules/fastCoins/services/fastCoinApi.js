import api
from "../../../services/api";

/* GET PURCHASE HISTORY */
export const getPurchaseHistory = async () => {
  try {
    const response =await api.get("/tutor/coins/history");
    return response.data;

  } catch (error) {
    throw (error.response
        ?.data || {message:"Failed to fetch purchase history",}
    );
  }
};