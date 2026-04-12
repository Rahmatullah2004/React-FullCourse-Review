import React from "react";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <div className="text-center py-4">
      <button className="bg-amber-100 mx-8">
        <Link to="/">Home</Link>
      </button>
      <button className="bg-amber-100 mx-8">
        <Link to="/about">About</Link>
      </button>
      <button className="bg-amber-100 mx-8">
        <Link to="/contact">Contact</Link>
      </button>
      <button className="bg-amber-100 mx-8">
        <Link to="/profile">Profile</Link>
      </button>
      <button className="bg-amber-100 mx-8">
        <Link to="/form">Form</Link>
      </button>
      <p>Your Counter: j{}</p>
    </div>
  );
};

export default Nav;
