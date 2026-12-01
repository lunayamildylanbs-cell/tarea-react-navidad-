export default function Tradiciones() {
  return (
    <div>
      <h2>Tradiciones Navideñas</h2>
      <p>Conoce algunas costumbres clásicas de diciembre:</p>

      <div className="accordion" id="acordeonNavidad">
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#tradicion1"
            >
              Armado del pesebre y el árbol
            </button>
          </h2>
          <div
            id="tradicion1"
            className="accordion-collapse collapse show"
            data-bs-parent="#acordeonNavidad"
          >
            <div className="accordion-body">
              Las familias se reúnen a inicios de diciembre para armar el
              nacimiento y decorar el árbol con luces y adornos.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#tradicion2"
            >
              Villancicos y cena de Nochebuena
            </button>
          </h2>
          <div
            id="tradicion2"
            className="accordion-collapse collapse"
            data-bs-parent="#acordeonNavidad"
          >
            <div className="accordion-body">
              El 24 de diciembre se comparten villancicos tradicionales, panetón
              con chocolate caliente y la clásica cena navideña a medianoche.
            </div>
          </div>
        </div>

        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#tradicion3"
            >
              Intercambio de abrazos y regalos
            </button>
          </h2>
          <div
            id="tradicion3"
            className="accordion-collapse collapse"
            data-bs-parent="#acordeonNavidad"
          >
            <div className="accordion-body">
              A las 12:00 se dan los abrazos de Feliz Navidad y se entregan los
              obsequios preparados para los más pequeños y seres queridos.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
