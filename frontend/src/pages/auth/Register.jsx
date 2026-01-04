import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import "../../styles/login.css";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nom: "",
    email: "",
    password: "",
    role: "patient",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("/auth/register", form);
      alert("Account created successfully ✔");
      navigate("/login");
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        {/* LEFT */}
        <div className="login-left">
          <h1>WELCOME!</h1>
          <p>Create your account to get started</p>
          <img
            src="https://cdn-icons-png.flaticon.com/512/387/387561.png"
            alt="doctor"
          />
        </div>

        {/* RIGHT */}
        <div className="login-right">
          <h2>Create Account</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="nom"
              placeholder="Full name"
              value={form.nom}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              style={{
                marginBottom: "20px",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            >
              <option value="patient">Patient</option>
              <option value="medecin">Médecin</option>
              <option value="secretaire">Secrétaire</option>
            </select>
            
            <button type="submit">Register</button>

            <p className="signup-text">
              Already have an account?{" "}
              <span
                className="signup-link"
                onClick={() => navigate("/login")}
              >
                Login
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
