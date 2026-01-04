import { useEffect, useState } from "react";
import api from "../../api/axios";

const PatientConsultations = () => {
  const [consultations, setConsultations] = useState([]);

  useEffect(() => {
    api.get("/consultations/patient/me")
      .then(res => setConsultations(res.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2>🩺 Mes consultations</h2>

      {consultations.length === 0 ? (
        <p>Aucune consultation</p>
      ) : (
        <ul>
          {consultations.map(c => (
            <li key={c._id}>
              {new Date(c.createdAt).toLocaleDateString()} — {c.medecin?.nom}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PatientConsultations;
