import { Link } from "react-router-dom";

export default function Navegador() {
  return (
    <nav className="seccion-menu">
      <Link to="/">Inicio</Link>
      <Link to="/carrusel">Carrusel</Link>
      <Link to="/galeria">Galería</Link>
      <Link to="/estados">Regalos</Link>
      <Link to="/tradiciones">Tradiciones</Link>
    </nav>
  );
}
