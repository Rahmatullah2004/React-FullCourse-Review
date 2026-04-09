import React from "react";
import { useProfile } from "../context/ProfileProvider";

const Home = () => {
  const { userName } = useProfile();
  return (
    <div className="text-center">
      <h1>It is HOME page!</h1>
      <h2>User Name: {userName}</h2>
    </div>
  );
};

export default Home;
