import { useEffect, useState } from "react";
import {
  getCustomers,
  getProducts,
  createBill,
  downloadBillPdf,
} from "../api.js";

function BillsPage() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);

  const [customerId, setCustomerId] = useState("");
  const [productId, setProductId] = useState("");
  const [qty, setQty] = useState(1);
  const [paymentMode, setPaymentMode] = useState("CASH");
  const [paidAmount, setPaidAmount] = useState("");

  const [lastBill, setLastBill] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [cRes, pRes] = await Promise.all([
          getCustomers(),
          getProducts(),
        ]);
        setCustomers(cRes.data);
        setProducts(pRes.data);
      } catch {
        setError("Failed to load customers/products");
      }
    };
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLastBill(null);

    if (!customerId || !productId || qty <= 0) {
      setError("Select customer, product and valid quantity");
      return;
    }

    try {
     const billBody = {
  customerId: Number(customerId),
  paymentMode,
  paidAmount: paidAmount ? Number(paidAmount) : 0,
  shopName: "Vitteno Agro Store",
  shopAddress: "Your Shop Address",
  shopGst: "07ABCDE1234F1Z5",
  items: [
    {
      productId: Number(productId),
      qty: Number(qty),
    },
  ],
};



      const res = await createBill(billBody);
      setLastBill(res.data);
      setMessage(
        `Bill created. ID: ${res.data.id}, Bill No: ${res.data.billNo}`
      );
    } catch (e2) {
      const msg =
        e2.response?.data?.error ||
        e2.response?.data ||
        "Failed to create bill";
      setError(String(msg));
    }
  };

  const handleOpenPdf = () => {
    if (lastBill?.id) {
      downloadBillPdf(lastBill.id);
    }
  };

  return (
    <div className="page">
      <h2>Create Bill</h2>

      <form onSubmit={handleSubmit} className="form-grid">
        <select
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
        >
          <option value="">Select customer</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.phone})
            </option>
          ))}
        </select>

        <select
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
        >
          <option value="">Select product</option>
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} (stock {p.stockQty})
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          placeholder="Qty"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />

        <select
          value={paymentMode}
          onChange={(e) => setPaymentMode(e.target.value)}
        >
          <option value="CASH">CASH</option>
          <option value="UPI">UPI</option>
          <option value="CARD">CARD</option>
          <option value="CREDIT">CREDIT</option>
        </select>

        <input
          type="number"
          min="0"
          placeholder="Paid amount"
          value={paidAmount}
          onChange={(e) => setPaidAmount(e.target.value)}
        />

        <button type="submit">Create Bill</button>
      </form>

      {error && <div className="error">{error}</div>}
      {message && <div style={{ marginTop: 8 }}>{message}</div>}

      {lastBill && (
        <div style={{ marginTop: 10 }}>
          <button onClick={handleOpenPdf}>Open PDF for Bill #{lastBill.id}</button>
        </div>
      )}
    </div>
  );
}

export default BillsPage;
