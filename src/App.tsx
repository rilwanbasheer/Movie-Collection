import "./App.css";
import {BrowserRouter,Routes,Route,Navigate,} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import MoviesPage from "./pages/MoviesPage";
import DashboardPage from "./pages/DashboardPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/movies" element={<MoviesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
