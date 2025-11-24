import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import ProductsPage from "./features/products/ProductsPage";
import OrdersPage from "./features/orders/OrdersPage";
import NewOrderPage from "./features/orders/NewOrderPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/products" replace />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="orders/new" element={<NewOrderPage />} />
      </Route>
    </Routes>
  );
}

export default App;
