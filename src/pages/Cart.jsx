import React, { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../state/CartContext.jsx";
import Quantity from "../components/Quantity.jsx";
import { formatMoney } from "../utils/money.js";
import { estimateShipping, estimateTax } from "../utils/order.js";
import { openToast } from "../components/ToastHost.jsx";

export default function Cart() {
  const nav = useNavigate();
  const { entries, subtotal, removeFromCart, setQty, clear } = useCart();

  const shipping = useMemo(() => estimateShipping(subtotal), [subtotal]);
  const tax = useMemo(() => estimateTax(subtotal), [subtotal]);
  const total = subtotal + shipping + tax;

  const empty = entries.length === 0;

  return (
    <div className="page">
      <section className="section">
        <div className="sectionHeader">
          <div>
            <div className="kicker">Cart</div>
            <h1 className="h1">Your cart</h1>
            <p className="sub">Adjust quantities, remove items, and head to checkout.</p>
          </div>
          {!empty ? (
            <button className="btn btnGhost" onClick={() => { clear(); openToast("Cart cleared 🧹"); }}>
              Clear Cart
            </button>
          ) : null}
        </div>

        {empty ? (
          <div className="empty">
            <div className="emptyTitle">Your cart is empty</div>
            <div className="muted">Pick something shiny from the shop.</div>
            <Link to="/shop" className="btn btnBig" style={{ marginTop: 14 }}>Go Shopping</Link>
          </div>
        ) : (
          <div className="cartGrid">
            <div className="cartList">
              {entries.map(({ item, qty }) => (
                <div className="cartItem" key={item.id}>
                  <Link to={`/product/${item.id}`} className="cartImg" aria-label={`Open ${item.name}`}>
                    <img src={item.image} alt={item.name} />
                  </Link>

                  <div className="cartInfo">
                    <div className="cartTop">
                      <div>
                        <div className="cartName">{item.name}</div>
                        <div className="muted">{item.brand} • {item.category}{item.selectedColor ? ` • ${item.selectedColor}` : ""}</div>
                      </div>
                      <div className="cartPrice">{formatMoney(item.price)}</div>
                    </div>

                    <div className="cartBottom">
                      <Quantity value={qty} onChange={(n) => setQty(item.id, n)} />
                      <button className="linkDanger" onClick={() => { removeFromCart(item.id); openToast("Removed item"); }}>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="summary">
              <div className="summaryTitle">Order Summary</div>
              <div className="summaryRow">
                <span className="muted">Subtotal</span>
                <span>{formatMoney(subtotal)}</span>
              </div>
              <div className="summaryRow">
                <span className="muted">Shipping</span>
                <span>{shipping === 0 ? "Free" : formatMoney(shipping)}</span>
              </div>
              <div className="summaryRow">
                <span className="muted">Tax</span>
                <span>{formatMoney(tax)}</span>
              </div>
              <div className="summaryDivider" />
              <div className="summaryRow summaryTotal">
                <span>Total</span>
                <span>{formatMoney(total)}</span>
              </div>

              <button className="btn btnBig" onClick={() => nav("/checkout")}>
                Checkout
              </button>

              <div className="summaryHint muted">
                Free shipping on orders above {formatMoney(300)}.
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
