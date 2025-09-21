import "../styles/blog.css";

// tus imágenes
import blog1 from "../assets/blog/blog1.jpg";     // post grande
import blog2 from "../assets/blog/blog2.jpg";     // imagen repetida para las 2 pequeñas
import blogHero from "../assets/blog/blog3.jpg";  // hero / header (trabajadores)

export default function Blog() {
  return (
    <section className="blog-section py-5">
      <div className="container">
        {/* Encabezado */}
        <div className="mb-5">
          <span className="text-success fw-semibold">Lorem ipsum</span>
          <h2 className="fw-bold">Mira lo último de nuestro blog</h2>
          <p className="text-muted">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Aenean commodo ligula eget dolor.<br /> Aenean massa.
            Cum sociis natoque penatibus et magnis dis parturient montes.
          </p>
        </div>

        {/* Posts */}
        <div className="row g-4 align-items-stretch">
          {/* Post grande */}
          <div className="col-lg-6">
            <div
              className="blog-card large-card h-100"
              style={{ backgroundImage: `url(${blog1})` }}
            >
              <span className="badge large-badge">Categoría tal</span>
              <div className="blog-content text-white">
                <h4 className="fw-bold">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Aenean commodo ligula eget dolor. Aenean massa.
                </p>
              </div>
            </div>
          </div>

          {/* Dos posts pequeños (stacked) - ambas con blog2 */}
          <div className="col-lg-6 d-flex flex-column gap-4">
            <div className="blog-card small-card d-flex flex-grow-1">
              <div className="blog-img">
                <img src={blog2} alt="Blog 2" />
                <span className="badge">Categoría tal</span>
              </div>
              <div className="blog-text">
                <h5 className="fw-bold">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
                  commodo
                </h5>
                <p className="text-muted">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Aenean commodo ligula eget dolor. Aenean massa.
                </p>
              </div>
            </div>

            <div className="blog-card small-card d-flex flex-grow-1">
              <div className="blog-img">
                <img src={blog2} alt="Blog 2 (repetida)" />
                <span className="badge">Categoría tal</span>
              </div>
              <div className="blog-text">
                <h5 className="fw-bold">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean
                  commodo
                </h5>
                <p className="text-muted">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Aenean commodo ligula eget dolor. Aenean massa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HERO full width debajo */}
      <div
        className="blog-hero mt-5"
        style={{ backgroundImage: `url(${blogHero})` }}
      >
        <div className="hero-overlay"></div>

        {/* Contenido alineado a la derecha dentro del container */}
        <div className="container">
          <div className="row">
            <div className="col-lg-6 offset-lg-6">
              <div className="hero-content">
                <h1 className="fw-bold text-white">Le devolvemos a la tierra lo que sacamos</h1>
                <h4 className="mb-3" style={{color: '#9FD356'}}>Agrios is the largest global organic farm.</h4>
                <button className="btn btn-success">Call to action</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
