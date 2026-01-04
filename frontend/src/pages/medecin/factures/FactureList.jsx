import { useEffect, useState } from "react";
import api from "../../../api/axios";
import "../../../styles/table.css";

const FactureList = () => {
  const [factures, setFactures] = useState([]);

 useEffect(() => {
  api.get("/factures/mes-factures")
    .then(res => {
      const validFactures = Array.isArray(res.data)
        ? res.data.filter(f => f.consultation && f.consultation.patient)
        : [];

      setFactures(validFactures);
    })
    .catch(console.error);
}, []);

  return (
    <div className="dashboard-content">
      <h2>🧾 Mes factures</h2>

      {factures.length === 0 ? (
        <p>Aucune facture disponible</p>
      ) : (
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Montant</th>
              <th>Statut</th>
            </tr>
          </thead>

          <tbody>
            {factures.map(f => (
              <tr key={f._id}>
                <td>
                  {f.consultation?.patient?.nom}{" "}
                  {f.consultation?.patient?.prenom}
                </td>
                <td>{f.montant} DT</td>
                <td>
                  <span className={`badge ${f.statut === "payée" ? "success" : "danger"}`}>
                    {f.statut}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default FactureList;
