import React from "react";
import { useNavigate } from "react-router-dom";
import Login from "../components/Login";

const About = () => {
  const navigate = useNavigate();
  return (
    <div className="text-center">
      <h1>It is ABOUT Page!</h1>
      <button className="border" onClick={() => navigate("/")}>
        go back to home
      </button>
      <br />
      <br />
      <Login />
    </div>
  );
};

export default About;
