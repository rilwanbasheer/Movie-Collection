import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function MainLayout() {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2 className="app-logo">
          MOVIE<span>BOX</span>
        </h2>

        <p className="sidebar-label">MENU</p>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/movies">My Collection</NavLink>
          <NavLink to="/movies/new">Add Movie</NavLink>
          <NavLink to="/watchlist">Watchlist</NavLink>
          <NavLink to="/watched">Watched Movies</NavLink>
        </nav>

        <div className="sidebar-bottom">
          <p>Your personal movie space.</p>

          <button
            onClick={handleLogout}
            className="logout-button"
          >
            Logout
          </button>
        </div>
      </aside>

      <div className="main-content">
        <header className="topbar">
          <h1>Movie Collection</h1>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
