import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import products from "../data/products.js";
import { useCart } from "../state/CartContext.jsx";
import { openToast } from "../components/ToastHost.jsx";
import RatingStars from "../components/RatingStars.jsx";
import Quantity from "../components/Quantity.jsx";
import { formatMoney } from "../utils/money.js";
import Icon from "../components/Icon.jsx";

export default function ProductDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const { addToCart } = useCart();
  const p = useMemo(() => products.find(x => x.id === id), [id]);

  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(p?.colors?.[0] || "");
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (!zoomOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setZoomOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomOpen]);

  if (!p) {
    return (
      <div className="page">
        <section className="section">
          <div className="empty">
            <div className="emptyTitle">Product not found</div>
            <Link className="btn" to="/shop">Back to Shop</Link>
          </div>
        </section>
      </div>
    );
  }

  const price = formatMoney(p.price);

  function onAdd() {
    addToCart({ ...p, selectedColor: color }, qty);
    openToast(`Added ${qty} × ${p.name} (${color})`);
  }

  return (
    <div className="page">
      <section className="section">
        <div className="breadcrumbs">
          <Link to="/shop" className="linkFancy">← Back to Shop</Link>
        </div>

        <div className="details">
          <div className="detailsMedia">
            <div
            className="detailsImgWrap"
            role="button"
            tabIndex={0}
            aria-label={`View ${p.name} image`}
            onClick={() => setZoomOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setZoomOpen(true);
              }
            }}
          >
            <img src={p.image} alt={p.name} />
            <div className="detailsBadge">{p.badge}</div>
          </div>
            <div className="detailsMiniRow">
              <div className="miniCard">
                <div className="miniIcon"><Icon name="truck" aria-hidden="true" /></div>
                <div>
                  <div className="miniTitle">Fast delivery</div>
                  <div className="muted">2–5 business days</div>
                </div>
              </div>
              <div className="miniCard">
                <div className="miniIcon"><Icon name="shield" aria-hidden="true" /></div>
                <div>
                  <div className="miniTitle">Warranty</div>
                  <div className="muted">12 months coverage</div>
                </div>
              </div>
            </div>

            {zoomOpen ? (
              <div
                className="imageModal detailsImageModal"
                role="dialog"
                aria-modal="true"
                aria-label={`${p.name} image preview`}
                onClick={() => setZoomOpen(false)}
              >
                <div className="imageModalContent" onClick={(e) => e.stopPropagation()}>
                  <button
                    className="imageModalClose"
                    onClick={() => setZoomOpen(false)}
                    aria-label="Close"
                  >
                    ✕
                  </button>
                  <img src={p.image} alt={p.name} />
                </div>
              </div>
            ) : null}

          </div>

          <div className="detailsInfo">
            <div className="kicker">{p.category} • {p.brand}</div>
            <h1 className="h1" style={{ marginTop: 8 }}>{p.name}</h1>

            <div className="detailsRating">
              <RatingStars value={p.rating} />
              <span className="muted">{p.rating.toFixed(1)} rating</span>
            </div>

            <div className="detailsPriceRow">
              <div className="detailsPrice">{price}</div>
              <div className="pill pillGlow">Free returns</div>
            </div>

            <p className="lead" style={{ marginTop: 10 }}>{p.description}</p>

            <div className="detailsControls">
              <label className="selectLabel">
                Color
                <select className="select" value={color} onChange={(e) => setColor(e.target.value)}>
                  {p.colors.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </label>

              <label className="selectLabel">
                Quantity
                <Quantity value={qty} onChange={setQty} />
              </label>
            </div>

            <div className="detailsButtons">
              <button className="btn btnBig" onClick={onAdd}>Add to Cart</button>
              <button className="btn btnGhost btnBig" onClick={() => { onAdd(); nav("/cart"); }}>
                Buy Now
              </button>
            </div>

            <div className="specs">
              <div className="specsTitle">Specs</div>
              <div className="specGrid">
                {Object.entries(p.specs).map(([k, v]) => (
                  <div className="spec" key={k}>
                    <div className="specKey">{k}</div>
                    <div className="specVal">{v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="note">
              <span className="noteDot" aria-hidden="true" />
              <span className="muted">
                Demo checkout. Add payment later (Paystack/Stripe/etc).
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
