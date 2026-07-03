import api from "../../../services/api.js";

/* SEND OTP */
export const sendParentOtp = async (payload) => {
    try {
      const response = await api.post("/parents/send-otp", payload);
      return response.data;
    } catch (error) {
      throw (error.response?.data ||{ message:"Failed to send OTP", } );
    }
  };

/* VERIFY OTP + CREATE PARENT + TUITION */
export const verifyParentOtp = async (email,otp) => {
    try {
      const response =await api.post("/parents/verify-otp",{email, otp,});
      return response.data;
    } catch (error) {
      throw (error.response?.data ||{message:"OTP verification failed", } );
    }
  };

  export const sendParentLoginOtp = async (email) => {
    try {
      const response = await api.post("/parents/login/send-otp",{email});
      return response.data;

    } catch (error) {

      throw (
        error.response?.data || {message:"Failed to send OTP", }
      );
    }
  };

/* VERIFY LOGIN OTP */
export const verifyParentLoginOtp = async (email, otp) => {
    try {
      const response = await api.post("/parents/login/verify-otp",
          {email,otp,});
      return response.data;

    } catch (error) {
      throw (
        error.response?.data || {message:"OTP verification failed",}
      );
    }
  };


  export const getCurrentParent = async () => {
  try {
    const response = await api.get("/parents/me");
    return response.data;

  } catch (error) {
    throw (error.response?.data || { message:"Failed to fetch parent",});
  }
};



// export const logoutApi = async () => {
//   const response = await api.post("/auth/logout");
//   return response.data;
// };

export const getParentDashboard = async () => {
  try {
    const response = await api.get("/parents/dashboard" );
    return response.data;
  } catch (error) {

    throw ( error.response?.data || { message: "Failed to fetch dashboard", } );
  }
};

export const getMyEnquiries =async () => {
  try {
    const response = await api.get("/parents/my-enquiries");
    return response.data;
  } catch (error) {
    throw (error.response ?.data || {message:"Failed to fetch enquiries",});
  }
};



/* DELETE TUITION */
export const deleteTuition =async (id) => {
  try {
    const response = await api.delete(`/parents/tuition/${id}`);
    return response.data;
  } catch (error) {
    throw (error.response?.data || {
        message:"Failed to delete tuition", }
    );
  }
};


/* GET TUITION BY ID */
export const getTuitionById = async (id) => {
  try {
    const response = await api.get(`/parents/tuition/${id}`);
    return response.data;
  } catch (error) {
    throw ( error.response?.data || { message:"Failed to fetch tuition",}
    );
  }
};


/* UPDATE TUITION */
export const updateTuition = async (id,payload) => {
  try {
    const response =  await api.put(`/parents/tuition/${id}`,payload);
    return response.data;
  } catch (error) {
    throw ( error.response?.data || {
        message:"Failed to update tuition",
      }
    );
  }
};

// update Profile 

export const updateParentProfile = async(payload) =>{
  try {
          
          const {data} = await api.put("/parents/update-profile",payload)
          return data;
  } catch (error) {
       throw(error.response?.parent || { message:"Failed to update Profile" })
  }
}