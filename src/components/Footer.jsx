import { FaFacebook, FaInstagram, FaLeaf, FaTwitter } from "react-icons/fa";


function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">

        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <FaLeaf className="text-green-500" />
            Plant Paradise
          </h2>

          <p className="text-gray-400 mt-4">
            Bringing nature into every home with healthy and beautiful plants.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-3">Quick Links</h3>

          <ul className="space-y-2 text-gray-400">
            <li>Home</li>
            <li>Shop</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-3">Customer Care</h3>

          <ul className="space-y-2 text-gray-400">
            <li>FAQs</li>
            <li>Shipping</li>
            <li>Returns</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-3">Follow Us</h3>

          <div className="flex gap-4 text-2xl mt-4">
            <FaFacebook />
            <FaInstagram />
            <FaTwitter />
          </div>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
        © 2026 Plant Paradise. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;