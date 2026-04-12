import React from "react";
import { useParams } from "react-router-dom";
import FetchByReducer from "../components/FetchByReducer";
import { useSelector } from "react-redux";

const Profile = () => {
  const { name } = useParams();
  const selector = useSelector((state) => state.user);
  return (
    <div className="text-center">
      <h1>
        It is your Profile {name} {selector.username}
      </h1>
      <FetchByReducer />
    </div>
  );
};

export default Profile;
