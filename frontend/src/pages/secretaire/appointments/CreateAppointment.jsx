import { useEffect, useState } from "react";
import api from "../../../api/axios";
import "../../../styles/form.css";

const CreateAppointment = () => {
  const [patients, setPatients] = useState([]);
  const [medecins, setMedecins] = useState([]);

  const [form, setForm] = useState({
    patient: "",
    medecin: "",
    dateHeure: "",
    motif: ""
  });

  useEffect(() => {
    api.get("/patients").then(res => setPatients(res.data));
    api.get("/users/medecins").then(res => setMedecins(res.data));
  }, []);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await api.post("/appointments", form);
      alert("Rendez-vous créé ✔");
      setForm({ patient: "", medecin: "", dateHeure: "", motif: "" });
    } catch (err) {
      console.error(err);
      alert("Erreur création rendez-vous");
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2 className="form-title">📅 Nouveau rendez-vous</h2>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label>Patient</label>
            <select name="patient" value={form.patient} onChange={handleChange} required>
              <option value="">Sélectionner un patient</option>
              {patients.map(p => (
                <option key={p._id} value={p._id}>
                  {p.nom} {p.prenom}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Médecin</label>
            <select name="medecin" value={form.medecin} onChange={handleChange} required>
              <option value="">Sélectionner un médecin</option>
              {medecins.map(m => (
                <option key={m._id} value={m._id}>
                  {m.nom}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Date & heure</label>
            <input
              type="datetime-local"
              name="dateHeure"
              value={form.dateHeure}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Motif</label>
            <input
              name="motif"
              placeholder="Motif du rendez-vous"
              value={form.motif}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              ➕ Créer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateAppointment;
