export function Layout({ children, page, setPage }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <div className="brand">Fornecedor 360</div>
          <p className="brand-subtitle">Gestão inteligente de fornecedores</p>
        </div>

        <nav className="nav">
          <button
            className={page === "dashboard" ? "nav-item active" : "nav-item"}
            onClick={() => setPage("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={page === "suppliers" ? "nav-item active" : "nav-item"}
            onClick={() => setPage("suppliers")}
          >
            Fornecedores
          </button>
        </nav>

        <div className="sidebar-footer">
          MVP Hackathon ADS
        </div>
      </aside>

      <main className="main-content">{children}</main>
    </div>
  );
}
