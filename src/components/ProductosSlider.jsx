import prod1 from "../assets/producto/1.png"
import prod2 from "../assets/producto/2.png"
import prod3 from "../assets/producto/3.png"
import "../styles/productos.css"; // importa estilos personalizados
import portada2 from "../assets/portada 2.jpg"

// Helper: divide un array en chunks de tamaño `size`
function chunkArray(arr, size) {
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

export default function ProductosSlider() {
  const productos = [
    { id: 1, nombre: "Producto 1", img: prod1, descripcion: "Lorem ipsum dolor sit amet" },
    { id: 2, nombre: "Producto 2", img: prod2, descripcion: "Lorem ipsum dolor sit amet" },
    { id: 3, nombre: "Producto 3", img: prod3, descripcion: "Lorem ipsum dolor sit amet" },
    // agrega más productos si quieres
  ];

  // agrupar 4 por slide (desktop mostrará 4, en tablet/móvil las columnas se adaptan)
  const slides = chunkArray(productos, 4);

  return (
    <section id="productos" className="py-5 productos-section"   style={{
    backgroundImage: `url(${portada2})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}>
      <div className="container">
        <h2 className="text-center mb-4 fw-bold">Nuestros productos</h2>

        <div id="productosCarousel" className="carousel slide position-relative" data-bs-ride="carousel">
          <div className="carousel-inner">
            {slides.map((group, idx) => (
              <div key={idx} className={`carousel-item ${idx === 0 ? "active" : ""}`}>
                <div className="row gx-4 justify-content-center">
                  {group.map((p) => (
                    <div key={p.id} className="col-12 col-md-6 col-lg-3 mb-4">
                      <div className="card product-card h-100 border-0">
                        {/* caja blanca para la imagen (igual al mockup) */}
                        <div className="product-image-wrapper d-flex align-items-center justify-content-center">
                          <img src={p.img} alt={p.nombre} className="product-image" />
                        </div>
                        <div className="card-body px-4">
                          <h5 className="card-title mb-2">{p.nombre}</h5>
                          <p className="card-text text-muted small mb-3">{p.descripcion}</p>
                          <a href="#" className="product-link d-inline-block">Ver más</a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* controles (flechas) */}
          <button
            className="carousel-control-prev custom-prev"
            type="button"
            data-bs-target="#productosCarousel"
            data-bs-slide="prev"
            aria-label="Anterior"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          </button>

          <button
            className="carousel-control-next custom-next"
            type="button"
            data-bs-target="#productosCarousel"
            data-bs-slide="next"
            aria-label="Siguiente"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
          </button>
        </div>
      </div>
    </section>
  );
}