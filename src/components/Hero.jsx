import heroBg from "../assets/portada.jpg"
import Channels from "./Channels"

export default function Hero() {
  return (
    <section
      className="hero position-relative text-white text-center"
      style={{
        height: "90vh",
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay oscuro */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.7)" }}
      ></div>

      {/* Contenido sobre la imagen */}
      <div className="d-flex h-100 flex-column justify-content-center align-items-center position-relative">
        <h1 className="display-4 fw-bold">
          Título centrado en la  solución a los públicos
        </h1>
        <p className="lead w-75 mx-auto mt-3">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.Cum sociis natoque penatibus et magnis dis parturient montes, nascetur.
        </p>
        <button className="btn btn-success mt-4">Call to action</button>
      </div>

      {/* Channels superpuesto */}
      <div
        className="position-absolute start-50 translate-middle-x"
        style={{ bottom: "-60px", width: "100%", maxWidth: "900px" }}
      >
        <Channels />
      </div>
    </section>
  )
}
