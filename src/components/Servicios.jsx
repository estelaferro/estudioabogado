function Servicios() {
  return (
    <section 
      id="servicios" 
      className="py-5" 
      style={{ backgroundColor: "#f8f9fa" }}
    >
      <div className="container text-center">
        <h2 
          className="fw-bold mb-5" 
          style={{ color: "#0d6efd",
             textTransform: "uppercase", 
             letterSpacing: "2px",
             borderBottom: "3px solid #0d6efd", 
             display: "inline-block", 
             paddingBottom: "8px" 

            }}
        >
          Áreas de práctica
        </h2>
        <div className="row">
          <div className="col-md-6 col-lg-3 mb-4">
            <div className="card shadow h-100 border-0">
              <div className="card-body">
                <h5 className="card-title fw-bold text-primary">Derecho Civil</h5>
                <p className="card-text text-muted">
                  Soluciones en contratos, sucesiones y responsabilidad civil.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-3 mb-4">
            <div className="card shadow h-100 border-0">
              <div className="card-body">
                <h5 className="card-title fw-bold text-primary">Derecho Penal</h5>
                <p className="card-text text-muted">
                  Defensa integral en procesos penales y asesoramiento preventivo.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-3 mb-4">
            <div className="card shadow h-100 border-0">
              <div className="card-body">
                <h5 className="card-title fw-bold text-primary">Derecho Laboral</h5>
                <p className="card-text text-muted">
                  Representación en conflictos laborales y asesoría a empresas.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-6 col-lg-3 mb-4">
            <div className="card shadow h-100 border-0">
              <div className="card-body">
                <h5 className="card-title fw-bold text-primary">Derecho Comercial</h5>
                <p className="card-text text-muted">
                  Asistencia en sociedades, contratos mercantiles y litigios comerciales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Servicios;