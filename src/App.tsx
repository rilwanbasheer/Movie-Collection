import "./App.css";
import {BrowserRouter,Routes,Route,Navigate,} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import MoviesPage from "./pages/MoviesPage";
import DashboardPage from "./pages/DashboardPage";
import WatchlistPage from "./pages/WatchlistPage";
import WatchedPage from "./pages/WatchedPage";
import AddMoviePage from "./pages/AddMoviePage";
import EditMoviePage from "./pages/EditMoviePage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/movies" element={<MoviesPage />} />
          <Route path="/movies/new" element={<AddMoviePage />} />
          <Route path="/movies/:id/edit" element={<EditMoviePage />} />
          <Route path="/watchlist" element={<WatchlistPage />} />
          <Route path="/watched" element={<WatchedPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;