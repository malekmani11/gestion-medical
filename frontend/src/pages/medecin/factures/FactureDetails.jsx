import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../api/axios";

const FactureDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [facture, setFacture] = useState(null);
  const [form, setForm] = useState({
    montant: "",
    modePaiement: ""
  });

  useEffect(() => {
    api.get(`/factures/${id}`)
      .then(res => {
        setFacture(res.data);
        setForm({
          montant: res.data.montant,
          modePaiement: res.data.modePaiement
        });
      })
      .catch(console.error);
  }, [id]);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await api.put(`/factures/${id}`, form);
    navigate("/medecin/factures");
  };

  if (!facture) return <p>Chargement...</p>;

  return (
    <div className="dashboard-body">
      <h2>Détails facture</h2>

      <p>
        <b>Patient :</b>{" "}
        {facture.consultation?.patient?.nom}{" "}
        {facture.consultation?.patient?.prenom}
      </p>

      <p>
        <b>Statut :</b> {facture.statut}
      </p>

      <form onSubmit={handleSubmit} className="form">
        <label>Montant</label>
        <input
          type="number"
          name="montant"
          value={form.montant}
          onChange={handleChange}
        />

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

        <button type="submit">Mettre à jour</button>
      </form>
    </div>
  );
};

export default FactureDetails;
