function Perfil() {
  return (
    <section 
      id="perfil" 
      className="py-5" 
      style={{ 
        backgroundColor: "#f8f9fa", 
        borderTop: "4px solid #0d6efd" 
      }}
    >
      <div className="container text-center">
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
  Perfil Profesional
</h2>


        <p 
          className="lead mx-auto" 
          style={{ maxWidth: "800px", color: "#495057", lineHeight: "1.8" }}
        >
          El Dr. <strong>Fernando J. Ferro</strong> es abogado egresado de la Universidad de Buenos Aires, 
          especializado en derecho civil y laboral. Ha representado exitosamente a clientes en más de 
          <strong> 500 casos</strong>, destacándose por su compromiso y ética profesional.
        </p>
      </div>
    </section>
  );
}

export default Perfil;