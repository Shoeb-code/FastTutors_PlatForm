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

export const buyFastCoins = async(payload)=>{
  console.log("payload",payload);
   const response = await api.post('/tutor/coins/buy',payload);
   console.log("response-->",response);
   return response.data;
}