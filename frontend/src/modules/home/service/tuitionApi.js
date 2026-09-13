import api from "../../../services/api.js"

/* GET SUBJECT TUITIONS */
export const getSubjectTuitions = async (subject,page=1,limit=10) => {
    try {
      const response = await api.get(`/tuition/subject/${subject}?page=${page} &limit=${limit}`);
      return response.data;
    } catch (error) {
      throw (error.response?.data || {message:"Failed to fetch tuitions",});
    }
  };

  // get all tutors 
 export const getAllTutorsApi = async (page = 1) => {
    const response =   await api.get(`/tutor?page=${page}&limit=12`);
    return response.data;
};

export const getTutorByIdApi = async(id)=>{
    const response = await api.get(`/tutor/${id}`);
    return response.data;
}

export const getTuitionById= async(id)=>{
  const res = await api.get(`/tuition/${id}`);
  return res.data;
}

export const unlockContact = async (id) => {
  const response = await api.post(`/tuition/unlock-contact/${id}`);
  return response.data;
}; 

