import { useContext } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";

import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* ================= LOGO ================= */}
        <Link
          to="/"
          className="text-2xl font-bold text-green-600"
        >
          PlantShop 🌿
        </Link>

        {/* ================= NAVIGATION ================= */}
        <div className="hidden md:flex items-center gap-8">

          {/* HOME */}
          <Link
            to="/"
            className="hover:text-green-600"
          >
            Home
          </Link>

          {/* SHOP */}
          <Link
            to="/shop"
            className="hover:text-green-600"
          >
            Shop
          </Link>

          {/* ================= CATEGORIES ================= */}
          <div className="relative group">

            <button
              type="button"
              className="flex items-center gap-1 hover:text-green-600"
            >
              Categories
              <span className="text-xs">▼</span>
            </button>

            {/* Category Dropdown */}
            <div className="absolute left-0 top-full pt-2 hidden group-hover:block z-50">

              <div className="bg-white border border-gray-100 shadow-lg rounded-lg w-52 overflow-hidden">

                {/* Indoor */}
                <Link
                  to="/shop?category=Indoor"
                  className="block px-4 py-3 hover:bg-green-50 hover:text-green-600"
                >
                  🌿 Indoor Plants
                </Link>

                {/* Outdoor */}
                <Link
                  to="/shop?category=Outdoor"
                  className="block px-4 py-3 hover:bg-green-50 hover:text-green-600"
                >
                  🌳 Outdoor Plants
                </Link>

                {/* Succulents */}
                <Link
                  to="/shop?category=Succulents"
                  className="block px-4 py-3 hover:bg-green-50 hover:text-green-600"
                >
                  🌵 Succulents
                </Link>

                {/* Flowering */}
                <Link
                  to="/shop?category=Flowering"
                  className="block px-4 py-3 hover:bg-green-50 hover:text-green-600"
                >
                  🌸 Flowering Plants
                </Link>

                {/* Herbs */}
                <Link
                  to="/shop?category=Herbs"
                  className="block px-4 py-3 hover:bg-green-50 hover:text-green-600"
                >
                  🌱 Herbs
                </Link>

                {/* Pots */}
                <Link
                  to="/shop?category=Pots"
                  className="block px-4 py-3 hover:bg-green-50 hover:text-green-600"
                >
                  🪴 Pots & Planters
                </Link>

              </div>
            </div>
          </div>

          {/* ABOUT */}
          <Link
            to="/about"
            className="hover:text-green-600"
          >
            About
          </Link>

          {/* CONTACT */}
          <Link
            to="/contact"
            className="hover:text-green-600"
          >
            Contact
          </Link>

          {/* ORDERS */}
          <Link
            to="/orders"
            className="hover:text-green-600"
          >
            Orders
          </Link>

        </div>

        {/* ================= RIGHT SIDE ICONS ================= */}
        <div className="flex items-center gap-5">

          {/* WISHLIST */}
          <Link
            to="/wishlist"
            className="relative"
          >
            <FaHeart className="text-xl hover:text-red-500" />

            {wishlist.length > 0 && (
              <span className="absolute -top-3 -right-3 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* CART */}
          <Link
            to="/cart"
            className="relative"
          >
            <FaShoppingCart className="text-xl hover:text-green-600" />

            {cart.length > 0 && (
              <span className="absolute -top-3 -right-3 bg-green-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </Link>

          {/* USER */}
          {user ? (
            <>
              <Link to="/profile">
                <FaUser className="text-xl hover:text-green-600" />
              </Link>

              <button
                onClick={logout}
                className="text-sm font-semibold text-red-500 hover:text-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">
              <FaUser className="text-xl hover:text-green-600" />
            </Link>
          )}

        </div>

      </div>
    </nav>
  );
}

export default Navbar;