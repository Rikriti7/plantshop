import { useContext } from "react";
import { OrderContext } from "../context/OrderContext";
import { Link } from "react-router-dom";


function Order() {
  const { orders } = useContext(OrderContext);

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold mb-10">
        My Orders 📦
      </h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">

          <h2 className="text-2xl font-semibold mb-4">
            You haven't placed any orders yet.
          </h2>

          <p className="text-gray-500 mb-6">
            Your purchased plants will appear here.
          </p>

          <Link to="/shop"className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
            Start Shopping
          </Link>

        </div>
      ) : (
        <div className="space-y-8">

          {orders
            .slice()
            .reverse()
            .map((order) => (
              <div
                key={order.id}
                className="bg-white shadow-lg rounded-2xl p-6"
              >

                {/* Order Header */}
                <div className="flex flex-col md:flex-row justify-between gap-4 border-b pb-4 mb-6">

                  <div>
                    <h2 className="text-xl font-bold">
                      Order #{order.id}
                    </h2>

                    <p className="text-gray-500">
                      Date: {order.date}
                    </p>
                  </div>

                  <div>
                    <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">
                      {order.status}
                    </span>
                  </div>

                </div>

                {/* Products */}
                <div className="space-y-5">

                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-4"
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />

                      <div className="flex-1">

                        <h3 className="font-semibold text-lg">
                          {item.name}
                        </h3>

                        <p className="text-gray-500">
                          Quantity: {item.quantity}
                        </p>

                        <p className="text-green-600 font-semibold">
                          ${Number(item.price).toFixed(2)}
                        </p>

                      </div>

                      <p className="font-bold">
                        $
                        {(
                          Number(item.price) * item.quantity
                        ).toFixed(2)}
                      </p>

                    </div>
                  ))}

                </div>

                {/* Total */}
                <div className="border-t mt-6 pt-5 flex justify-between text-xl font-bold">

                  <span>
                    Total
                  </span>

                  <span className="text-green-600">
                    ${Number(order.total).toFixed(2)}
                  </span>

                </div>

              </div>
            ))}

        </div>
      )}

    </section>
  );
}

export default Order;