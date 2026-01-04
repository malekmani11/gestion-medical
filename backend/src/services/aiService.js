import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const analyzeConsultation = async (consultationId, token) => {
  const res = await axios.post(
    `${API_URL}/ai/consultation/${consultationId}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  return res.data;
};
