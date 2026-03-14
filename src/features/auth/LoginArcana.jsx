import { useState } from "react";
import { loginWithGoogle, registerWithGoogle } from "../../services/authService";

const imgMainIllustrationPlaceholder =
  "https://www.figma.com/api/mcp/asset/d11e16c6-1d27-454c-a9a8-a7af8a033ab1";
const imgContainer =
  "https://www.figma.com/api/mcp/asset/78a6d18e-21df-4fe8-8fcf-f17119d3d7d2";
const imgContainer1 =
  "https://www.figma.com/api/mcp/asset/3bf48f00-c48f-48ea-8429-72bbfc6d9014";
const imgFloatingCrystalsIcons =
  "https://www.figma.com/api/mcp/asset/9a3ede51-e0e8-4210-9361-dfe03eec6920";
const imgContainer2 =
  "https://www.figma.com/api/mcp/asset/4c219d5a-c912-4325-b869-c75708468440";
const imgContainer3 =
  "https://www.figma.com/api/mcp/asset/2e63b2f2-c352-41e8-b939-a59be64f7bda";
const imgSvg =
  "https://www.figma.com/api/mcp/asset/379312ca-40ad-4a99-9b4f-68d6edf45180";
const imgContainer4 =
  "https://www.figma.com/api/mcp/asset/261841e1-c479-439e-8675-617d953f2daf";

export default function LoginArcana({ onEmailSignup, onEmailLogin }) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);

  async function handleLoginGoogle() {
    setError("");
    setLoading(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setError(err.message || "Falha na autenticacao com Google.");
    } finally {
      setLoading(false);
    }
  }

  async function handleRegisterGoogle() {
    setError("");
    setLoading(true);
    try {
      await registerWithGoogle();
    } catch (err) {
      setError(err.message || "Falha no cadastro com Google.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-arcana">
      <div className="login-arcana__frame">
        <div className="login-arcana__background" />
        <div className="login-arcana__footer">
          <div className="login-arcana__footer-content">
            <img className="login-arcana__footer-icon" alt="" src={imgContainer} />
            <span>Protegido por Criptografia Arcana</span>
          </div>
        </div>

        <div className="login-arcana__particle login-arcana__particle--a" />
        <div className="login-arcana__particle login-arcana__particle--b" />
        <div className="login-arcana__particle login-arcana__particle--c" />
        <div className="login-arcana__particle login-arcana__particle--d" />

        <div className="login-arcana__header">
          <div className="login-arcana__logo">
            <div className="login-arcana__logo-ring" />
            <img className="login-arcana__logo-icon" alt="" src={imgContainer1} />
          </div>
          <h1>
            Grimorio da
            <span>Ascensao</span>
          </h1>
          <p>
            Desperte seu mago interior e domine os pergaminhos do conhecimento.
          </p>
        </div>

        <div className="login-arcana__portal">
          <div className="login-arcana__portal-card">
            <div className="login-arcana__portal-card-image" />
          </div>
          <div className="login-arcana__portal-ring" />
          <div className="login-arcana__portal-ring-inner" />
          <img className="login-arcana__portal-crystal" alt="" src={imgFloatingCrystalsIcons} />
          <img className="login-arcana__portal-crystal-2" alt="" src={imgContainer2} />
        </div>

        <div className="login-arcana__actions">
          <div className="login-arcana__group">
            <button
              type="button"
              className="login-arcana__primary"
              onClick={() => setLoginOpen((prev) => !prev)}
              aria-expanded={loginOpen}
              aria-controls="login-collapse"
            >
              <img alt="" src={imgContainer3} />
              Invocar Identidade
            </button>
            <div
              id="login-collapse"
              className={`login-arcana__subgroup ${
                loginOpen ? "is-open" : "is-closed"
              }`}
            >
              <button
                type="button"
                className="login-arcana__social"
                onClick={handleLoginGoogle}
                disabled={loading}
              >
                <img alt="Google" src={imgSvg} />
                Entrar com Google
              </button>
              <button
                type="button"
                className="login-arcana__ghost"
                onClick={onEmailLogin}
              >
                <img alt="" src={imgContainer4} />
                Entrar com E-mail
              </button>
            </div>
          </div>

          <div className="login-arcana__group">
            <button
              type="button"
              className="login-arcana__secondary"
              onClick={() => setSignupOpen((prev) => !prev)}
              aria-expanded={signupOpen}
              aria-controls="signup-collapse"
            >
              Comecar Iniciacao
            </button>
            <div
              id="signup-collapse"
              className={`login-arcana__subgroup ${
                signupOpen ? "is-open" : "is-closed"
              }`}
            >
              <button
                type="button"
                className="login-arcana__social"
                onClick={handleRegisterGoogle}
                disabled={loading}
              >
                <img alt="Google" src={imgSvg} />
                Cadastrar com Google
              </button>
              <button
                type="button"
                className="login-arcana__ghost"
                onClick={onEmailSignup}
              >
                <img alt="" src={imgContainer4} />
                Cadastrar com E-mail
              </button>
            </div>
          </div>

          <button type="button" className="login-arcana__link">
            Esqueceu seu encantamento?
          </button>
          {error && <div className="login-arcana__error">{error}</div>}
        </div>
      </div>
    </div>
  );
}
