import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from './Pages/Home';
import Products from './Pages/Products';
import Cart from './Pages/Cart';
import About from './Pages/About';

const App = () => {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    const response = await fetch("https://dummyjson.com/products?limit=12");

    const data = await response.json();

    setProducts(data.products);
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="h-screen w-screen bg-amber-50">
      
      <BrowserRouter>
      <Navbar />
        <Routes>
         
        <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products data={products}/>} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
      </Routes>
        
        <Footer />
      </BrowserRouter>
      
    </div>
  );
};

export default App;
