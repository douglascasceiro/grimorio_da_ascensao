import { useState } from "react";
import { createGrimoire } from "../../services/grimoireService";

export default function GrimoireForm({ onCreated }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);

    try {
      const created = await createGrimoire({ title });
      onCreated({ ...created, createdAt: new Date() });
      setTitle("");
    } catch (err) {
      setError(err.message || "Falha ao salvar.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="card">
      <h2>Novo grimorio</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Titulo</label>
        <input
          id="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Ex: Atlas do Norte"
        />
        <button type="submit" disabled={saving}>
          {saving ? "Salvando..." : "Salvar"}
        </button>
        {error && <div className="error">{error}</div>}
      </form>
    </div>
  );
}
