import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Slider from "./components/Slider";
import Products from "./components/Products";

import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Hero />
        <Products />
        <Slider />
      
        <Footer />
      </main>
    </>
  );
}

export default App;
