import 'bootstrap/dist/css/bootstrap.min.css';

function Contacto() {
  return (
    <section 
      id="contacto" 
      className="py-5" 
      style={{ backgroundColor: "#f8f9fa" }}
    >
      <div className="container">
        <h2 
          className="fw-bold mb-4 text-center" 
          style={{ 
            color: "#0d6efd", 
            textTransform: "uppercase", 
            letterSpacing: "2px", 
            borderBottom: "3px solid #0d6efd", 
            display: "inline-block", 
            paddingBottom: "8px" 
          }}
        >
          Contacto
        </h2>

        <div className="row justify-content-center">
          <div className="col-md-8">

            <form 
              action="https://formspree.io/f/mojkjqjn" 
              method="POST" 
              className="p-4 shadow bg-white rounded"
            >

              
              <div className="mb-3">
                <label htmlFor="nombre" className="form-label">Nombre</label>
                <input type="text" name="nombre" placeholder= "Introduce tu nombre"className="form-control" required />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Correo electrónico</label>
                <input type="email" name="email" placeholder= "Introduce tu correo electrónico" className="form-control" required />
              </div>
              <div className="mb-3">
                <label htmlFor="mensaje" className="form-label">Mensaje</label>
                <textarea name="mensaje" placeholder= "Introduce tu mensaje"className="form-control" rows="4" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100">Enviar</button>

            </form>
          </div>
        </div>

        <div className="row mt-5 text-center">
          <div className="col-md-4">
            <h5 className="fw-bold">Celular</h5>
            <p>+54 11 1234-5678</p>
          </div>
          <div className="col-md-4">
            <h5 className="fw-bold">E-mail</h5>
            <p>ferjferro@gmail.com</p>
          </div>
          <div className="col-md-4">
            <h5 className="fw-bold">Dirección</h5>
            <p>Av. Corrientes 1234, Buenos Aires</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contacto;