import { logout } from "../../services/authService";

export default function UserBar({ user }) {
  return (
    <div className="user-bar">
      <div>
        <p className="user-label">Logado como</p>
        <strong>{user.email}</strong>
      </div>
      <button type="button" className="ghost" onClick={logout}>
        Sair
      </button>
    </div>
  );
}
