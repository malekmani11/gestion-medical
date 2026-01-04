import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import "../../../styles/form.css";
import "../../../styles/Dashboard.css";


const ConsultationEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    diagnostic: "",
    notes: "",
    prix: ""
  });

  useEffect(() => {
    api.get(`/consultations/${id}`)
      .then(res => {
        setForm({
          diagnostic: res.data.diagnostic || "",
          notes: res.data.notes || "",
          prix: res.data.prix || ""
        });
      });
  }, [id]);

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await api.put(`/consultations/${id}`, form);
    navigate("/medecin/consultations");
  };

  return (
   <div className="dashboard-body">
  <h2 className="form-title">✏️ Modifier consultation</h2>

  <form onSubmit={handleSubmit} className="form">
    <div className="form-group">
      <label>🧠 Diagnostic</label>
      <textarea
        name="diagnostic"
        value={form.diagnostic}
        onChange={handleChange}
        placeholder="Diagnostic"
      />
    </div>

    <div className="form-group">
      <label>📝 Notes</label>
      <textarea
        name="notes"
        value={form.notes}
        onChange={handleChange}
        placeholder="Notes"
      />
    </div>

    <div className="form-group">
      <label>💰 Prix (DT)</label>
      <input
        type="number"
        name="prix"
        value={form.prix}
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

  );
};

export default ConsultationEdit;
