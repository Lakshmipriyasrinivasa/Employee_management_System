// src/Layout.jsx
import React from "react";
import Sidebar from "./Component/Menu";
import Header from "./Component/Header";
import { Outlet } from "react-router-dom";
// import './layout.css';

const Layout = () => {
  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        {/* Sidebar */}
        <div className="col-4 bg-dark text-white p-3 d-flex flex-column sidebar-fixed">
          <Sidebar />
        </div>

        {/* Main area */}
        <div className="col-8 d-flex flex-column p-0">
          {/* Header */}
          <div className="header-fixed border-bottom bg-white">
            <Header />
          </div>

          {/* Content */}
          <div className="content-scroll flex-grow-1 bg-light p-3 overflow-auto">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};


export default Layout;
