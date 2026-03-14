export default function GrimoireList({ items, onToggle }) {
  if (items.length === 0) {
    return <div className="empty">Nenhum registro encontrado.</div>;
  }

  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item.id} className="item">
          <div>
            <h3>{item.title}</h3>
            <p>
              Status: <strong>{item.status}</strong>
            </p>
          </div>
          <button
            type="button"
            className="ghost"
            onClick={() => onToggle(item)}
          >
            Alternar
          </button>
        </li>
      ))}
    </ul>
  );
}
