import img1 from "../assets/compromisos/person1.jpg";
import img2 from "../assets/compromisos/person2.jpg";
import "../styles/compromiso.css";
import { BsDroplet } from "react-icons/bs";

export default function Compromiso() {
  return (
    <section className="compromiso-section py-5">
      <div className="container">
        <div className="row align-items-center">
          {/* Columna de texto */}
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h2 className="fw-bold">Somos una marca comprometida</h2>
            <h5 className="text-success fw-semibold mb-3">Lorem ipsum dolor sit amet</h5>
            <p className="text-muted mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor.
              Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes.
            </p>

            {/* Contenedor para los íconos y los textos */}
            <div className="d-flex gap-4 mb-4">
              <div className="d-flex align-items-center gap-2">
                <span className="icon-circle">😊</span>
                <p className="fw-semibold mb-0">Lorem ipsum dolor sit</p>
              </div>

              <div className="d-flex align-items-center gap-2">
                <span className="icon-circle">🌱</span>
                <p className="fw-semibold mb-0">Lorem ipsum dolor sit</p>
              </div>
            </div>

            {/* Lista de elementos */}
            <ul className="list-unstyled text-success mb-4">
              <li>✔ Lorem ipsum dolor sit amet</li>
              <li>✔ Consectetuer adipiscing elit</li>
            </ul>

            {/* Botón de acción */}
            <button className="btn btn-success">Call to action</button>
          </div>

          {/* Columna de imágenes */}
          <div className="col-lg-6 position-relative d-flex justify-content-center">
            <div className="image-wrapper">
              <img src={img1} alt="Compromiso 1" className="main-img rounded" />
              <img src={img2} alt="Compromiso 2" className="small-img" />

              {/* Tarjeta flotante */}
              <div className="floating-card opacity-75 shadow rounded-4">
                <div className="floating-icon mb-2">
                  <BsDroplet />
                </div>
                <p className="fw-semibold mb-1 text-success">Lorem ipsum</p>
                <small className="text-muted">Lorem ipsum dolor sit amet</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bloque adicional de estadísticas */}
      <div className="container mt-5">
        <div className="stats-section p-5">
          <div className="row align-items-center">
            {/* Texto principal */}
            <div className="col-lg-4 mb-4 mb-lg-0">
              <h2 className="fw-bold text-white mb-0">
                Lorem ipsum dolor <br /> sit amet
              </h2>
            </div>

            {/* Números */}
            <div className="col-lg-8">
              <div className="row text-center text-lg-start">
                <div className="col-6 col-md-3 mb-4 mb-md-0">
                  <h3 className="fw-bold">1234</h3>
                  <p className="text-white-50 mb-0">Aenean commodo ligula eget dolor</p>
                </div>
                <div className="col-6 col-md-3 mb-4 mb-md-0">
                  <h3 className="fw-bold">1234</h3>
                  <p className="text-white-50 mb-0">Aenean commodo ligula eget dolor</p>
                </div>
                <div className="col-6 col-md-3">
                  <h3 className="fw-bold">1234</h3>
                  <p className="text-white-50 mb-0">Aenean commodo ligula eget dolor</p>
                </div>
                <div className="col-6 col-md-3">
                  <h3 className="fw-bold">1234</h3>
                  <p className="text-white-50 mb-0">Aenean commodo ligula eget dolor</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
