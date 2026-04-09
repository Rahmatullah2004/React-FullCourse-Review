import React from "react";
import Nav from "./Nav";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <>
      <Nav />
      <Outlet />
      <footer>it is footer</footer>
    </>
  );
};

export default MainLayout;
