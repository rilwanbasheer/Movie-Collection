import "./App.css";
import {BrowserRouter,Routes,Route,Navigate,} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import MoviesPage from "./pages/MoviesPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to="/movies" replace />} />
          <Route path="/movies" element={<MoviesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
