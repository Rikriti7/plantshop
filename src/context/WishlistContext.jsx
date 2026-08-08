import { createContext, useEffect, useState } from "react";


export const WishlistContext = createContext();

function WishlistProvider({ children }) {
  // Load wishlist from localStorage
  const [wishlist, setWishlist] = useState(() => {
    const savedWishlist = localStorage.getItem("wishlist");

    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });

  // Save wishlist whenever it changes
  useEffect(() => {
    localStorage.setItem(
      "wishlist",
      JSON.stringify(wishlist)
    );
  }, [wishlist]);

  // Add product to wishlist
  const addToWishlist = (product) => {
    const alreadyExists = wishlist.some(
      (item) => item.id === product.id
    );

    if (!alreadyExists) {
      setWishlist([
        ...wishlist,
        product,
      ]);
    }
  };

  // Remove product
  const removeFromWishlist = (id) => {
    setWishlist(
      wishlist.filter(
        (item) => item.id !== id
      )
    );
  };

  // Check if product is in wishlist
  const isInWishlist = (id) => {
    return wishlist.some(
      (item) => item.id === id
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export default WishlistProvider;