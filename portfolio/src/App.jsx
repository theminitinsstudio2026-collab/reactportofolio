import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./component/Header";
import Footer from "./component/Footer";

import Home from "./component/Home";
import About from "./component/About";
import Services from "./component/Services";
import Contact from "./component/Contact";
import Experience from "./component/Experience";

function App() {
  return (
    <BrowserRouter>
      {/* Header har page pe */}
      <Header />

      {/* Routes ke andar alag-alag pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/experience" element={<Experience />} />
      </Routes>

      {/* Footer har page pe */}
      <Footer />
    </BrowserRouter>
  );
}

export default App;
