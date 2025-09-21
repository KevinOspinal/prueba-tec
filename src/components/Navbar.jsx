import { Link } from "react-router-dom";
import Logo from "../assets/Layer_1.png"
export default function Navbar() {
  return (
    <nav
      className="navbar
       navbar-expand-lg fixed-top mt-4"
      style={{
        background: "rgba(216, 216, 216, 0.36)", // transparente con leve color
        backdropFilter: "blur(10px)", // desenfoque tipo vidrio
        WebkitBackdropFilter: "blur(10px)", // soporte Safari
      }}
    >
      <div className="container">
        <a className="navbar-brand text-white fw-bold d-flex align-items-center" href="#">
          <img src={Logo} alt="Logo" style={{ height: "40px", marginRight: "10px" }} />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link text-white" to="/">Inicio</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/salud">Salud</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/hogar">Hogar</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/institucional">Institucional</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/somos-dao">Somos DAO</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/blog">Blog</Link>
            </li>
          </ul>
          <button className="btn btn-success ms-3">Call to action</button>
        </div>
      </div>
    </nav>
  );
}
