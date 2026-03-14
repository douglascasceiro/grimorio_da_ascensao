import { useState } from "react";
import { loginWithEmail } from "../../services/authService";

const imgButton =
  "https://www.figma.com/api/mcp/asset/c18fc0b6-efc9-412b-91a8-d1ef1ed26495";
const imgContainer =
  "https://www.figma.com/api/mcp/asset/66c094fa-aba0-463d-a8e2-ba89d4785e78";
const imgContainer1 =
  "https://www.figma.com/api/mcp/asset/f303f59d-3e82-49df-a5b8-6d150d9d2039";
const imgContainer2 =
  "https://www.figma.com/api/mcp/asset/230f5d7b-734e-455f-b396-dbae3b39075e";
const imgContainer3 =
  "https://www.figma.com/api/mcp/asset/72a5f7e6-0c1f-4e84-a19c-7a5301271bb6";

export default function LoginEmail({ onBack, onSignup }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginWithEmail(email, password);
    } catch (err) {
      setError(err.message || "Falha ao entrar.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-email">
      <div className="login-email__frame">
        <div className="login-email__overlay login-email__overlay--main" />
        <div className="login-email__overlay login-email__overlay--bottom" />
        <div className="login-email__top">
          <button type="button" className="login-email__back" onClick={onBack}>
            <img alt="Voltar" src={imgButton} />
          </button>
        </div>

        <div className="login-email__header">
          <div className="login-email__icon">
            <img alt="" src={imgContainer} />
          </div>
          <h1>Acesso ao Grimorio</h1>
          <p>
            Insira suas credenciais para invocar sua identidade
          </p>
        </div>

        <form className="login-email__form" onSubmit={handleSubmit}>
          <label className="login-email__label" htmlFor="email">
            E-mail Arcano
          </label>
          <div className="login-email__field">
            <input
              id="email"
              type="email"
              placeholder="Digite seu e-mail"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <span className="login-email__field-icon">
              <img alt="" src={imgContainer1} />
            </span>
          </div>

          <label className="login-email__label" htmlFor="password">
            Senha de Protecao
          </label>
          <div className="login-email__field">
            <input
              id="password"
              type="password"
              placeholder="Sua chave secreta"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <span className="login-email__field-icon">
              <img alt="" src={imgContainer2} />
            </span>
          </div>

          <button type="button" className="login-email__forgot">
            Esqueci meu encantamento?
          </button>

          <button
            type="submit"
            className="login-email__submit"
            disabled={loading}
          >
            Invocar Identidade
            <img alt="" src={imgContainer3} />
          </button>

          {error && <div className="login-email__error">{error}</div>}
        </form>

        <div className="login-email__footer">
          <span>Novo no circulo?</span>
          <button type="button" onClick={onSignup}>
            Iniciar Iniciacao Gratuita
          </button>
        </div>

        <div className="login-email__gradient" />
      </div>
    </div>
  );
}
