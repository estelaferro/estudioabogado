function Testimonios() {
  return (
    <section 
      id="testimonios" 
      className="py-5" 
      style={{ backgroundColor: "#f8f9fa" }}
    >
      <div className="container text-center">
        <h2 
          className="fw-bold mb-5" 
          style={{ 
            color: "#0d6efd", 
            textTransform: "uppercase", 
            letterSpacing: "2px", 
            borderBottom: "3px solid #0d6efd", 
            display: "inline-block", 
            paddingBottom: "8px" 
          }}
        >
          Testimonios
        </h2>
        <div className="row justify-content-center">
          <div className="col-md-6 mb-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body">
                <blockquote className="blockquote mb-0">
                  <p className="fst-italic text-muted">
                    "El Dr. Fernando J Ferro resolvió mi caso laboral con gran profesionalismo."
                  </p>
                  <footer className="blockquote-footer mt-2">María G.</footer>
                </blockquote>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="card shadow border-0 h-100">
              <div className="card-body">
                <blockquote className="blockquote mb-0">
                  <p className="fst-italic text-muted">
                    "Excelente atención y resultados rápidos."
                  </p>
                  <footer className="blockquote-footer mt-2">Carlos R.</footer>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonios;