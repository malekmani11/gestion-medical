import { useEffect, useState } from "react";
import api from "../../../api/axios";

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        // 🩺 médecin → ses rendez-vous
        const res = await api.get("/appointments/medecin/me");
        setAppointments(res.data);
      } catch (error) {
        console.error("Erreur chargement rendez-vous", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="dashboard-body">
      <h2>📅 Mes rendez-vous</h2>

      {appointments.length === 0 ? (
        <p>Aucun rendez-vous trouvé</p>
      ) : (
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date</th>
              <th>Motif</th>
              <th>Statut</th>
            </tr>
          </thead>

   <tbody>
  {appointments.map((rdv) => (
    <tr key={rdv._id}>
      <td>{rdv.patient?.nom} {rdv.patient?.prenom}</td>
      <td>{new Date(rdv.dateHeure).toLocaleString()}</td>
      <td>{rdv.motif || "-"}</td>
      <td>
        <span className={`status ${rdv.statut}`}>
          {rdv.statut}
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

export default AppointmentList;
