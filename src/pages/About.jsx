function About() {
  return (
    <section className="max-w-6xl mx-auto py-20 px-6">
      <h1 className="text-5xl font-bold text-center text-green-700">
        About Plant Paradise
      </h1>

      <p className="text-lg text-gray-600 mt-8 text-center max-w-3xl mx-auto">
        Plant Paradise is your one-stop destination for beautiful indoor and
        outdoor plants. We believe every home deserves a touch of nature.
      </p>

      <div className="grid md:grid-cols-2 gap-10 mt-16">
        <div className="bg-green-50 p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4">🌿 Our Mission</h2>
          <p className="text-gray-600">
            To provide healthy, affordable plants while encouraging people to
            create greener and happier living spaces.
          </p>
        </div>

        <div className="bg-green-50 p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4">🌎 Our Vision</h2>
          <p className="text-gray-600">
            To become the most trusted online plant store and inspire people to
            bring nature into their homes.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;