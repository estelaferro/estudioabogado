import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


export default function Header() {
// función para cerrar el menú
  const handleNavClick = () => {
    const nav = document.getElementById("navbarNav");
    if (nav && nav.classList.contains("show")) {
      nav.classList.remove("show");
    }
  };



  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light fixed-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold text-primary" to="/">Estudio Jurídico Fernando J Ferro</Link>
        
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
            <li className="nav-item"><Link className="nav-link" to="/"onClick={handleNavClick}>Inicio</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/components/Servicios"onClick={handleNavClick}>Servicios</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/components/Perfil"onClick={handleNavClick}>Perfil</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/components/Testimonios"onClick={handleNavClick}>Testimonios</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/components/ConsultaForm"onClick={handleNavClick}>Contacto</Link></li>  
          </ul>
        </div>
      </div>
    </nav>
  );
}