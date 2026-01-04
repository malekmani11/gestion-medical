import { useEffect, useState } from "react";
import api from "../../../api/axios";
import { Link } from "react-router-dom";

const PatientList = () => {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    api.get("/patients")
      .then(res => setPatients(res.data))
      .catch(console.error);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce patient ?")) return;

    try {
      await api.delete(`/patients/${id}`);
      setPatients(prev => prev.filter(p => p._id !== id));
    } catch (err) {
      console.error(err);
      alert("Erreur suppression patient");
    }
  };

  return (
    <div className="dashboard-body">
      <h2>👤 Patients</h2>


      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Téléphone</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {patients.map(p => (
            <tr key={p._id}>
              <td>{p.nom}</td>
              <td>{p.prenom}</td>
              <td>{p.telephone || "-"}</td>
              <td>
                <Link to={`/secretaire/patients/edit/${p._id}`}>✏️</Link>

                <button
                  onClick={() => handleDelete(p._id)}
                  style={{
                    marginLeft: "10px",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: "red"
                  }}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PatientList;
