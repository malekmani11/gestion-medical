import { useState } from "react";
import api from "../../../api/axios";
import { useNavigate } from "react-router-dom";
import "../../../styles/form.css";

const CreatePatient = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
    sexe: "H",
    dateNaissance: "",
    adresse: "",
    antecedents: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/patients", form);
      alert("Patient ajouté ✔");
      navigate("/secretaire/patients");
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'ajout");
    }
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2 className="form-title">➕ Nouveau patient</h2>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label>Nom</label>
            <input name="nom" value={form.nom} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Prénom</label>
            <input name="prenom" value={form.prenom} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Téléphone</label>
            <input name="telephone" value={form.telephone} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input name="email" value={form.email} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Sexe</label>
            <select name="sexe" value={form.sexe} onChange={handleChange}>
              <option value="H">Homme</option>
              <option value="F">Femme</option>
            </select>
          </div>

          <div className="form-group">
            <label>Date de naissance</label>
            <input
              type="date"
              name="dateNaissance"
              value={form.dateNaissance}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Adresse</label>
            <input name="adresse" value={form.adresse} onChange={handleChange} />
          </div>

          <div className="form-group form-group-full">
            <label>Antécédents</label>
            <textarea
              name="antecedents"
              value={form.antecedents}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              💾 Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePatient;
