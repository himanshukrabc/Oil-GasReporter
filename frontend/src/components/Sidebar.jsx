export default function Sidebar({ items, activeId, onSelect, user }) {
  return (
    <aside className="sidebar">
      <div className="brand">Oilsi</div>

      <nav className="nav">
        {items.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeId === item.id ? 'active' : ''}`}
            onClick={() => onSelect(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
      <button className="user">
        <span className="avatar">{user.name.split(' ').map((n) => n[0]).join('')}</span>
        <span className="user-text">
          <span className="user-name">{user.name}</span>
          <span className="user-role">{user.role}</span>
        </span>
      </button>
      </div>
    </aside>
  );
}
