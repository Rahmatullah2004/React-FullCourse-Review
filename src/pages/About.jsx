import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();
  return (
    <div className="text-center">
      <h1>It is ABOUT Page!</h1>
      <button className="border" onClick={() => navigate("/")}>
        go back to home
      </button>
    </div>
  );
};

export default About;
