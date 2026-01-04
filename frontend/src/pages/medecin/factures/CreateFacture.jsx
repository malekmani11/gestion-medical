import { useEffect, useState } from "react";
import api from "../../../api/axios";
import { useNavigate } from "react-router-dom";
import "../../../styles/form.css";

const CreateFacture = () => {
  const navigate = useNavigate();
  const [consultations, setConsultations] = useState([]);

  const [form, setForm] = useState({
    consultation: "",
    montant: "",
    modePaiement: "especes"
  });

  useEffect(() => {
    api.get("/consultations/mes-consultations")
      .then(res => setConsultations(res.data))
      .catch(console.error);
  }, []);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await api.post("/factures", form);
      alert("Facture créée ✔");
      navigate("/medecin/factures");
    } catch (err) {
      console.error(err);
      alert("Erreur création facture");
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2 className="form-title">🧾 Nouvelle facture</h2>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group full">
            <label>Consultation</label>
            <select
              name="consultation"
              value={form.consultation}
              onChange={handleChange}
              required
            >
              <option value="">Choisir une consultation</option>
              {consultations.map(c => (
                <option key={c._id} value={c._id}>
                  {c.patient?.nom} {c.patient?.prenom}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Montant (DT)</label>
            <input
              type="number"
              name="montant"
              value={form.montant}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Mode de paiement</label>
            <select
              name="modePaiement"
              value={form.modePaiement}
              onChange={handleChange}
            >
              <option value="especes">Espèces</option>
              <option value="carte">Carte</option>
              <option value="virement">Virement</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              💾 Créer facture
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateFacture;
