import "./estilos/galeria.css";

export default function Galeria() {
  return (
    <div>
      <h2>Galería Navideña</h2>
      <p>Colección de 6 postales navideñas:</p>

      <div className="grilla-imagenes">
        <div className="item-galeria">
          <img src="/navidad1.jpg" alt="Postal 1" />
          <p>Árbol iluminado</p>
        </div>
        <div className="item-galeria">
          <img src="/navidad2.jpg" alt="Postal 2" />
          <p>Regalos navideños</p>
        </div>
        <div className="item-galeria">
          <img src="/navidad3.jpg" alt="Postal 3" />
          <p>Esferas doradas</p>
        </div>
        <div className="item-galeria">
          <img src="/navidad4.jpg" alt="Postal 4" />
          <p>Muñeco de nieve</p>
        </div>
        <div className="item-galeria">
          <img src="/navidad5.jpg" alt="Postal 5" />
          <p>Cena en familia</p>
        </div>
        <div className="item-galeria">
          <img src="/navidad6.jpg" alt="Postal 6" />
          <p>Luces de invierno</p>
        </div>
      </div>
    </div>
  );
}
