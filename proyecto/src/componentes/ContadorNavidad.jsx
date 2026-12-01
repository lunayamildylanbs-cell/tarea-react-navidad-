import { useState } from "react";
import "../estilos/tarjeta.css";

export default function ContadorNavidad() {
  const [regalos, setRegalos] = useState(0);
  const [meGusta, setMeGusta] = useState(false);

  const sumarRegalo = () => {
    setRegalos(regalos + 1);
  };

  const restarRegalo = () => {
    if (regalos > 0) {
      setRegalos(regalos - 1);
    }
  };

  const cambiarEstado = () => {
    setMeGusta(!meGusta);
  };

  return (
    <div className="caja-estado">
      <h3>Contador de Regalos</h3>
      <h2>Regalos listos: {regalos}</h2>
      <button onClick={sumarRegalo}>Agregar regalo</button>
      <button onClick={restarRegalo}>Quitar regalo</button>
      <br />
      <br />
      <button onClick={cambiarEstado}>
        {meGusta ? "Ya no me gusta la Navidad" : "Me gusta la Navidad"}
      </button>
    </div>
  );
}
