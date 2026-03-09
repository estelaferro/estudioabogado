import { Link } from "react-router-dom";
function Hero() {
  return (
    <section id="hero" 
    className="d-flex align-items-center justify-content-center text-center text-light position-relative" 
    style={{minHeight:"100vh",
      backgroundImage: "url('/foto.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        filter: "brightness(4)" // aumenta la iluminación


    }}>
{/* Overlay oscuro para mejorar contraste */}
      <div 
        className="position-absolute top-0 start-0 w-100 h-100" 
        style={{ backgroundColor: "rgba(0,0,0,0.6)" }}
      ></div>

      {/* Contenido encima del banner */}
      <div className="container position-relative px-5">
        <h1 className="display-3 fw-bold" style={{ color: "#8d97a1"
, textShadow: "2px 2px 6px rgba(0,0,0,0.8)" }}

  >Tu tranquilidad legal comienza aquí </h1>
        <h4 className="lead" style={{ color: "#ced4da", textShadow: "1px 1px 4px rgba(0,0,0,0.7)" }}

>Protegemos lo que mas valoras con compormiso real, etica y excelencia profesional. 
Más de 30 años brindando soluciones legales en derecho civil, penal y laboral.</h4>
        <Link to="/components/Servicios" className="btn btn-light btn-lg mt-3">
        Servicios</Link>
      </div>
    </section>
  );
}
export default Hero;
