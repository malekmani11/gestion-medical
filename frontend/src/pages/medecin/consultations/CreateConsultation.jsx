import { useEffect, useState } from "react";
import api from "../../../api/axios";
import { useNavigate } from "react-router-dom";
import "../../../styles/form.css";

const CreateConsultation = () => {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    appointment: "",
    motif: "",
    notes: "",
    prix: ""
  });

  useEffect(() => {
    api.get("/appointments/medecin/me")
      .then(res => setAppointments(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleAppointmentChange = (e) => {
    setForm({ ...form, appointment: e.target.value });
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/consultations", form);
      alert("Consultation créée ✔");
      navigate("/medecin/consultations");
    } catch (err) {
      console.error(err);
      alert("Erreur création consultation");
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="form-page">
      <div className="form-card">
        <h2 className="form-title">🩺 Nouvelle consultation</h2>

        <form onSubmit={handleSubmit} className="form-grid">

          <div className="form-group full">
            <label>Rendez-vous</label>
            <select
              name="appointment"
              value={form.appointment}
              onChange={handleAppointmentChange}
              required
            >
              <option value="">Choisir un rendez-vous</option>
              {appointments.map(rdv => (
                <option key={rdv._id} value={rdv._id}>
                  {rdv.patient.nom} {rdv.patient.prenom} –{" "}
                  {new Date(rdv.dateHeure).toLocaleString()}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Motif</label>
            <input name="motif" value={form.motif} onChange={handleChange} />
          </div>

          <div className="form-group full">
            <label>Notes</label>
            <textarea name="notes" value={form.notes} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Prix (DT)</label>
            <input
              type="number"
              name="prix"
              value={form.prix}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-actions">
            <button className="btn-primary">💾 Créer consultation</button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CreateConsultation;
