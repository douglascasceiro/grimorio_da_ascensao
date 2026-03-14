import { useEffect, useState } from "react";
import { subscribeToGrimoires, toggleGrimoireStatus } from "../services/grimoireService";
import { observeAuth } from "../services/authService";
import { subscribeToGrimoireSummary } from "../services/analyticsService";
import GrimoireForm from "../features/grimoires/GrimoireForm.jsx";
import GrimoireList from "../features/grimoires/GrimoireList.jsx";
import GrimoireFilters from "../features/grimoires/GrimoireFilters.jsx";
import LoginArcana from "../features/auth/LoginArcana.jsx";
import SignupEmail from "../features/auth/SignupEmail.jsx";
import LoginEmail from "../features/auth/LoginEmail.jsx";
import UserBar from "../features/auth/UserBar.jsx";

export default function Home() {
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState({ total: 0, active: 0, archived: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("todos");
  const [user, setUser] = useState(null);
  const [authScreen, setAuthScreen] = useState("login");

  useEffect(() => {
    let unsubscribeData = null;
    let unsubscribeSummary = null;

    const unsubscribeAuth = observeAuth((nextUser) => {
      setUser(nextUser);
      setError("");

      if (unsubscribeData) {
        unsubscribeData();
        unsubscribeData = null;
      }
      if (unsubscribeSummary) {
        unsubscribeSummary();
        unsubscribeSummary = null;
      }

      if (nextUser) {
        setLoading(true);
        unsubscribeData = subscribeToGrimoires({
          status: statusFilter,
          onData: (data) => {
            setItems(data);
            setLoading(false);
          },
          onError: (err) => {
            setError(err.message || "Falha ao carregar dados.");
            setLoading(false);
          }
        });

        unsubscribeSummary = subscribeToGrimoireSummary({
          onData: setSummary,
          onError: (err) => setError(err.message || "Falha ao carregar resumo.")
        });
      } else {
        setItems([]);
        setSummary({ total: 0, active: 0, archived: 0 });
        setLoading(false);
      }
    });

    return () => {
      if (unsubscribeData) unsubscribeData();
      if (unsubscribeSummary) unsubscribeSummary();
      unsubscribeAuth();
    };
  }, [statusFilter]);

  async function handleToggle(item) {
    setError("");
    try {
      await toggleGrimoireStatus(item.id, item.status);
    } catch (err) {
      setError(err.message || "Falha ao atualizar.");
    }
  }

  function handleCreated(created) {
    setItems((prev) => [created, ...prev]);
  }

  function handleFilterChange(value) {
    setStatusFilter(value);
  }

  if (!user) {
    if (authScreen === "signup-email") {
      return (
        <SignupEmail
          onBack={() => setAuthScreen("login")}
        />
      );
    }

    if (authScreen === "login-email") {
      return (
        <LoginEmail
          onBack={() => setAuthScreen("login")}
          onSignup={() => setAuthScreen("signup-email")}
        />
      );
    }

    return (
      <LoginArcana
        onEmailSignup={() => setAuthScreen("signup-email")}
        onEmailLogin={() => setAuthScreen("login-email")}
      />
    );
  }

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Firebase direto, sem backend</p>
          <h1>Grimorio de Acesso Direto</h1>
          <p className="lead">
            Sistema React com services que aplicam regras de negocio antes de
            falar com o Firebase.
          </p>
          <div className="summary">
            <div>
              <span>Total</span>
              <strong>{summary.total}</strong>
            </div>
            <div>
              <span>Ativos</span>
              <strong>{summary.active}</strong>
            </div>
            <div>
              <span>Arquivados</span>
              <strong>{summary.archived}</strong>
            </div>
          </div>
        </div>
        <div className="stack">
          <UserBar user={user} />
          <GrimoireForm onCreated={handleCreated} />
        </div>
      </header>

      <section className="content">
        <div className="section-head">
          <div>
            <h2>Registros</h2>
            <GrimoireFilters value={statusFilter} onChange={handleFilterChange} />
          </div>
          <button type="button" className="ghost" disabled>
            Tempo real ativo
          </button>
        </div>
        {error && <div className="error">{error}</div>}
        {loading ? (
          <div className="loading">Carregando...</div>
        ) : (
          <GrimoireList items={items} onToggle={handleToggle} />
        )}
      </section>
    </div>
  );
}
