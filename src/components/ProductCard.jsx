import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../state/CartContext.jsx";
import { openToast } from "./ToastHost.jsx";
import { formatMoney } from "../utils/money.js";
import RatingStars from "./RatingStars.jsx";

export default function ProductCard({ p, parentSearch = "" }) {
  const { addToCart } = useCart();
  const [busy, setBusy] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const price = useMemo(() => formatMoney(p.price), [p.price]);

  function onAdd() {
    setBusy(true);
    addToCart(p, 1);
    openToast(`Added ${p.name} to cart`);
    window.setTimeout(() => setBusy(false), 350);
  }

  function closeZoom() {
    setZoomOpen(false);
  }

  function onKeyDownZoom(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setZoomOpen(true);
    }
  }

  useEffect(() => {
    if (!zoomOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeZoom();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomOpen]);

  return (
    <article className="card">
      <div
        className="cardMedia"
        role="button"
        tabIndex={0}
        aria-label={`View ${p.name} image`}
        onClick={() => setZoomOpen(true)}
        onKeyDown={onKeyDownZoom}
      >
        <img src={p.image} alt={p.name} loading="lazy" />
        <div className="cardBadge">{p.badge}</div>
      </div>

      <div className="cardBody">
        <div className="cardTop">
          <div className="cardName">{p.name}</div>
          <div className="cardPrice">{price}</div>
        </div>

        <div className="cardMeta">
          <span className="chip">{p.category}</span>
          <span className="chip chipGhost">{p.brand}</span>
        </div>

        <div className="cardRating">
          <RatingStars value={p.rating} />
          <span className="muted">{p.rating.toFixed(1)}</span>
        </div>

        <div className="cardActions">
          <Link
          to={{ pathname: `/product/${p.id}`, search: parentSearch }}
          className="btn btnGhost"
        >
          View
        </Link>
          <button className="btn" onClick={onAdd} disabled={busy}>
            {busy ? "Adding..." : "Add to Cart"}
          </button>
        </div>
      </div>

      {zoomOpen ? (
        <div
          className="imageModal"
          role="dialog"
          aria-modal="true"
          aria-label={`${p.name} image preview`}
          onClick={closeZoom}
        >
          <div className="imageModalContent" onClick={(e) => e.stopPropagation()}>
            <button className="imageModalClose" onClick={closeZoom} aria-label="Close">
              ✕
            </button>
            <img src={p.image} alt={p.name} />
          </div>
        </div>
      ) : null}
    </article>
  );
}
