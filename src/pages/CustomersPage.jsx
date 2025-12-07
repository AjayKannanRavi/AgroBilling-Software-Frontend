import { useEffect, useState } from "react";
import { getCustomers, createCustomer } from "../api.js";

function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    aadhaar: "",
  });
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const res = await getCustomers();
      setCustomers(res.data);
    } catch {
      setError("Failed to load customers");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createCustomer(form);
      setForm({ name: "", phone: "", address: "", aadhaar: "" });
      load();
    } catch {
      setError("Failed to create customer");
    }
  };

  return (
    <div className="page">
      <h2>Customers</h2>

      <form onSubmit={handleSubmit} className="form-inline">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />
        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />
        <input
          name="aadhaar"
          placeholder="Aadhaar"
          value={form.aadhaar}
          onChange={handleChange}
        />
        <button type="submit">Add</button>
      </form>

      {error && <div className="error">{error}</div>}

      <table className="table">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Phone</th><th>Outstanding</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.phone}</td>
              <td>{c.outstandingBalance ?? 0}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CustomersPage;
