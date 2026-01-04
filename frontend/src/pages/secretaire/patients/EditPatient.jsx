import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../api/axios";
import "../../../styles/form.css";

const EditPatient = () => {
  const { id } = useParams();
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

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/patients/${id}`)
      .then(res => {
        const p = res.data;
        setForm({
          nom: p.nom || "",
          prenom: p.prenom || "",
          telephone: p.telephone || "",
          email: p.email || "",
          sexe: p.sexe || "H",
          dateNaissance: p.dateNaissance?.slice(0, 10) || "",
          adresse: p.adresse || "",
          antecedents: p.antecedents || "",
        });
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await api.put(`/patients/${id}`, form);
      alert("Patient modifié ✔");
      navigate("/secretaire/patients");
    } catch (err) {
      console.error(err);
      alert("Erreur modification");
    }
  };

  if (loading) return <p>Chargement...</p>;

 return (
  <div className="form-page">
    <div className="form-card">
      <h2 className="form-title">✏️ Modifier patient</h2>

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

        <div className="form-group full">
          <label>Adresse</label>
          <input name="adresse" value={form.adresse} onChange={handleChange} />
        </div>

        <div className="form-group full">
          <label>Antécédents</label>
          <textarea
            name="antecedents"
            value={form.antecedents}
            onChange={handleChange}
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate("/secretaire/patients")}
          >
            Annuler
          </button>

          <button type="submit" className="btn-primary">
            💾 Enregistrer
          </button>
        </div>
      </form>
    </div>
  </div>
);

};

export default EditPatient;
