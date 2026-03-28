import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";
import { openToast } from "../components/ToastHost.jsx";
import Icon from "../components/Icon.jsx";

function validEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim());
}

function friendlyError(err) {
  const msg = String(err?.message || "");

  if (msg.includes("auth/invalid-email")) return "Please enter a valid email.";
  if (msg.includes("auth/user-not-found")) return "No account found for that email.";

  return msg || "Unable to send reset email.";
}

export default function ForgotPassword() {
  const auth = useAuth();
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState({});

  const errors = useMemo(() => {
    const e = {};
    if (!validEmail(email)) e.email = "Enter a valid email.";
    return e;
  }, [email]);

  async function request(e) {
    e.preventDefault();
    setTouched({ email: true });

    if (!validEmail(email)) {
      openToast("Enter a valid email");
      return;
    }

    setBusy(true);

    try {
      await auth.forgotPassword(email);
      openToast("Password reset email sent. Check your inbox.");
    } catch (err) {
      openToast(friendlyError(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="page">
      <section className="section">
        <div className="authShell">
          <div className="authLeft">
            <div className="kicker">Account</div>
            <h1 className="h1">Forgot password</h1>
            <p className="sub">
              Enter your email and Firebase will send you a password reset link.
            </p>

            <div className="authPerks">
              <div className="miniCard">
                <div className="miniIcon"><Icon name="lock" aria-hidden="true" /></div>
                <div>
                  <div className="miniTitle">Secure recovery</div>
                  <div className="muted">The reset link is sent to the email address on the account.</div>
                </div>
              </div>
              <div className="miniCard">
                <div className="miniIcon"><Icon name="bolt" aria-hidden="true" /></div>
                <div>
                  <div className="miniTitle">Fast reset</div>
                  <div className="muted">Open the email, set a new password, and come back to log in.</div>
                </div>
              </div>
            </div>

            <div className="authSwitch">
              <Link className="linkFancy" to="/login">← Back to login</Link>
              <Link className="linkFancy" to="/shop">Shop</Link>
            </div>
          </div>

          <form className="form authForm" onSubmit={request}>
            <div className="authTop">
              <div className="pill pillGlow">Reset password</div>
              <div className="muted small">Firebase email reset</div>
            </div>

            <div className="formGrid">
              <Field label="Email" error={touched.email && errors.email} wide>
                <input
                  className="input"
                  value={email}
                  onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </Field>
            </div>

            <button className="btn btnBig" disabled={busy}>
              {busy ? "Sending..." : "Send reset email"}
            </button>

            <div className="muted small">
              Check spam too if the email takes a minute to arrive.
            </div>
          </form>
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