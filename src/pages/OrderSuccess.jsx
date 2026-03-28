import React from "react";
import { Link, useLocation } from "react-router-dom";
import { formatMoney } from "../utils/money.js";
import Icon from "../components/Icon.jsx";

export default function OrderSuccess() {
  const { state } = useLocation();
  const name = state?.name || "Customer";
  const total = state?.total ?? 0;

  const orderId = React.useMemo(() => {
    const part = Math.random().toString(16).slice(2, 8).toUpperCase();
    return "NV-" + part;
  }, []);

  return (
    <div className="page">
      <section className="section">
        <div className="success">
          <div className="successIcon" aria-hidden="true"><Icon name="check" /></div>
          <div className="kicker">Order confirmed</div>
          <h1 className="h1">Thanks, {name.split(" ")[0]}!</h1>
          <p className="sub">
            Your order Id<span className="pill pillGlow">{orderId}</span> is being processed.
          </p>

          <div className="successCard">
            <div className="summaryRow">
              <span className="muted">Total paid</span>
              <span className="successTotal">{formatMoney(total)}</span>
            </div>
            <div className="summaryRow">
              <span className="muted">Estimated delivery</span>
              <span>2–5 business days</span>
            </div>
            <div className="summaryRow">
              <span className="muted">Updates</span>
              <span>Sent to your email (demo)</span>
            </div>
          </div>

          <div className="successActions">
            <Link className="btn btnBig" to="/shop">Continue Shopping</Link>
            <Link className="btn btnGhost btnBig" to="/">Back Home</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
