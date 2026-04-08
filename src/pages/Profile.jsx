import React from "react";
import { useParams } from "react-router-dom";

const Profile = () => {
  const { name } = useParams();
  return (
    <div>
      <h1>It is your Profile {name}</h1>
    </div>
  );
};

export default Profile;
