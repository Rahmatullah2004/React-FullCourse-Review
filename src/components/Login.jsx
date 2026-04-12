import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, logout } from "../store";

const Login = () => {
  const [newUserName, setNewUserName] = useState("");
  const dispatch = useDispatch();
  const selector = useSelector((state) => state.user);
  return (
    <div>
      <br />
      <p className="text-3xl text-blue-600">
        Hello and welcome {selector.username}
      </p>
      <br />
      <input
        type="text"
        placeholder="enter name..."
        className="border"
        onChange={(e) => setNewUserName(e.target.value)}
      />
      <br />
      <button
        className="border px-2 py-1 m-2"
        onClick={() => dispatch(login({ username: newUserName }))}
      >
        login
      </button>
      <button
        className="border px-2 py-1 m-2"
        onClick={() => dispatch(logout())}
      >
        logout
      </button>
    </div>
  );
};

export default Login;
