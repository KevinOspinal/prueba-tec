import "../styles/footer.css";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import logo from "../assets/Layer_1.png"; // cambia al path de tu logo

export default function Footer() {
  return (
    <footer className="custom-footer py-4 mt-5 mb-4">
      <div className="container">
        <div className="row align-items-start">
          {/* Logo + nombre */}
          <div className="col-lg-3 mb-4 mb-lg-0">
            <div className="footer-brand d-flex align-items-center">
              <img src={logo} alt="Logo" className="footer-logo me-2" />
            </div>
          </div>
          {/* Links */}
          <div className="col-lg-2 mb-4 mb-lg-0">
            <ul className="list-unstyled">
              <li><a href="#">Productos</a></li>
              <li><a href="#">Sostenibilidad</a></li>
              <li><a href="#">Somos DAO</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">PORS</a></li>
            </ul>
          </div>

          {/* Contacto */}
          <div className="col-lg-3 mb-4 mb-lg-0">
            <h6 className="text-success fw-bold mb-3">Contacto</h6>
            <ul className="list-unstyled footer-contact">
              <li><i className="bi bi-telephone"></i> (406) 555-0120</li>
              <li><i className="bi bi-envelope"></i> Hey@boostim.com</li>
              <li><i className="bi bi-geo-alt"></i> 2972 Westheimer Rd. Santa Ana, Illinois 85486</li>
            </ul>
          </div>

          {/* Redes + Newsletter */}
          <div className="col-lg-4">
            <div className="footer-social mb-3">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaLinkedinIn /></a>
              <a href="#"><FaInstagram /></a>
            </div>
            <form className="footer-form d-flex">
              <input type="email" className="form-control" placeholder="Tu correo" />
              <button type="submit" className="btn btn-success ms-2">Call to action</button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
