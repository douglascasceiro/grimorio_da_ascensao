import { useEffect, useState } from "react";
import { listGrimoires, toggleGrimoireStatus } from "../services/grimoireService";
import GrimoireForm from "../features/grimoires/GrimoireForm.jsx";
import GrimoireList from "../features/grimoires/GrimoireList.jsx";

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const data = await listGrimoires();
      setItems(data);
    } catch (err) {
      setError(err.message || "Falha ao carregar dados.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleToggle(item) {
    setError("");
    try {
      const nextStatus = await toggleGrimoireStatus(item.id, item.status);
      setItems((prev) =>
        prev.map((entry) =>
          entry.id === item.id ? { ...entry, status: nextStatus } : entry
        )
      );
    } catch (err) {
      setError(err.message || "Falha ao atualizar.");
    }
  }

  function handleCreated(created) {
    setItems((prev) => [created, ...prev]);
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
        </div>
        <GrimoireForm onCreated={handleCreated} />
      </header>

      <section className="content">
        <div className="section-head">
          <h2>Registros</h2>
          <button onClick={load} type="button" className="ghost">
            Atualizar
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
