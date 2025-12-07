import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api.js";

function LoginPage() {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("adminpass");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await login(username, password);
      const token = res.data.token;
      localStorage.setItem("jwt_token", token);
      navigate("/customers");
    } catch {
      setError("Invalid credentials or server error");
    }
  };

  return (
    <div className="page">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Username
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>

        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        {error && <div className="error">{error}</div>}

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginPage;
