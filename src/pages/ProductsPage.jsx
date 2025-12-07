import { useEffect, useState } from "react";
import { getProducts, createProduct } from "../api.js";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    brand: "",
    category: "",
    batchNo: "",
    stockQty: 0,
    sellingPrice: 0,
    purchasePrice: 0,
    gstPercent: 0,
  });
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const res = await getProducts();
      setProducts(res.data);
    } catch {
      setError("Failed to load products");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const numericFields = ["stockQty", "sellingPrice", "purchasePrice", "gstPercent"];
    setForm({
      ...form,
      [name]: numericFields.includes(name) ? Number(value) : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await createProduct(form);
      setForm({
        name: "",
        brand: "",
        category: "",
        batchNo: "",
        stockQty: 0,
        sellingPrice: 0,
        purchasePrice: 0,
        gstPercent: 0,
      });
      load();
    } catch {
      setError("Failed to create product");
    }
  };

  return (
    <div className="page">
      <h2>Products</h2>

      <form onSubmit={handleSubmit} className="form-grid">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="brand"
          placeholder="Brand"
          value={form.brand}
          onChange={handleChange}
        />
        <input
          name="category"
          placeholder="Category"
          value={form.category}
          onChange={handleChange}
        />
        <input
          name="batchNo"
          placeholder="Batch No"
          value={form.batchNo}
          onChange={handleChange}
        />
        <input
          name="stockQty"
          type="number"
          placeholder="Stock Qty"
          value={form.stockQty}
          onChange={handleChange}
        />
        <input
          name="sellingPrice"
          type="number"
          placeholder="Selling Price"
          value={form.sellingPrice}
          onChange={handleChange}
        />
        <input
          name="purchasePrice"
          type="number"
          placeholder="Purchase Price"
          value={form.purchasePrice}
          onChange={handleChange}
        />
        <input
          name="gstPercent"
          type="number"
          placeholder="GST %"
          value={form.gstPercent}
          onChange={handleChange}
        />
        <button type="submit">Add</button>
      </form>

      {error && <div className="error">{error}</div>}

      <table className="table">
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Brand</th><th>Stock</th><th>Selling</th><th>GST%</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.brand}</td>
              <td>{p.stockQty}</td>
              <td>{p.sellingPrice}</td>
              <td>{p.gstPercent}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductsPage;
