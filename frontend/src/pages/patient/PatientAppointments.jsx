import { useEffect, useState } from "react";
import api from "../../api/axios";

const PatientAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    api.get("/appointments/my")
      .then(res => setAppointments(res.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2>📅 Mes rendez-vous</h2>

      {appointments.length === 0 ? (
        <p>Aucun rendez-vous</p>
      ) : (
        <ul>
          {appointments.map(rdv => (
            <li key={rdv._id}>
              {new Date(rdv.dateHeure).toLocaleString()} — {rdv.medecin?.nom}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PatientAppointments;
