import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Servicios from "./components/Servicios";
import Perfil from "./components/Perfil";
import Testimonios from "./components/Testimonios";
import ConsultaForm from "./components/ConsultaForm";
import Footer from "./components/Footer";

function App() {
  return (
     <div className="page-wrapper">


   <Router>
      <Header />
       <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/components/Servicios" element={<Servicios />} />
        <Route path="/components/Perfil" element={<Perfil />} />
        <Route path="/components/Testimonios" element={<Testimonios />} />
        <Route path="/components/ConsultaForm" element={<ConsultaForm />} />
      </Routes>
    
      <Footer />
      </Router>
      </div>
    );
}

export default App;
