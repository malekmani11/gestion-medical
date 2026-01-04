import { useEffect, useState } from "react";
import api from "../../api/axios";

const PatientFactures = () => {
  const [factures, setFactures] = useState([]);

  useEffect(() => {
    api.get("/factures/patient/me")
      .then(res => setFactures(res.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2>💳 Mes factures</h2>

      {factures.length === 0 ? (
        <p>Aucune facture</p>
      ) : (
        <ul>
          {factures.map(f => (
            <li key={f._id}>
              {f.montant} DT — {f.statut}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PatientFactures;
