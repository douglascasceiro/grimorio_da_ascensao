export default function GrimoireFilters({ value, onChange }) {
  return (
    <div className="filters">
      <label htmlFor="status-filter">Status</label>
      <select
        id="status-filter"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="todos">Todos</option>
        <option value="ativo">Ativo</option>
        <option value="arquivado">Arquivado</option>
      </select>
    </div>
  );
}
