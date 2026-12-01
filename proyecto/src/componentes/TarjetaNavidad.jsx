import "../estilos/tarjeta.css";

export default function TarjetaNavidad({
  titulo = "Feliz Navidad",
  descripcion = "Que la paz y la alegría iluminen tu hogar.",
  imagen = "/navidad1.jpg"
}) {
  return (
    <div className="tarjeta-navidad">
      <img src={imagen} alt={titulo} />
      <h4>{titulo}</h4>
      <p>{descripcion}</p>
    </div>
  );
}
