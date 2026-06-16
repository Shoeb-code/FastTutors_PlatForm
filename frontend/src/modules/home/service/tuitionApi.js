import api from "../../../services/api.js"

/* GET SUBJECT TUITIONS */
export const getSubjectTuitions = async (subject) => {
    try {
      const response = await api.get(`/tuition/subject/${subject}`);
      return response.data;
    } catch (error) {
      throw (error.response?.data || {message:"Failed to fetch tuitions",});
    }
  };