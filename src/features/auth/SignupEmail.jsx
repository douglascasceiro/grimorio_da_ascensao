import { useMemo, useState } from "react";
import { registerWithEmail } from "../../services/authService";

const imgContainer =
  "https://www.figma.com/api/mcp/asset/407800f6-ca3d-499e-9d57-d66fbecfdd34";
const imgContainer1 =
  "https://www.figma.com/api/mcp/asset/0e50d3fc-ef8d-4db0-b7d0-98a2d60a38ad";
const imgContainer2 =
  "https://www.figma.com/api/mcp/asset/15a7e5c5-647b-488c-a30e-5505a7f2ebf2";
const imgContainer3 =
  "https://www.figma.com/api/mcp/asset/81489a01-2008-434d-aefa-67045c60fd29";
const imgContainer4 =
  "https://www.figma.com/api/mcp/asset/95373d3c-5aa7-414e-a31f-6ad0e36edfef";
const imgContainer5 =
  "https://www.figma.com/api/mcp/asset/0062b853-de01-4e0e-adba-c22da836fdec";
const imgContainer6 =
  "https://www.figma.com/api/mcp/asset/faf13193-3ee5-4b62-a0fe-cdfbfa3ea047";

function getPasswordStrength(password) {
  const checks = [
    password.length >= 8,
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /\d/.test(password)
  ];
  const score = checks.filter(Boolean).length;

  if (score <= 1) return { label: "Fraca", score };
  if (score === 2) return { label: "Media", score };
  if (score === 3) return { label: "Boa", score };
  return { label: "Forte", score };
}

export default function SignupEmail({ onBack }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const strength = useMemo(() => getPasswordStrength(password), [password]);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (password !== confirm) {
      setError("As senhas nao conferem.");
      return;
    }

    if (strength.score < 3) {
      setError("Senha fraca. Use 8+ caracteres, maiuscula e numero.");
      return;
    }

    setLoading(true);
    try {
      await registerWithEmail(name, email, password);
    } catch (err) {
      setError(err.message || "Falha ao criar conta.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="signup-email">
      <div className="signup-email__frame">
        <div className="signup-email__overlay" />
        <div className="signup-email__overlay signup-email__overlay--right" />
        <div className="signup-email__overlay signup-email__overlay--left" />
        <div className="signup-email__top">
          <button type="button" className="signup-email__back" onClick={onBack}>
            <img alt="Voltar" src={imgContainer} />
          </button>
          <div className="signup-email__title">Iniciacao por E-mail</div>
        </div>

        <div className="signup-email__header">
          <div className="signup-email__icon">
            <img alt="" src={imgContainer1} />
          </div>
          <h1>Novo Vinculo Arcano</h1>
          <p>Registre-se para acessar seu grimorio pessoal</p>
        </div>

        <form className="signup-email__form" onSubmit={handleSubmit}>
          <label className="signup-email__label" htmlFor="name">
            Nome do Mago
          </label>
          <div className="signup-email__field">
            <input
              id="name"
              type="text"
              placeholder="Ex: Alistair, o Sabio"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <span className="signup-email__field-icon">
              <img alt="" src={imgContainer2} />
            </span>
          </div>

          <label className="signup-email__label" htmlFor="email">
            E-mail Arcano
          </label>
          <div className="signup-email__field">
            <input
              id="email"
              type="email"
              placeholder="seu@grimorio.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <span className="signup-email__field-icon">
              <img alt="" src={imgContainer3} />
            </span>
          </div>

          <label className="signup-email__label" htmlFor="password">
            Senha
          </label>
          <div className="signup-email__field">
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <span className="signup-email__field-icon">
              <img alt="" src={imgContainer4} />
            </span>
          </div>

          <div className="signup-email__strength">
            Forca da senha: <strong>{strength.label}</strong>
          </div>

          <label className="signup-email__label" htmlFor="confirm">
            Confirmar Senha
          </label>
          <div className="signup-email__field">
            <input
              id="confirm"
              type="password"
              placeholder="••••••••"
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
            />
            <span className="signup-email__field-icon">
              <img alt="" src={imgContainer5} />
            </span>
          </div>

          <button
            type="submit"
            className="signup-email__submit"
            disabled={loading}
          >
            <img alt="" src={imgContainer6} />
            Concluir Iniciacao
          </button>

          {error && <div className="signup-email__error">{error}</div>}
        </form>

        <div className="signup-email__terms">
          Ao iniciar, voce concorda com os
          <span> Termos de Uso Arcanos</span> e as Leis da Magia Fundamental.
        </div>

        <div className="signup-email__gradient" />
      </div>
    </div>
  );
}
