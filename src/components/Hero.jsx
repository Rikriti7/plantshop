import hero from "../assets/images/hero.jpg";

function Hero() {
  return (
    <section className="bg-green-50">
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col-reverse md:flex-row items-center gap-10">

        {/* Left Side */}
        <div className="md:w-1/2">
          <p className="text-green-600 font-semibold text-lg">
            🌿 Welcome to Plant Paradise
          </p>

          <h1 className="text-5xl font-bold text-gray-800 mt-4 leading-tight">
            Bring Nature <br />
            Into Your Home
          </h1>

          <p className="text-gray-600 mt-6 text-lg">
            Discover beautiful indoor plants, outdoor plants, pots,
            and gardening essentials to make your home greener.
          </p>

          <button className="mt-8 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg transition">
            Shop Now
          </button>
        </div>

        {/* Right Side */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={hero}
            alt="Plant"
            className="w-full max-w-md rounded-3xl shadow-xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;