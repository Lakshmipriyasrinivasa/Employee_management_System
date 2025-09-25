// src/Layout.jsx
import React from "react";
import Sidebar from "./Component/Menu";
import Header from "./Component/Header";
import { Outlet } from "react-router-dom";
// import './layout.css';

const Layout = () => {
  return (
    <div className="">
    <div><Header /></div>
      <div className="row ">
        <div className="col-lg-2 border-end">
          <Sidebar />
        </div>
        <div className="col-lg-10">
          <div className="">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
