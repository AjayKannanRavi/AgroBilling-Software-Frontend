import { Routes, Route, Link, useNavigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage.jsx";
import CustomersPage from "./pages/CustomersPage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import BillsPage from "./pages/BillsPage.jsx";
import PaymentsPage from "./pages/PaymentsPage.jsx";

function App() {
  const navigate = useNavigate();
  const token = localStorage.getItem("jwt_token");

  const handleLogout = () => {
    localStorage.removeItem("jwt_token");
    navigate("/login");
  };

  return (
    <div>
      <nav className="navbar">
        <div>
          <Link to="/customers" className="nav-link">Customers</Link>
          <Link to="/products" className="nav-link">Products</Link>
          <Link to="/bills" className="nav-link">Bills</Link>
          <Link to="/payments" className="nav-link">Payments</Link>
        </div>
        <div>
          {token ? (
            <button onClick={handleLogout} className="nav-button">
              Logout
            </button>
          ) : (
            <Link to="/login" className="nav-link">Login</Link>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/bills" element={<BillsPage />} />
        <Route path="/payments" element={<PaymentsPage />} />
        <Route path="*" element={<LoginPage />} />
      </Routes>
    </div>
  );
}

export default App;
