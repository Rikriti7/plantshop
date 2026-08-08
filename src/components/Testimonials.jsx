
import { FaStar } from "react-icons/fa";

import review1 from "../assets/images/review1.jpg";
import review2 from "../assets/images/review2.jpg";
import review3 from "../assets/images/review3.jpg";

const reviews = [
  {
    id: 1,
    name: "Emma Wilson",
    image: review2,
    review:
      "The plants arrived healthy and beautiful. I love how fresh they look in my home!",
  },
  {
    id: 2,
    name: "James Brown",
    image: review1,
    review:
      "Amazing quality and fast delivery. I will definitely order again.",
  },
  {
    id: 3,
    name: "Sophia Lee",
    image: review3,
    review:
      "Excellent customer service and the plants were packed perfectly.",
  },
];

function Testimonials() {
  return (
    <section className="max-w-7xl mx-auto py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-12">
        What Our Customers Say
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((item) => (
          <div
            key={item.id}
            className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl transition"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 rounded-full mx-auto mb-4"
            />

            <h3 className="text-xl font-semibold">{item.name}</h3>

            <div className="flex justify-center gap-1 my-3">
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
              <FaStar className="text-yellow-500" />
            </div>

            <p className="text-gray-600">{item.review}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;