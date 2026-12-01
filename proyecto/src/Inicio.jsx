import TarjetaNavidad from "./componentes/TarjetaNavidad.jsx";

export default function Inicio() {
  return (
    <div>
      <h2>¡Bienvenidos a nuestro sitio navideño!</h2>
      <p>
        Celebramos la época más especial del año compartiendo imágenes,
        tradiciones y buenos deseos.
      </p>

      <div className="grupo-tarjetas">
        <TarjetaNavidad
          titulo="Árbol de Navidad"
          descripcion="El clásico símbolo decorado con luces y esferas brillantes."
          imagen="/navidad1.jpg"
        />
        <TarjetaNavidad
          titulo="Nochebuena"
          descripcion="Momento de compartir una cena especial junto a la familia."
          imagen="/navidad2.jpg"
        />
        <TarjetaNavidad />
      </div>
    </div>
  );
}
