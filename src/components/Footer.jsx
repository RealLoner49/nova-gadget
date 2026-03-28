import React from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon.jsx";

export default function Footer() {
  return (
    <footer className="footer" id="support">
      <div className="footerInner">
        <div className="footerCol">
          <div className="footerBrand">
            <Icon name="bolt" className="brandMark" aria-hidden="true" />
            <div>
              <div className="footerTitle">Nova Gadgets</div>
              <div className="footerMuted">Phones • Gadgets • Accessories</div>
            </div>
          </div>
          <p className="footerText">
            Nova Gadgets is a polished e-commerce storefront for gadgets and accessories, built with modern design, smooth navigation, and a seamless shopping experience.
          </p>
        </div>

        <div className="footerCol">
          <div className="footerHeading">Quick Links</div>
          <div className="footerLinks">
            <Link to="/shop">Shop</Link>
            <Link to="/cart">Cart</Link>
            <a href="https://example.com" onClick={(e) => e.preventDefault()}>Shipping</a>
            <a href="https://example.com" onClick={(e) => e.preventDefault()}>Returns</a>
          </div>
        </div>

        <div className="footerCol">
          <div className="footerHeading">Contact</div>
          <div className="footerLinks">
            <a href="mailto:ogbuefivictor076@gmail.com">ogbuefivictor076@gmail.com</a>
            <a href="tel:+2340000000000">+234 8028084696</a>
          </div>
        </div>
      </div>

      <div className="footerBottom">
        <span>© {new Date().getFullYear()} Nova Gadgets</span>
        <span className="footerMuted">Built with React + CSS</span>
      </div>
    </footer>
  );
}
