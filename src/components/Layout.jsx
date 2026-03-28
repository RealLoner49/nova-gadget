import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import ToastHost from "./ToastHost.jsx";

export default function Layout() {
  return (
    <div className="appShell">
      <Navbar />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
      <ToastHost />
    </div>
  );
}
