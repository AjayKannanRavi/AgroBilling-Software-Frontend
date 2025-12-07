import { useEffect, useState } from "react";
import { getCustomers, getPaymentsByCustomer } from "../api.js";

function PaymentsPage() {
  const [customers, setCustomers] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const loadCustomers = async () => {
      const res = await getCustomers();
      setCustomers(res.data);
    };
    loadCustomers();
  }, []);

const loadPayments = async (cid) => {
  const res = await getPaymentsByCustomer(cid);
  console.log("RAW payments response for", cid, ":", res.data); // should be an array
  setPayments(Array.isArray(res.data) ? res.data : []);
};


  const handleSelectCustomer = (e) => {
    const cid = e.target.value;
    setCustomerId(cid);
    setPayments([]);
    if (cid) {
      loadPayments(cid);
    }
  };

  return (
    <div className="page">
      <h2>Payments</h2>

      <div className="form-inline">
        <select value={customerId} onChange={handleSelectCustomer}>
          <option value="">Choose customer to view payments</option>
          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.phone})
            </option>
          ))}
        </select>
      </div>

      {customerId && payments.length === 0 && (
        <div style={{ marginTop: 12 }}>No payments found for this customer.</div>
      )}

      {payments.length > 0 && (
        <table className="table" style={{ marginTop: 16 }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Amount</th>
              <th>Mode</th>
              <th>Paid Date</th>
              <th>Bill ID</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.paidAmount}</td>
                <td>{p.mode}</td>
                <td>{p.paidDate}</td>
                <td>{p.bill?.id}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PaymentsPage;
