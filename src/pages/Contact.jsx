function Contact() {
  return (
    <section className="max-w-5xl mx-auto py-20 px-6">
      <h1 className="text-5xl font-bold text-center text-green-700">
        Contact Us
      </h1>

      <form className="mt-12 bg-white shadow-xl rounded-xl p-8 space-y-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded-lg"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 rounded-lg"
        />

        <textarea
          rows="5"
          placeholder="Your Message"
          className="w-full border p-3 rounded-lg"
        ></textarea>

        <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700">
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;