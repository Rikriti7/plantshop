import CategoryCard from "../components/CategoryCard";
import Hero from "../components/Hero";

import outdoor from "../assets/images/outdoor.jpg";
import indoor from "../assets/images/indoor.jpg";
import succulent from "../assets/images/succulent.jpg";
import flower from "../assets/images/flower.jpg";
import herb from "../assets/images/herb.jpg";
import port from "../assets/images/port.jpg";

import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import FeaturedProducts from "../components/FeaturedProducts";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* ================= SHOP BY CATEGORY ================= */}
      <section className="max-w-7xl mx-auto py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-4">
          Shop By Category
        </h2>

        <p className="text-center text-gray-600 mb-12">
          Explore our collection of plants and gardening essentials.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <CategoryCard
            image={indoor}
            title="Indoor Plants"
          />

          <CategoryCard
            image={outdoor}
            title="Outdoor Plants"
          />

          <CategoryCard
            image={succulent}
            title="Succulents"
          />

          <CategoryCard
            image={flower}
            title="Flowering Plants"
          />

          <CategoryCard
            image={herb}
            title="Herbs"
          />

          <CategoryCard
            image={port}
            title="Pots & Planters"
          />
        </div>
      </section>

      {/* ================= FEATURED PRODUCTS ================= */}
      <FeaturedProducts />
       <br/>
       <br>
       </br>
      {/* ================= WHY CHOOSE US ================= */}
      <WhyChooseUs />
     <br />
     <br/>
      {/* ================= TESTIMONIALS ================= */}
      <Testimonials />
       <br/>
       <br/>

      {/* ================= NEWSLETTER ================= */}
      <Newsletter />
 <br/>
 <br/>
      <Footer />
    </>
  );
}

export default Home;