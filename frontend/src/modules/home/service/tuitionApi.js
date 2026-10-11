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

// get all tutors with filter and pagination support
export const getAllTutorsApi = async (params = {}) => {
  let queryStr = "";
  if (typeof params === "number") {
    queryStr = `page=${params}&limit=12`;
  } else if (typeof params === "object" && params !== null) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        searchParams.append(key, value);
      }
    });
    queryStr = searchParams.toString();
  }
  const endpoint = queryStr ? `/tutor?${queryStr}` : "/tutor";
  const response = await api.get(endpoint);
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

