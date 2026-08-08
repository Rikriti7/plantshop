

import { useParams } from "react-router-dom";
import { useContext } from "react";
import plants from "../data/plants";
import { CartContext } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const product = plants.find((item) => item.id === Number(id));

  if (!product) {
    return <h2 className="text-center mt-20">Product Not Found</h2>;
  }

  return (
    <section className="max-w-6xl mx-auto py-20 px-6">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full rounded-2xl shadow-lg"
        />

        <div>
          <h1 className="text-5xl font-bold mb-4">
            {product.name}
          </h1>

          <p className="text-2xl text-green-600 font-bold mb-4">
            ${product.price}
          </p>

          <p className="text-gray-600 mb-6">
            Bring nature indoors with this beautiful plant. It is easy to care
            for, improves air quality, and adds a fresh look to your home.
          </p>

          <button
            onClick={() => addToCart(product)}
            className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;