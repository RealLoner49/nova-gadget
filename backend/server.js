const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const nodemailer = require("nodemailer");
const admin = require("firebase-admin");
const path = require("path");

dotenv.config();

function generateOrderNumber() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const h = String(now.getHours()).padStart(2, "0");
  const min = String(now.getMinutes()).padStart(2, "0");
  const s = String(now.getSeconds()).padStart(2, "0");
  const rand = Math.floor(100 + Math.random() * 900);
  return `NG-${y}${m}${d}-${h}${min}${s}-${rand}`;
}

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);

app.use(express.json());

const serviceAccountPath = path.resolve(process.env.SERVICE_ACCOUNT_PATH || "./service-account.json");

if (!admin.apps.length) {
  const serviceAccount = require(serviceAccountPath);

  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

const db = admin.firestore();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

app.get("/", (req, res) => {
  res.json({ ok: true, message: "Backend is running" });
});

app.post("/api/orders", async (req, res) => {
  try {
    const payload = req.body;

    if (!payload || !Array.isArray(payload.items) || payload.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty." });
    }

    const orderData = {
      customer: {
        fullName: payload.customer?.fullName || "",
        email: payload.customer?.email || "",
        phone: payload.customer?.phone || "",
        address: payload.customer?.address || "",
        city: payload.customer?.city || "",
        country: payload.customer?.country || "Nigeria",
        note: payload.customer?.note || "",
        uid: payload.customer?.uid || null,
      },
      payment: {
        method: payload.payment?.method || "card",
        amount: Number(payload.payment?.amount || 0),
        transferReference: payload.payment?.transferReference || null,
        transferExpiresInSeconds: payload.payment?.transferExpiresInSeconds || null,
      },
      items: payload.items.map((item) => ({
        id: item.id,
        name: item.name,
        price: Number(item.price || 0),
        qty: Number(item.qty || 1),
        image: item.image || "",
      })),
      pricing: {
        subtotal: Number(payload.pricing?.subtotal || 0),
        shipping: Number(payload.pricing?.shipping || 0),
        tax: Number(payload.pricing?.tax || 0),
        codFee: Number(payload.pricing?.codFee || 0),
        total: Number(payload.pricing?.total || 0),
      },
      status: "pending",
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    };

    const docRef = await db.collection("orders").add(orderData);

    const itemsHtml = orderData.items
      .map(
        (item) => `
          <tr>
            <td style="padding:8px; border:1px solid #ddd;">${item.name}</td>
            <td style="padding:8px; border:1px solid #ddd;">${item.qty}</td>
            <td style="padding:8px; border:1px solid #ddd;">₦${item.price.toLocaleString()}</td>
          </tr>
        `
      )
      .join("");

    const html = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h2>New Order Received</h2>
        <p><strong>Order ID:</strong> ${docRef.id}</p>

        <h3>Customer Details</h3>
        <p><strong>Name:</strong> ${orderData.customer.fullName}</p>
        <p><strong>Email:</strong> ${orderData.customer.email}</p>
        <p><strong>Phone:</strong> ${orderData.customer.phone}</p>
        <p><strong>Address:</strong> ${orderData.customer.address}</p>
        <p><strong>City:</strong> ${orderData.customer.city}</p>
        <p><strong>Country:</strong> ${orderData.customer.country}</p>
        <p><strong>Note:</strong> ${orderData.customer.note || "None"}</p>

        <h3>Order Items</h3>
        <table style="border-collapse: collapse; width: 100%;">
          <thead>
            <tr>
              <th style="padding:8px; border:1px solid #ddd; text-align:left;">Product</th>
              <th style="padding:8px; border:1px solid #ddd; text-align:left;">Qty</th>
              <th style="padding:8px; border:1px solid #ddd; text-align:left;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>

        <h3>Payment</h3>
        <p><strong>Method:</strong> ${orderData.payment.method}</p>
        <p><strong>Total:</strong> ₦${orderData.pricing.total.toLocaleString()}</p>

        <h3>Pricing Summary</h3>
        <p><strong>Subtotal:</strong> ₦${orderData.pricing.subtotal.toLocaleString()}</p>
        <p><strong>Shipping:</strong> ₦${orderData.pricing.shipping.toLocaleString()}</p>
        <p><strong>Tax:</strong> ₦${orderData.pricing.tax.toLocaleString()}</p>
        <p><strong>COD Fee:</strong> ₦${orderData.pricing.codFee.toLocaleString()}</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"Nova Gadgets" <${process.env.GMAIL_USER}>`,
      to: process.env.STORE_OWNER_EMAIL,
      subject: `New Order - ${docRef.id}`,
      html,
    });

    return res.status(201).json({
      success: true,
      orderId: docRef.id,
    });
  } catch (error) {
    console.error("Order error:", error);
    return res.status(500).json({
      message: error.message || "Failed to process order.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});