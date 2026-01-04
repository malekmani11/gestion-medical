import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import { loginSuccess } from "../../store/authSlice";
import "../../styles/login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("/auth/login", { email, password });

      // 🔐 Stocker user + token
      dispatch(
        loginSuccess({
          user: res.data.user,
          token: res.data.token,
        })
      );

      // ✅ REDIRECTION UNIQUE PAR RÔLE
      navigate(`/${res.data.user.role}`);

    } catch {
      alert("Email ou mot de passe incorrect");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        {/* LEFT */}
        <div className="login-left">
          <h1>WELCOME!</h1>
          <p>Login to your account to continue</p>
          <img
            src="https://cdn-icons-png.flaticon.com/512/387/387561.png"
            alt="doctor"
          />
        </div>

        {/* RIGHT */}
        <div className="login-right">
          <h2>Login</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>

          <div className="signup-text">
            Don’t have an account?{" "}
            <span
              className="signup-link"
              onClick={() => navigate("/register")}
            >
              Register
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
