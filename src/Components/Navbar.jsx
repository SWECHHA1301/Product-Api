import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {

  return (
    <nav className="flex h-[10vh] gap-8 bg-black text-white justify-around items-center">

      <Link to="/">Home</Link>

      <Link to="/products">Products</Link>

      <Link to="/cart">Cart</Link>

      <Link to="/about">About</Link>

    </nav>
  );
};

export default Navbar;