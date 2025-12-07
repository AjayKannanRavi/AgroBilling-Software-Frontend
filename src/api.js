import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8081",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const login = (username, password) =>
  API.post("/api/auth/login", { username, password });

// Customers
export const getCustomers = () => API.get("/api/customers");
export const createCustomer = (customer) => API.post("/api/customers", customer);

// Products
export const getProducts = () => API.get("/api/products");
export const createProduct = (product) => API.post("/api/products", product);

// Bills
export const createBill = (bill) => API.post("/api/bills", bill);
export const downloadBillPdf = (billId) =>
  window.open(`http://localhost:8081/api/bills/${billId}/pdf`, "_blank");

// Payments
export const createPayment = (payment) => API.post("/api/payments", payment);
export const getPaymentsByCustomer = (customerId) =>
  API.get(`/api/payments/customer/${customerId}`);
