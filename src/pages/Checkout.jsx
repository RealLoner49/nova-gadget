import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../state/CartContext.jsx";
import { useAuth } from "../state/AuthContext.jsx";
import { formatMoney } from "../utils/money.js";
import { estimateShipping, estimateTax } from "../utils/order.js";
import { openToast } from "../components/ToastHost.jsx";
import { submitOrder } from "../services/orders.js";

const TRANSFER_SECONDS = 120;

function validate(form) {
  const errors = {};

  if (!form.fullName.trim()) errors.fullName = "Full name is required.";
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Valid email required.";
  }
  if (!form.phone.trim()) errors.phone = "Phone is required.";
  if (!form.address.trim()) errors.address = "Address is required.";
  if (!form.city.trim()) errors.city = "City is required.";
  if (!form.country.trim()) errors.country = "Country is required.";
  if (!form.payment) errors.payment = "Select a payment option.";

  if (form.payment === "card") {
    if (!form.cardName.trim()) errors.cardName = "Cardholder name is required.";
    if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g, ""))) {
      errors.cardNumber = "Enter a valid 16-digit card number.";
    }
    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) {
      errors.expiry = "Use MM/YY format.";
    }
    if (!/^\d{3,4}$/.test(form.cvv)) {
      errors.cvv = "Enter a valid CVV.";
    }
  }

  if (form.payment === "cod" && !form.codConfirm) {
    errors.codConfirm = "Please confirm cash on delivery.";
  }

  return errors;
}

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length < 3) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function formatTimer(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export default function Checkout() {
  const auth = useAuth();
  const nav = useNavigate();
  const { entries, subtotal, clear } = useCart();
  const empty = entries.length === 0;

  const shipping = useMemo(() => estimateShipping(subtotal), [subtotal]);
  const tax = useMemo(() => estimateTax(subtotal), [subtotal]);
  const codFee = useMemo(() => (subtotal > 0 ? 1500 : 0), [subtotal]);
  const transferRef = useMemo(() => `NG-${Date.now().toString().slice(-6)}`, []);
  const total = subtotal + shipping + tax;

  const [form, setForm] = useState({
    fullName: auth.profile?.fullName || auth.user?.displayName || "",
    email: auth.user?.email || auth.profile?.email || "",
    phone: auth.profile?.phone || "",
    address: "",
    city: "",
    country: "Nigeria",
    note: "",
    payment: "card",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    codConfirm: false,
  });

  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [transferTimeLeft, setTransferTimeLeft] = useState(TRANSFER_SECONDS);
  const [transferExpired, setTransferExpired] = useState(false);

  const errors = useMemo(() => validate(form), [form]);
  const isValid = Object.keys(errors).length === 0;
  const finalTotal = form.payment === "cod" ? total + codFee : total;

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      fullName: prev.fullName || auth.profile?.fullName || auth.user?.displayName || "",
      email: prev.email || auth.user?.email || auth.profile?.email || "",
      phone: prev.phone || auth.profile?.phone || "",
    }));
  }, [auth.profile, auth.user]);

  useEffect(() => {
    if (form.payment !== "transfer") return;

    setTransferTimeLeft(TRANSFER_SECONDS);
    setTransferExpired(false);

    const startedAt = Date.now();
    const timer = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAt) / 1000);
      const remaining = Math.max(TRANSFER_SECONDS - elapsed, 0);
      setTransferTimeLeft(remaining);

      if (remaining <= 0) {
        setTransferExpired(true);
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [form.payment]);

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function touch(key) {
    setTouched((prev) => ({ ...prev, [key]: true }));
  }

  async function onSubmit(e) {
    e.preventDefault();

    setTouched({
      fullName: true,
      email: true,
      phone: true,
      address: true,
      city: true,
      country: true,
      payment: true,
      cardName: true,
      cardNumber: true,
      expiry: true,
      cvv: true,
      codConfirm: true,
    });

    if (form.payment === "transfer" && transferExpired) {
      openToast("Transfer session expired. Please restart payment.");
      return;
    }

    if (!isValid) {
      openToast("Fix the highlighted fields");
      return;
    }

    setSubmitting(true);

    try {
      const order = await submitOrder({
        customer: {
          fullName: form.fullName.trim(),
          email: form.email.trim().toLowerCase(),
          phone: form.phone.trim(),
          address: form.address.trim(),
          city: form.city.trim(),
          country: form.country.trim(),
          note: form.note.trim(),
          uid: auth.user?.uid || null,
        },
        payment: {
          method: form.payment,
          amount: finalTotal,
          transferReference: form.payment === "transfer" ? transferRef : null,
          transferExpiresInSeconds: form.payment === "transfer" ? transferTimeLeft : null,
        },
        items: entries.map(({ item, qty }) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          qty,
          image: item.image,
        })),
        pricing: {
          subtotal,
          shipping,
          tax,
          codFee: form.payment === "cod" ? codFee : 0,
          total: finalTotal,
        },
      });

      clear();
      openToast("Order placed successfully.");
      nav("/success", {
        state: {
          name: form.fullName,
          total: finalTotal,
          orderId: order.orderId,
        },
      });
    } catch (err) {
      openToast(err?.message || "Unable to place order.");
    } finally {
      setSubmitting(false);
    }
  }

  if (empty) {
    return (
      <div className="page">
        <section className="section">
          <div className="empty">
            <div className="emptyTitle">Nothing to checkout</div>
            <div className="muted">Add products to your cart first.</div>
            <Link to="/shop" className="btn btnBig" style={{ marginTop: 14 }}>
              Go Shopping
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page">
      <section className="section">
        <div className="sectionHeader">
          <div>
            <div className="kicker">Checkout</div>
            <h1 className="h1">Finish your order</h1>
            <p className="sub">Enter delivery details and choose a payment option.</p>
          </div>
          <Link to="/cart" className="linkFancy">
            ← Back to cart
          </Link>
        </div>

        <div className="checkoutGrid">
          <form className="form" onSubmit={onSubmit}>
            <div className="formGrid">
              <Field label="Full Name" error={touched.fullName && errors.fullName}>
                <input
                  className="input"
                  value={form.fullName}
                  onBlur={() => touch("fullName")}
                  onChange={(e) => setField("fullName", e.target.value)}
                  placeholder="e.g. Onileyan Muheez"
                />
              </Field>

              <Field label="Email" error={touched.email && errors.email}>
                <input
                  className="input"
                  value={form.email}
                  onBlur={() => touch("email")}
                  onChange={(e) => setField("email", e.target.value)}
                  placeholder="you@example.com"
                />
              </Field>

              <Field label="Phone" error={touched.phone && errors.phone}>
                <input
                  className="input"
                  value={form.phone}
                  onBlur={() => touch("phone")}
                  onChange={(e) => setField("phone", e.target.value)}
                  placeholder="+234..."
                />
              </Field>

              <Field label="Country" error={touched.country && errors.country}>
                <input
                  className="input"
                  value={form.country}
                  onBlur={() => touch("country")}
                  onChange={(e) => setField("country", e.target.value)}
                  placeholder="Country"
                />
              </Field>

              <Field label="Address" error={touched.address && errors.address} wide>
                <input
                  className="input"
                  value={form.address}
                  onBlur={() => touch("address")}
                  onChange={(e) => setField("address", e.target.value)}
                  placeholder="Street, area, house number..."
                />
              </Field>

              <Field label="City" error={touched.city && errors.city}>
                <input
                  className="input"
                  value={form.city}
                  onBlur={() => touch("city")}
                  onChange={(e) => setField("city", e.target.value)}
                  placeholder="City"
                />
              </Field>

              <Field label="Delivery Note (optional)" wide>
                <textarea
                  className="input textarea"
                  value={form.note}
                  onChange={(e) => setField("note", e.target.value)}
                  placeholder="Any delivery instructions?"
                />
              </Field>
            </div>

            <div className="payBox">
              <div className="payTitle">Payment</div>

              <div className="payOptions">
                <label className={"radio " + (form.payment === "card" ? "radioActive" : "")}>
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={form.payment === "card"}
                    onChange={(e) => setField("payment", e.target.value)}
                    onBlur={() => touch("payment")}
                  />
                  <span>Card (demo)</span>
                  <span className="muted">Visa / Mastercard</span>
                </label>

                <label className={"radio " + (form.payment === "transfer" ? "radioActive" : "")}>
                  <input
                    type="radio"
                    name="payment"
                    value="transfer"
                    checked={form.payment === "transfer"}
                    onChange={(e) => setField("payment", e.target.value)}
                    onBlur={() => touch("payment")}
                  />
                  <span>Local Bank Transfer</span>
                  <span className="muted">2-minute reservation</span>
                </label>

                <label className={"radio " + (form.payment === "cod" ? "radioActive" : "")}>
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={form.payment === "cod"}
                    onChange={(e) => setField("payment", e.target.value)}
                    onBlur={() => touch("payment")}
                  />
                  <span>Cash on Delivery</span>
                  <span className="muted">Selected locations only</span>
                </label>
              </div>

              {touched.payment && errors.payment ? (
                <div className="err">{errors.payment}</div>
              ) : null}

              {form.payment === "card" ? (
                <div className="paymentPanel">
                  <div className="panelTitle">Enter Card Details</div>

                  <div className="formGrid compactFormGrid">
                    <Field label="Cardholder Name" error={touched.cardName && errors.cardName} wide>
                      <input
                        className="input"
                        value={form.cardName}
                        onBlur={() => touch("cardName")}
                        onChange={(e) => setField("cardName", e.target.value)}
                        placeholder="Name on card"
                      />
                    </Field>

                    <Field label="Card Number" error={touched.cardNumber && errors.cardNumber} wide>
                      <input
                        className="input"
                        value={form.cardNumber}
                        onBlur={() => touch("cardNumber")}
                        onChange={(e) => setField("cardNumber", formatCardNumber(e.target.value))}
                        placeholder="1234 5678 9012 3456"
                        inputMode="numeric"
                      />
                    </Field>

                    <Field label="Expiry Date" error={touched.expiry && errors.expiry}>
                      <input
                        className="input"
                        value={form.expiry}
                        onBlur={() => touch("expiry")}
                        onChange={(e) => setField("expiry", formatExpiry(e.target.value))}
                        placeholder="MM/YY"
                        inputMode="numeric"
                      />
                    </Field>

                    <Field label="CVV" error={touched.cvv && errors.cvv}>
                      <input
                        className="input"
                        value={form.cvv}
                        onBlur={() => touch("cvv")}
                        onChange={(e) =>
                          setField("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))
                        }
                        placeholder="123"
                        inputMode="numeric"
                      />
                    </Field>
                  </div>
                </div>
              ) : null}

              {form.payment === "transfer" ? (
                <div className="paymentPanel">
                  <div className="panelTopRow">
                    <div className="panelTitle">Complete Transfer Within</div>
                    <div
                      className={
                        "countdownBadge " + (transferTimeLeft <= 30 ? "countdownDanger" : "")
                      }
                    >
                      {formatTimer(transferTimeLeft)}
                    </div>
                  </div>

                  <div className="transferCard">
                    <div className="transferRow">
                      <span className="muted">Bank Name</span>
                      <strong>Access Bank</strong>
                    </div>
                    <div className="transferRow">
                      <span className="muted">Account Name</span>
                      <strong>Nova Gadgets Store</strong>
                    </div>
                    <div className="transferRow">
                      <span className="muted">Account Number</span>
                      <strong>1023345567</strong>
                    </div>
                    <div className="transferRow">
                      <span className="muted">Amount</span>
                      <strong>{formatMoney(total)}</strong>
                    </div>
                    <div className="transferRow">
                      <span className="muted">Reference</span>
                      <strong>{transferRef}</strong>
                    </div>
                  </div>

                  {transferExpired ? (
                    <div className="err">
                      Transfer window expired. Re-select bank transfer to generate a fresh session.
                    </div>
                  ) : (
                    <div className="muted small">
                      When the user places this order, it should be saved in Firestore under
                      <strong> orders</strong>.
                    </div>
                  )}
                </div>
              ) : null}

              {form.payment === "cod" ? (
                <div className="paymentPanel">
                  <div className="panelTitle">Cash on Delivery</div>

                  <div className="codBox">
                    <div className="codLine">
                      <span className="muted">Availability</span>
                      <strong>Lagos, Abuja, Ibadan only</strong>
                    </div>
                    <div className="codLine">
                      <span className="muted">Verification Call</span>
                      <strong>We may call before dispatch</strong>
                    </div>
                    <div className="codLine">
                      <span className="muted">Extra Fee</span>
                      <strong>{formatMoney(codFee)}</strong>
                    </div>
                  </div>

                  <label className="checkRow">
                    <input
                      type="checkbox"
                      checked={form.codConfirm}
                      onChange={(e) => setField("codConfirm", e.target.checked)}
                      onBlur={() => touch("codConfirm")}
                    />
                    <span>
                      I understand that cash on delivery is only available in selected locations
                      and may attract an extra fee.
                    </span>
                  </label>

                  {touched.codConfirm && errors.codConfirm ? (
                    <div className="err">{errors.codConfirm}</div>
                  ) : null}
                </div>
              ) : null}
            </div>

            <button
              className="btn btnBig"
              disabled={submitting || (form.payment === "transfer" && transferExpired)}
            >
              {submitting ? "Placing order..." : "Place Order"}
            </button>
          </form>

          <aside className="summary">
            <div className="summaryTitle">Your Items</div>

            <div className="summaryMiniList">
              {entries.map(({ item, qty }) => (
                <div className="miniLine" key={item.id}>
                  <img className="miniThumb" src={item.image} alt={item.name} />
                  <div className="miniInfo">
                    <div className="miniName">{item.name}</div>
                    <div className="muted small">
                      {qty} × {formatMoney(item.price)}
                    </div>
                  </div>
                  <div className="miniTotal">{formatMoney(qty * item.price)}</div>
                </div>
              ))}
            </div>

            <div className="summaryDivider" />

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

            {form.payment === "cod" ? (
              <div className="summaryRow">
                <span className="muted">COD Fee</span>
                <span>{formatMoney(codFee)}</span>
              </div>
            ) : null}

            <div className="summaryDivider" />

            <div className="summaryRow summaryTotal">
              <span>Total</span>
              <span>{formatMoney(finalTotal)}</span>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

function Field({ label, error, children, wide }) {
  return (
    <label className={"field " + (wide ? "fieldWide" : "")}>
      <span className="fieldLabel">{label}</span>
      {children}
      {error ? <span className="err">{error}</span> : null}
    </label>
  );
}