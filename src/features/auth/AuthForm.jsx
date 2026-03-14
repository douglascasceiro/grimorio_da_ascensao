import { useState } from "react";
import { loginWithEmail, registerWithEmail } from "../../services/authService";

export default function AuthForm({ onAuthenticated }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "login") {
        await loginWithEmail(email, password);
      } else {
        await registerWithEmail(email, password);
      }
      onAuthenticated();
    } catch (err) {
      setError(err.message || "Falha na autenticacao.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h2>{mode === "login" ? "Entrar" : "Criar conta"}</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="voce@dominio.com"
        />
        <label htmlFor="password">Senha</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Minimo 6 caracteres"
        />
        <button type="submit" disabled={loading}>
          {loading
            ? "Processando..."
            : mode === "login"
            ? "Entrar"
            : "Registrar"}
        </button>
        <button
          type="button"
          className="ghost"
          onClick={() => setMode(mode === "login" ? "register" : "login")}
        >
          {mode === "login"
            ? "Preciso criar conta"
            : "Ja tenho conta"}
        </button>
        {error && <div className="error">{error}</div>}
      </form>
    </div>
  );
}
