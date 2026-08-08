import { Link } from "react-router-dom";


function OrderSuccess() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6">

      <div className="text-center">

        {/* Success Icon */}
        <div className="text-6xl mb-6">
          🎉
        </div>

        <h1 className="text-4xl font-bold mb-4">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-600 mb-8">
          Thank you for shopping with PlantShop 🌿
        </p>

        <div className="flex justify-center gap-4 flex-wrap">

          <Link
            to="/orders"
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            View My Orders
          </Link>

          <Link
            to="/shop"
            className="border border-green-600 text-green-600 px-6 py-3 rounded-lg hover:bg-green-50"
          >
            Continue Shopping
          </Link>

        </div>

      </div>

    </section>
  );
}

export default OrderSuccess;