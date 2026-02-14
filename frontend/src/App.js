import React from 'react';
// import ProductScreen from "./screens/ProductScreen";
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Navbar from './components/Navbar';
// import ProductDetails from "./pages/ProductDetails";
import ProductDetails from "./components/ProductDetails";
import Checkout from "./pages/Checkout";
import PlaceOrder from "./pages/PlaceOrder";
import OrderDetails from "./pages/OrderDetails";
import MyOrders from "./pages/MyOrders";
import AdminProductList from "./screens/AdminProductList.jsx";
import AdminCreateProduct from "./screens/AdminCreateProduct";
import AdminEditProduct from "./screens/AdminEditProduct";
import AdminOrderList from "./screens/AdminOrderList";
import PaymentScreen from "./screens/PaymentScreen";


function App(){
  return (
    <>
      <Navbar />
      <div style={{ padding: '1rem' }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/placeorder" element={<PlaceOrder />} />
        <Route path="/order/:id" element={<OrderDetails />} />
        <Route path="/myorders" element={<MyOrders />} />
        <Route path="/admin/products" element={<AdminProductList />} />
        <Route path="/admin/product/create" element={<AdminCreateProduct />} />
        <Route path="/admin/product/:id/edit" element={<AdminEditProduct />}/>
        <Route path="/admin/orders" element={<AdminOrderList />} />
        <Route path="/payment" element={<PaymentScreen />} />

      </Routes>

      </div>
    </>
  );
}

export default App;
