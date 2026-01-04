import { useEffect, useState } from "react";
import api from "../../../api/axios";

const FactureList = () => {
  const [factures, setFactures] = useState([]);

  const toggleStatut = async (id, statut) => {
    await api.put(`/factures/${id}`, {
      statut: statut === "payée" ? "non payée" : "payée"
    });

    setFactures(prev =>
      prev.map(f =>
        f._id === id ? { ...f, statut: statut === "payée" ? "non payée" : "payée" } : f
      )
    );
  };

  useEffect(() => {
    api.get("/factures")
      .then(res => setFactures(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="dashboard-body">
      <h2>🧾 Factures</h2>

      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Montant</th>
            <th>Statut</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {factures.map(f => (
            <tr key={f._id}>
              <td>
                {f.consultation?.patient?.nom} {f.consultation?.patient?.prenom}
              </td>
              <td>{f.montant} DT</td>
              <td>{f.statut}</td>
              <td>
                <button onClick={() => toggleStatut(f._id, f.statut)}>
                  Changer statut
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FactureList;
