import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import products from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import Icon from "../components/Icon.jsx";

export default function Home() {
  const featured = useMemo(() => products.slice(0, 6), []);
  return (
    <div className="page">
      <section className="hero">
        <div className="heroInner">
          <div className="heroCopy">
            <div className="heroTag">
              <span className="dot" /> New drops weekly
            </div>
            <h1 className="h1">
              Phones & gadgets that feel <span className="gradientText">premium</span>.
            </h1>
            <p className="lead">
              Clean design, loud performance. Grab phones, accessories, and gadgets with a storefront UI built for speed.
            </p>

            <div className="heroActions">
              <Link className="btn btnBig" to="/shop">Shop Now</Link>
              <a className="btn btnGhost btnBig" href="#why">Why Nova</a>
            </div>

            <div className="heroStats">
              <div className="stat">
                <div className="statNum">24/7</div>
                <div className="statLabel">Support</div>
              </div>
              <div className="stat">
                <div className="statNum">2–5</div>
                <div className="statLabel">Days delivery</div>
              </div>
              <div className="stat">
                <div className="statNum">4.8★</div>
                <div className="statLabel">Avg rating</div>
              </div>
            </div>
          </div>

          <div className="heroArt" aria-hidden="true">
            <div className="glassCard gc1">
              <div className="glassTop">Neo X1 Pro</div>
              <div className="glassBody">
                <div className="spark" />
                <div className="glassLines">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="glassBottom">
                <span className="pill">120Hz</span>
                <span className="pill">Night cam</span>
                <span className="pill">5G</span>
              </div>
            </div>

            <div className="ring r1" />
            <div className="ring r2" />
            <div className="ring r3" />
          </div>
        </div>
      </section>

      <section className="section" id="why">
        <SectionHeader
          kicker="Why this store feels expensive"
          title="Flashy, responsive, and built like a real product"
          subtitle="Cart, checkout, theme toggle, toast alerts, and a layout that behaves on phones, tablets, and laptops."
        />
        <div className="features">
          <div className="feature">
            <div className="featureIcon"><Icon name="bulb" aria-hidden="true" /></div>
            <div className="featureTitle">Smart UI</div>
            <div className="featureText">Search, filters, quick add-to-cart, and a clean product grid.</div>
          </div>
          <div className="feature">
            <div className="featureIcon"><Icon name="moon" aria-hidden="true" /></div>
            <div className="featureTitle">Dark & Light</div>
            <div className="featureText">A theme toggle that remembers what you like.</div>
          </div>
          <div className="feature">
            <div className="featureIcon"><Icon name="bolt" aria-hidden="true" /></div>
            <div className="featureTitle">Fast feel</div>
            <div className="featureText">No heavy frameworks. Just React, Router, and normal CSS.</div>
          </div>
        </div>
      </section>

      <section className="section">
        <SectionHeader
          kicker="Featured"
          title="Fresh picks"
          subtitle="A small lineup. Swap the product data to your own catalog anytime."
          right={<Link to="/shop" className="linkFancy">View all →</Link>}
        />
        <div className="grid">
          {featured.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="cta">
        <div className="ctaInner">
          <div>
            <div className="kicker">Ready to sell?</div>
            <h2 className="h2">Plug in your products and go live.</h2>
            <p className="sub">Add real images, connect a backend, then publish. This UI is already dressed for the party.</p>
          </div>
          <Link className="btn btnBig" to="/shop">Open Shop</Link>
        </div>
      </section>
    </div>
  );
}
