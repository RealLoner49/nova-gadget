import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page">
      <section className="section">
        <div className="empty">
          <div className="emptyTitle">404</div>
          <div className="muted">This page went on a little adventure.</div>
          <Link to="/" className="btn btnBig" style={{ marginTop: 14 }}>Go Home</Link>
        </div>
      </section>
    </div>
  );
}
