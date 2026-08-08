import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import CartProvider from "./context/CartContext";
import WishlistProvider from "./context/WishlistContext";
import OrderProvider from "./context/OrderContext";
import AuthProvider from "./context/AuthContext";
import { Toaster } from "react-hot-toast";



ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartProvider>
      <WishlistProvider>
        <OrderProvider>
          <AuthProvider>
             <Toaster position="top-right" />
            <App />
          </AuthProvider>
        </OrderProvider>
      </WishlistProvider>
    </CartProvider>
  </React.StrictMode>
);