function Wishlist() {
  return (
    <section className="max-w-6xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-bold mb-8">
        My Wishlist ❤️
      </h1>

      <div className="bg-white shadow-lg rounded-xl p-8 text-center">
        <p className="text-gray-600 text-lg">
          Your wishlist is empty.
        </p>
      </div>
    </section>
  );
}

export default Wishlist;