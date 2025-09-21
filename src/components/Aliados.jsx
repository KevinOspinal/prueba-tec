import "../styles/aliados.css";
import aliadoImg from "../assets/aliados/aliadoImg.png"; // 👉 tu imagen
import cert1 from "../assets/aliados/cert1.png";
import cert2 from "../assets/aliados/cert2.jpg";
import cert3 from "../assets/aliados/cert3.png";
import cert4 from "../assets/aliados/cert4.png";


export default function Aliados() {
  return (
    <section className="aliados-section">
      {/* Hero con imagen de fondo */}
      <div
        className="aliados-hero"
        style={{ backgroundImage: `url(${aliadoImg})` }}
      >
        <div className="overlay">
          <div className="aliados-content text-white">
            <h2 className="fw-bold">Somos aliados SKL</h2>
            <p className="lead">
              Si vives en USA compra aquí nuestro aceite de palma
            </p>
            <button className="btn btn-warning fw-semibold">Call to action</button>
          </div>
        </div>
      </div>

      {/* Sección de certificaciones */}
      <div className="container py-5 text-center">
        <h2 className="fw-bold mb-5">Nuestras certificaciones</h2>
        <div className="row justify-content-center g-4">
          <div className="col-6 col-md-3">
            <div className="cert-card">
              <img src={cert1} alt="Certificación 1" />
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="cert-card">
              <img src={cert2} alt="Certificación 2" />
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="cert-card">
              <img src={cert3} alt="Certificación 3" />
            </div>
          </div>
          <div className="col-6 col-md-3">
            <div className="cert-card">
              <img src={cert4} alt="Certificación 4" />
            </div>
          </div>
        </div>
        <p className="text-muted mt-4 px-lg-5">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo
          ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis
          dis parturient montes.
        </p>
      </div>

      {/* Sección de clientes */}
      <div className="container py-5 clientes-section">
        <div className="row align-items-center">
          <div className="col-12 col-md-3 text-md-start text-center mb-4 mb-md-0">
            <h3 className="fw-bold">Nuestros<br />clientes</h3>
          </div>
          <div className="col-12 col-md-9">
            <div className="row g-4 justify-content-center">
              <div className="col-6 col-md-2">
                <div className="cliente-card">
                  <img src=''/>
                </div>
              </div>
              <div className="col-6 col-md-2">
                <div className="cliente-card">
                  <img src=''/>
                </div>
              </div>
              <div className="col-6 col-md-2">
                <div className="cliente-card">
                  <img src=''/>
                </div>
              </div>
              <div className="col-6 col-md-2">
                <div className="cliente-card">
                  <img src=''/>
                </div>
              </div>
              <div className="col-6 col-md-2">
                <div className="cliente-card">
                  <img src=''/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
