// src/App.tsx
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Inicio from "./components/Inicio";
import Nosotros from "./components/Nosotros";
import Contacto from "./components/contacto";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        {/* Encabezado */}
        <header className="bg-primary text-white py-3">
          <div className="container d-flex justify-content-between align-items-center">
            <h1 className="h3 m-0">Mi Sitio Web</h1>
            <nav>
              <ul className="nav">
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/">Inicio</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/nosotros">Nosotros</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-white" to="/contacto">Contacto</Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        {/* Contenido principal */}
        <main className="flex-fill">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
        </main>

        {/* Pie de página */}
        <footer className="bg-dark text-white text-center py-3 mt-auto">
          <p className="mb-0">© 2025 Mi Sitio Web. Todos los derechos reservados.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
