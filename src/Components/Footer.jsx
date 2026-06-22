import { memo } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-950 to-blue-900 text-white pt-20 pb-8">

      <div className="max-w-7xl mx-auto px-6">

        {/* ===== TOP FOOTER GRID ===== */}
        <div className="grid md:grid-cols-4 gap-12 mb-16">

          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
              Murthy <span className="text-red-500">Industries</span>
            </h2>

            <p className="text-blue-200 text-sm leading-relaxed">
              Leading Electrical Panel Board Manufacturers delivering
              reliable and high-performance industrial electrical solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>

            <ul className="space-y-2 text-blue-200 text-sm">
              <li><a href="#home" className="hover:text-red-400 transition">Home</a></li>
              <li><a href="#about" className="hover:text-red-400 transition">About</a></li>
              <li><a href="#services" className="hover:text-red-400 transition">Services</a></li>
              <li><a href="#products" className="hover:text-red-400 transition">Products</a></li>
              <li><a href="#contact" className="hover:text-red-400 transition">Contact</a></li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Our Services</h4>

            <ul className="space-y-2 text-blue-200 text-sm">
              <li>LT & HT Panels</li>
              <li>Control Panels</li>
              <li>Power Distribution</li>
              <li>Industrial Automation</li>
              <li>Maintenance & Support</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>

            <div className="space-y-4 text-blue-200 text-sm">

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-red-500" />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-red-500" />
                <span>info@murthyindustries.com</span>
              </div>

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-red-500" />
                <span>Hyderabad, Telangana, India</span>
              </div>

            </div>
          </div>

        </div>

        {/* ===== BOTTOM SECTION ===== */}
        <div className="border-t border-blue-800 pt-6 text-center text-sm text-blue-300 space-y-2">

          <p>
            © {new Date().getFullYear()} Murthy Industries. All Rights Reserved.
          </p>

          <p>
            Website Developed by{" "}
            <span className="text-red-500 font-semibold hover:underline cursor-pointer transition">
              Trignosys
            </span>
          </p>

        </div>

      </div>

    </footer>
  );
};

export default memo(Footer);
