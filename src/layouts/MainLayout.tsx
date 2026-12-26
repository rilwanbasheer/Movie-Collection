import { NavLink, Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2 className="app-logo">MOVIE<span>BOX</span></h2>

        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-nav">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/movies">My Collection</NavLink>
          <NavLink to="/movies/new">Add Movie</NavLink>
          <NavLink to="/watchlist">Watchlist</NavLink>
          <NavLink to="/watched">Watched Movies</NavLink>
        </nav>

        <div className="sidebar-bottom">
          <p>Your personal movie space.</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h1>Movie Collection</h1>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
