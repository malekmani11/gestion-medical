import { useEffect, useState } from "react";
import api from "../../../api/axios";
import { useNavigate } from "react-router-dom";
import "../../../styles/table.css";


const ConsultationList = () => {
  const [consultations, setConsultations] = useState([]);
  const navigate = useNavigate();

useEffect(() => {
  api.get("/consultations/mes-consultations", {
    headers: {
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
    },
  })
    .then(res => {
      console.log("DATA:", res.data);
      setConsultations(res.data);
    })
    .catch(err => {
      console.error("ERR:", err.response?.status, err.message);
    });
}, []);


  return (
    <div className="dashboard-body">
      <h2>🩺 Mes consultations</h2>

      {consultations.length === 0 ? (
        <p>Aucune consultation</p>
      ) : (
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {consultations.map(c => (
              <tr key={c._id}>
                <td>{c.patient?.nom} {c.patient?.prenom}</td>
                <td>{new Date(c.createdAt).toLocaleDateString()}</td>
        <td className="actions-cell">
  <button
    className="action-pill view"
    onClick={() => navigate(`/medecin/consultations/${c._id}`)}
  >
    👁️ 
  </button>

  <button
    className="action-pill edit"
    onClick={() => navigate(`/medecin/consultations/${c._id}/edit`)}
  >
    ✏️
  </button>
</td>


              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ConsultationList;
