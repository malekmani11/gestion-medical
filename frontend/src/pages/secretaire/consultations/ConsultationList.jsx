import { useEffect, useState } from "react";
import api from "../../../api/axios";

const ConsultationList = () => {
  const [consultations, setConsultations] = useState([]);

  useEffect(() => {
    api.get("/consultations")
      .then(res => setConsultations(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="dashboard-body">
      <h2>🩺 Consultations</h2>

      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Médecin</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {consultations.map(c => (
            <tr key={c._id}>
              <td>{c.patient?.nom} {c.patient?.prenom}</td>
              <td>{c.medecin?.nom}</td>
              <td>{new Date(c.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ConsultationList;
