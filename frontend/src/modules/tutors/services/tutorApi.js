import api from "../../../services/api";

export const getTutorProfileApi =async () => {
    const response =await api.get("/tutor/profile");
    
    return response.data;
  };

  export const updateTutorProfileApi =async (profileData) => {
     
    const response = await api.patch("/tutor/edit-profile",profileData);
    return response.data;
  };
  export const uploadTutorMediaApi = async (formData) => {
    const response = await api.post("/tutor/upload-media",formData,
        {headers: {"Content-Type":"multipart/form-data",},});
        
    return response.data;
  };


  // tutorApi.js

export const getAppliedTuitions = async () => {
  const response = await api.get("/tutor/applied-tuitions");
  
  return response.data;
};

export const getTutorNotificationsApi = async () => {
  const response = await api.get("/tutor/notifications");
  return response.data;
};

