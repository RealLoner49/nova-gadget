import React, { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../state/AuthContext.jsx";
import { openToast } from "../components/ToastHost.jsx";
import Icon from "../components/Icon.jsx";

function validEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || "").trim());
}

function friendlyError(err) {
  const msg = String(err?.message || "");

  if (msg.includes("auth/email-already-in-use")) return "This email already has an account.";
  if (msg.includes("auth/invalid-credential")) return "Invalid email or password.";
  if (msg.includes("auth/user-not-found")) return "No account found for this email.";
  if (msg.includes("auth/wrong-password")) return "Invalid email or password.";
  if (msg.includes("auth/invalid-email")) return "Please enter a valid email.";
  if (msg.includes("auth/weak-password")) return "Password should be at least 6 characters.";

  return msg || "Something went wrong.";
}

export default function Login() {
  const auth = useAuth();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get("redirect")
    ? decodeURIComponent(params.get("redirect"))
    : "/checkout";

  const [mode, setMode] = useState("login");
  const [busy, setBusy] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const [touched, setTouched] = useState({});

  const errors = useMemo(() => {
    const e = {};
    if (mode === "register" && !form.fullName.trim()) e.fullName = "Full name is required.";
    if (!validEmail(form.email)) e.email = "Valid email is required.";
    if (!form.password || form.password.length < 6) e.password = "Password must be at least 6 characters.";
    return e;
  }, [form, mode]);

  const isValid = Object.keys(errors).length === 0;

  function setField(k, v) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  function touch(k) {
    setTouched((prev) => ({ ...prev, [k]: true }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setTouched({ fullName: true, email: true, password: true });

    if (!isValid) {
      openToast("Fix the highlighted fields");
      return;
    }

    setBusy(true);

    try {
      if (mode === "login") {
        await auth.login(form.email, form.password);
        openToast("Welcome back");
      } else {
        await auth.signup({
          fullName: form.fullName,
          email: form.email,
          password: form.password,
        });
        openToast("Account created");
      }

      nav(redirect || "/checkout", { replace: true });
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
            <h1 className="h1">{mode === "login" ? "Log in" : "Create account"}</h1>
            <p className="sub">
              {mode === "login"
                ? "Log in to continue to checkout, track orders, and keep your cart synced."
                : "Create an account to continue to checkout and save your details."}
            </p>

            <div className="authPerks">
              <div className="miniCard">
                <div className="miniIcon"><Icon name="cart" aria-hidden="true" /></div>
                <div>
                  <div className="miniTitle">Continue checkout</div>
                  <div className="muted">You’ll be redirected automatically.</div>
                </div>
              </div>
              <div className="miniCard">
                <div className="miniIcon"><Icon name="moon" aria-hidden="true" /></div>
                <div>
                  <div className="miniTitle">Theme ready</div>
                  <div className="muted">Dark/light mode stays with you.</div>
                </div>
              </div>
            </div>

            <div className="authSwitch">
              {mode === "login" ? (
                <button className="btn btnGhost" onClick={() => setMode("register")} type="button">
                  New here? Create account
                </button>
              ) : (
                <button className="btn btnGhost" onClick={() => setMode("login")} type="button">
                  Already have an account? Log in
                </button>
              )}
              <Link className="linkFancy" to="/shop">← Back to shop</Link>
            </div>
          </div>

          <form className="form authForm" onSubmit={onSubmit}>
            <div className="authTop">
              <div className="pill pillGlow">
                {redirect.includes("checkout") ? "Checkout protected" : "Secure area"}
              </div>
              <div className="muted small">Firebase Auth</div>
            </div>

            <div className="formGrid">
              {mode === "register" ? (
                <Field label="Full Name" error={touched.fullName && errors.fullName}>
                  <input
                    className="input"
                    value={form.fullName}
                    onBlur={() => touch("fullName")}
                    onChange={(e) => setField("fullName", e.target.value)}
                    placeholder="e.g. Onileyan Muheez"
                  />
                </Field>
              ) : null}

              <Field label="Email" error={touched.email && errors.email} wide={mode === "login"}>
                <input
                  className="input"
                  value={form.email}
                  onBlur={() => touch("email")}
                  onChange={(e) => setField("email", e.target.value)}
                  placeholder="you@example.com"
                />
              </Field>

              <Field label="Password" error={touched.password && errors.password} wide>
                <input
                  className="input"
                  type="password"
                  value={form.password}
                  onBlur={() => touch("password")}
                  onChange={(e) => setField("password", e.target.value)}
                  placeholder="Minimum 6 characters"
                />
              </Field>
            </div>

            <button className="btn btnBig" disabled={busy}>
              {busy
                ? mode === "login"
                  ? "Logging in..."
                  : "Creating..."
                : mode === "login"
                  ? "Log in & Continue"
                  : "Create account & Continue"}
            </button>

            <div className="authLinksRow">
              <Link className="linkFancy" to="/forgot-password">Forgot password?</Link>
              <span className="muted small">Your account is now connected to Firebase.</span>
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