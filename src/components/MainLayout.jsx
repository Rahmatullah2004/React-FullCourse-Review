import React from "react";
import Nav from "./Nav";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <>
      <Nav />
      <Outlet />
      <footer className="text-center text-4xl text-blue-500 absolute bottom-12 left-136">
        it is footer
      </footer>
    </>
  );
};

export default MainLayout;
