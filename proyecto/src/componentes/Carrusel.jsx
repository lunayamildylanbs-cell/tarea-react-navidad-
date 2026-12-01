export default function Carrusel() {
  return (
    <div
      id="carouselNavidad"
      className="carousel slide"
      data-bs-ride="carousel"
      style={{ maxWidth: "600px", margin: "20px auto" }}
    >
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img src="/navidad1.jpg" className="d-block w-100" alt="Navidad 1" />
        </div>
        <div className="carousel-item">
          <img src="/navidad2.jpg" className="d-block w-100" alt="Navidad 2" />
        </div>
        <div className="carousel-item">
          <img src="/navidad3.jpg" className="d-block w-100" alt="Navidad 3" />
        </div>
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselNavidad"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Anterior</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselNavidad"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Siguiente</span>
      </button>
    </div>
  );
}
