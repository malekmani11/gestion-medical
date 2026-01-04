import { useEffect, useState } from "react";
import axios from "../../api/axios";
import "../../styles/Dashboard.css";


const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("/users"); // interceptor gère le token
        setUsers(res.data);
      } catch (err) {
        console.error("Erreur chargement users", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cet utilisateur ?")) return;

    try {
      await axios.delete(`/users/${id}`);
      setUsers(users.filter((u) => u._id !== id));
    } catch (err) {
      console.error("Erreur suppression", err);
    }
  };

  if (loading) return <p>Chargement...</p>;

  return (
    <div className="dashboard-content">
      <h2 className="dashboard-title">Gestion des utilisateurs</h2>

      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Email</th>
            <th>Rôle</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.nom || "-"}</td>
              <td>{u.email}</td>
              <td>
            <span className={`role-badge role-${u.role.toLowerCase()}`}>
  {u.role}
</span>

              </td>
              <td>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(u._id)}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUsers;
