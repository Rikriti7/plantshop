import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaStar } from "react-icons/fa";
import { WishlistContext } from "../context/WishlistContext";
import formatPrice from "../utils/formatPrice";


function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  const { addToWishlist, isInWishlist } =
  useContext(WishlistContext);
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300">

      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover"
        />
      </Link>

      <div className="p-5">
        <Link to={`/product/${product.id}`}>
          <h2 className="text-xl font-bold hover:text-green-600">
            {product.name}
          </h2>
        </Link>

        <div className="flex items-center justify-between mt-3">
          <span className="text-green-600 font-bold text-lg">
            {formatPrice(product.price)}
          </span>

          <span className="flex items-center gap-1">
            <FaStar className="text-yellow-500" />
            {product.rating}
          </span>
        </div>

        <div className="flex justify-between items-center mt-5">
          <button className="bg-red-100 p-3 rounded-full">
  <button
  onClick={() => addToWishlist(product)}
  className="bg-red-100 p-3 rounded-full hover:bg-red-200"
>
  <FaHeart
    className={
      isInWishlist(product.id)
        ? "text-red-500"
        : "text-gray-500"
    }
  />
</button>       
          </button>
        
          <button
            onClick={() => addToCart(product)}
            className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <FaShoppingCart />
            Add
          </button>
        </div>
        <Link
  to={`/product/${product.id}`}
  className="text-green-600 hover:underline"
>
  View Details
</Link>
      </div>
    </div>
  );
}

export default ProductCard;