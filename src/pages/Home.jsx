import React from "react";
import { useProfile } from "../context/ProfileProvider";
import ShowHide from "../components/ShowHide";
import Counter from "../components/Counter";

const Home = () => {
  const { userName } = useProfile();
  return (
    <div className="text-center">
      <h1>It is HOME page!</h1>
      <h2>User Name: {userName}</h2>
      <ShowHide />
      <Counter />
    </div>
  );
};

export default Home;
