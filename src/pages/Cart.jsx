
import { Link } from "react-router-dom";
import { FaTrash } from "react-icons/fa";
import useCart from "../hooks/useCart";


function Cart() {
const {
  cart,
  clearCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} = useCart();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <section className="max-w-6xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-bold mb-10">
        Shopping Cart 🛒
      </h1>

      {cart.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-500 mb-6">
            Your cart is empty.
          </p>

          <Link
            to="/shop"
            className="bg-green-600 text-white px-6 py-3 rounded-lg"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          {/* Cart Products */}
          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white shadow-lg rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-5"
              >
                {/* Product */}
                <div className="flex items-center gap-5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />

                  <div>
                    <h2 className="text-xl font-bold">
                      {item.name}
                    </h2>

                    <p className="text-green-600 font-semibold">
                      ${item.price}
                    </p>
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="bg-gray-200 w-9 h-9 rounded-lg text-xl"
                  >
                    −
                  </button>

                  <span className="font-bold text-lg">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="bg-green-600 text-white w-9 h-9 rounded-lg text-xl"
                  >
                    +
                  </button>
                </div>

                {/* Item Total */}
                <p className="font-bold text-lg">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                {/* Remove */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="mt-10 bg-gray-100 rounded-xl p-6 max-w-md ml-auto">
            <h2 className="text-2xl font-bold mb-5">
              Order Summary
            </h2>

            <div className="flex justify-between mb-3">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between mb-5">
              <span>Delivery</span>
              <span>Free</span>
            </div>

            <hr className="mb-5" />

            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span className="text-green-600">
                ${totalPrice.toFixed(2)}
              </span>
            </div>

           <Link
  to="/checkout"
  className="block text-center bg-green-600 text-white py-3 rounded-lg mt-6 hover:bg-green-700"
>
  Proceed to Checkout
</Link>
          </div>
        </>
      )}
    </section>
  );
}

export default Cart;