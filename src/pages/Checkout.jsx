import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { OrderContext } from "../context/OrderContext";
import formatPrice from "../utils/formatPrice";

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const { addOrder } = useContext(OrderContext);

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    payment: "Cash on Delivery",
  });

  // Calculate total
  const totalPrice = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  // Handle input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Place order
  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      return;
    }

    const newOrder = {
      id: `ORD-${Date.now()}`,
      date: new Date().toLocaleDateString(),
      status: "Processing",

      customer: {
        name: form.name,
        email: form.email,
        phone: form.phone,
        city: form.city,
        address: form.address,
      },

      payment: form.payment,

      total: totalPrice,

      // Save actual products
      products: cart.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        price: Number(item.price),
        quantity: item.quantity,
      })),
    };

    addOrder(newOrder);

    // Empty cart after order
    clearCart();

    // Go to success page
    navigate("/order-success");
  };

  // Empty cart
  if (cart.length === 0) {
    return (
      <section className="max-w-7xl mx-auto py-20 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mb-8">
          Add some plants before going to checkout.
        </p>

        <Link
          to="/shop"
          className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto py-16 px-6">

      {/* Page Title */}
      <h1 className="text-4xl font-bold text-center mb-12">
        Checkout
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        {/* ================= CUSTOMER INFORMATION ================= */}
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-xl p-8"
        >
          <h2 className="text-2xl font-bold mb-6">
            Delivery Information
          </h2>

          {/* Name */}
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            required
            className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email Address"
            required
            className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Phone */}
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            required
            className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* City */}
          <input
            type="text"
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="City"
            required
            className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* Address */}
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Delivery Address"
            required
            rows="4"
            className="w-full border border-gray-300 p-3 rounded-lg mb-6 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          {/* ================= PAYMENT ================= */}
          <h2 className="text-xl font-bold mb-4">
            Payment Method
          </h2>

          <label className="flex items-center gap-3 mb-4">
            <input
              type="radio"
              name="payment"
              value="Cash on Delivery"
              checked={form.payment === "Cash on Delivery"}
              onChange={handleChange}
            />

            <span>Cash on Delivery</span>
          </label>

          <label className="flex items-center gap-3 mb-4">
            <input
              type="radio"
              name="payment"
              value="eSewa"
              checked={form.payment === "eSewa"}
              onChange={handleChange}
            />

            <span>eSewa</span>
          </label>

          <label className="flex items-center gap-3">
            <input
              type="radio"
              name="payment"
              value="Khalti"
              checked={form.payment === "Khalti"}
              onChange={handleChange}
            />

            <span>Khalti</span>
          </label>

          {/* Place Order */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg mt-8 hover:bg-green-700 transition"
          >
            Place Order
          </button>
        </form>

        {/* ================= ORDER SUMMARY ================= */}
        <div className="bg-gray-100 rounded-xl p-8 h-fit">

          <h2 className="text-2xl font-bold mb-6">
            Your Order
          </h2>

          <div className="space-y-5">

            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-4"
              >

                {/* Product */}
                <div className="flex items-center gap-4">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />

                  <div>
                    <h3 className="font-semibold">
                      {item.name}
                    </h3>

                    <p className="text-gray-500 text-sm">
                      Qty: {item.quantity}
                    </p>

                    <p className="text-gray-500 text-sm">
                      {formatPrice(Number(item.price))}
                    </p>
                  </div>

                </div>

                {/* Product Total */}
                <p className="font-semibold">
                  {formatPrice(
                    Number(item.price) * item.quantity
                  )}
                </p>

              </div>
            ))}

          </div>

          <hr className="my-6" />

          {/* Subtotal */}
          <div className="flex justify-between mb-3">
            <span>Subtotal</span>

            <span>
              {formatPrice(totalPrice)}
            </span>
          </div>

          {/* Delivery */}
          <div className="flex justify-between mb-3">
            <span>Delivery</span>

            <span className="text-green-600">
              Free
            </span>
          </div>

          <hr className="my-5" />

          {/* Total */}
          <div className="flex justify-between text-2xl font-bold">
            <span>Total</span>

            <span className="text-green-600">
             {formatPrice(totalPrice)}
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Checkout;