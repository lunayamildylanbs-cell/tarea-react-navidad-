import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./estilos/layout.css";

import Titulo from "./componentes/Titulo.jsx";
import Navegador from "./componentes/Navegador.jsx";
import RedesSociales from "./componentes/RedesSociales.jsx";
import Footer from "./componentes/Footer.jsx";

import Inicio from "./Inicio.jsx";
import CarruselPagina from "./CarruselPagina.jsx";
import Galeria from "./Galeria.jsx";
import Estados from "./Estados.jsx";
import Tradiciones from "./Tradiciones.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <div className="contenedor-general">
        <Titulo />
        <Navegador />

        <div className="cuerpo-principal">
          <main className="seccion-contenido">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/carrusel" element={<CarruselPagina />} />
              <Route path="/galeria" element={<Galeria />} />
              <Route path="/estados" element={<Estados />} />
              <Route path="/tradiciones" element={<Tradiciones />} />
              <Route path="*" element={<h2>Página no encontrada</h2>} />
            </Routes>
          </main>

          <RedesSociales />
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  </StrictMode>
);
