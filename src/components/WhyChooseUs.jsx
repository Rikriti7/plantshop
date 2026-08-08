import {  FaTruck, FaCreditCard, FaLeaf, FaGlobe } from "react-icons/fa";

function WhyChooseUs() {
  const features = [
    {
      icon: <FaTruck className="text-4xl text-green-600" />,
      title: "Fast Delivery",
      description: "Quick and safe delivery to your doorstep.",
    },
    {
      icon: <FaLeaf className="text-4xl text-green-600" />,
      title: "Healthy Plants",
      description: "Fresh and carefully selected plants.",
    },
    {
      icon: <FaCreditCard className="text-4xl text-green-600" />,
      title: "Secure Payment",
      description: "100% secure and trusted payment methods.",
    },
    {
      icon: <FaGlobe className="text-4xl text-green-600" />,
      title: "Eco Friendly",
      description: "Supporting a greener and healthier planet.",
    },
  ];

  return (
    <section className="bg-green-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Why Choose Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-2xl transition"
            >
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;