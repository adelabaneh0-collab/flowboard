import { useState } from "react";
import { useNavigate } from "react-router";
import { API_URL } from "../api";
import "./Auth.css";

function Auth() {
  const navigate = useNavigate();

  const savedTheme = localStorage.getItem("theme") || "light";

  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (mode === "signup") {
        const signupRes = await fetch(`${API_URL}/signup.php`, {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const signupData = await signupRes.json();
        if (!signupRes.ok) {
          setMessage(signupData.error || "Could not create the account.");
          setLoading(false);
          return;
        }
      }

      const loginRes = await fetch(`${API_URL}/login.php`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const loginData = await loginRes.json();
      if (!loginRes.ok) {
        setMessage(loginData.error || "Could not log in.");
        setLoading(false);
        return;
      }

      localStorage.setItem("flowboard-user", JSON.stringify(loginData.user));
      navigate("/");
    } catch (error) {
      console.error(error);
      setMessage("Could not reach the server. Is XAMPP running?");
    }

    setLoading(false);
  }

  return (
    <div className={`${savedTheme}-theme`}>
      <div className="auth-page">
        <div className="auth-card">
          <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
          <p className="auth-subtitle">
            {mode === "login" ? "Sign in to continue to FlowBoard." : "Sign up to start using FlowBoard."}
          </p>

          <form onSubmit={handleSubmit}>
            <div className="auth-group">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
            </div>

            <div className="auth-group">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 6 characters" required />
            </div>

            <button className="auth-submit" type="submit" disabled={loading}>
              {loading ? "Please wait..." : mode === "login" ? "Sign in" : "Sign up"}
            </button>
          </form>

          {message && <div className="auth-error">{message}</div>}

          <p className="auth-switch">
            {mode === "login" ? "No account yet? " : "Already have an account? "}
            <button type="button" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setMessage(""); }}>
              {mode === "login" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Auth;