import { useEffect, useState } from "react";
import api from "../../api/axios";
import "../../styles/Dashboard.css";

const Specialites = () => {
  const [specialites, setSpecialites] = useState([]);
  const [medecins, setMedecins] = useState([]);
  const [nom, setNom] = useState("");

  // édition
  const [editingId, setEditingId] = useState(null);
  const [editNom, setEditNom] = useState("");

  // ===== LOAD =====
  useEffect(() => {
    api.get("/specialites").then(res => setSpecialites(res.data || []));
    api.get("/users/medecins").then(res => setMedecins(res.data || []));
  }, []);

  // ===== ADD =====
  const addSpecialite = async () => {
    if (!nom.trim()) return;
    const res = await api.post("/specialites", { nom });
    setSpecialites([...specialites, res.data]);
    setNom("");
  };

  // ===== UPDATE =====
  const updateSpecialite = async (id) => {
    if (!editNom.trim()) return;

    await api.put(`/specialites/${id}`, { nom: editNom });

    setSpecialites(specialites.map(s =>
      s._id === id ? { ...s, nom: editNom } : s
    ));

    setEditingId(null);
    setEditNom("");
  };

  // ===== DELETE =====
  const deleteSpecialite = async (id) => {
    const used = medecins.some(m => m.specialite === id);
    if (used) {
      alert("Impossible : des médecins sont affectés");
      return;
    }

    if (!window.confirm("Supprimer cette spécialité ?")) return;

    await api.delete(`/specialites/${id}`);
    setSpecialites(specialites.filter(s => s._id !== id));
  };

  // ===== ASSIGN MEDECIN =====
  const assignMedecin = async (specialiteId, medecinId) => {
    await api.put(`/users/${medecinId}`, { specialite: specialiteId });

    setMedecins(medecins.map(m =>
      m._id === medecinId ? { ...m, specialite: specialiteId } : m
    ));
  };

  // ===== REMOVE MEDECIN =====
  const removeMedecin = async (medecinId) => {
    await api.put(`/users/${medecinId}`, { specialite: null });

    setMedecins(medecins.map(m =>
      m._id === medecinId ? { ...m, specialite: null } : m
    ));
  };

  return (
    <div className="specialites-page">
      <h1>Gestion des spécialités</h1>

      {/* ===== ADD ===== */}
      <div className="add-box">
        <input
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          placeholder="Nouvelle spécialité"
        />
        <button onClick={addSpecialite}>Ajouter</button>
      </div>

      {/* ===== TABLE ===== */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Spécialité</th>
              <th>Médecins affectés</th>
              <th>Affecter médecin</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {specialites.map(s => {
              const medecinsAssocies = medecins.filter(
                m => m.specialite === s._id
              );

              return (
                <tr key={s._id}>
                  {/* ===== NOM / EDIT ===== */}
                  <td className="spec-name">
                    {editingId === s._id ? (
                      <input
                        className="edit-input"
                        value={editNom}
                        onChange={(e) => setEditNom(e.target.value)}
                        autoFocus
                      />
                    ) : (
                      s.nom
                    )}
                  </td>

                  {/* ===== MEDECINS ===== */}
                  <td>
                    {medecinsAssocies.length === 0 ? (
                      <span className="empty">—</span>
                    ) : (
                      medecinsAssocies.map(m => (
                        <div key={m._id} className="med-row">
                          <span>{m.nom}</span>
                          <button
                            className="icon-btn danger"
                            title="Retirer le médecin"
                            onClick={() => removeMedecin(m._id)}
                          >
                            🗑
                          </button>
                        </div>
                      ))
                    )}
                  </td>

                  {/* ===== AFFECTER ===== */}
                  <td>
                    <select
                      defaultValue=""
                      onChange={(e) =>
                        assignMedecin(s._id, e.target.value)
                      }
                    >
                      <option value="" disabled>
                        {medecins.filter(m => !m.specialite).length === 0
                          ? "Aucun médecin disponible"
                          : "Ajouter médecin"}
                      </option>

                      {medecins
                        .filter(m => !m.specialite)
                        .map(m => (
                          <option key={m._id} value={m._id}>
                            {m.nom}
                          </option>
                        ))}
                    </select>
                  </td>

                  {/* ===== ACTIONS ===== */}
                  <td className="actions">
                    {editingId === s._id ? (
                      <>
                        <button
                          className="icon-btn save"
                          title="Enregistrer"
                          onClick={() => updateSpecialite(s._id)}
                        >
                          💾
                        </button>
                        <button
                          className="icon-btn cancel"
                          title="Annuler"
                          onClick={() => setEditingId(null)}
                        >
                          ✖
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          className="icon-btn edit"
                          title="Modifier"
                          onClick={() => {
                            setEditingId(s._id);
                            setEditNom(s.nom);
                          }}
                        >
                          ✏️
                        </button>

                        <button
                          className="icon-btn danger"
                          title="Supprimer la spécialité"
                          onClick={() => deleteSpecialite(s._id)}
                        >
                          🗑
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Specialites;
