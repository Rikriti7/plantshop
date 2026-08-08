function Newsletter() {
  return (
    <section className="bg-green-600 py-20 mt-20">
      <div className="max-w-4xl mx-auto text-center px-6">
        <h2 className="text-4xl font-bold text-white mb-4">
          Join Our Newsletter
        </h2>

        <p className="text-green-100 mb-8">
          Subscribe to receive plant care tips, special offers, and new arrivals.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-3 rounded-lg w-full sm:w-96 outline-none"
          />

          <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;