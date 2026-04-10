import React from "react";
import { useParams } from "react-router-dom";
import FetchByReducer from "../components/FetchByReducer";

const Profile = () => {
  const { name } = useParams();
  return (
    <div className="text-center">
      <h1>It is your Profile {name}</h1>
      <FetchByReducer />
    </div>
  );
};

export default Profile;
