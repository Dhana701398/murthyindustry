import { memo } from "react";
import {
  FaBolt,
  FaCogs,
  FaTools,
  FaProjectDiagram,
  FaShieldAlt,
  FaIndustry,
} from "react-icons/fa";

const Services = () => {
  return (
    <section className="bg-gray-50 py-28 px-6 min-h-screen" id="services">
      <div className="max-w-7xl mx-auto">

        {/* ===== Header ===== */}
        <div className="text-center mb-24">
          <p className="text-sm uppercase tracking-widest text-red-600 font-semibold">
            What We Offer
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-slate-800">
            Our <span className="text-red-600">Services</span>
          </h2>

          <div className="w-24 h-1 bg-red-600 mx-auto mt-6 mb-6 transition-all duration-500 hover:w-40"></div>

          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Comprehensive electrical panel manufacturing and engineering
            solutions tailored for industrial and commercial sectors.
          </p>
        </div>

        {/* ===== Banner ===== */}
        <div className="mb-24 relative rounded-3xl overflow-hidden shadow-xl group">
          <img
            src="https://i.pinimg.com/originals/9e/52/ec/9e52ec82e832a99c17e9416ec7e0817d.jpg"
            alt="Electrical Manufacturing"
            className="w-full h-[420px] object-cover transition duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex items-center">
            <div className="px-10 md:px-16 text-white max-w-2xl">
              <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                Advanced Electrical Engineering Solutions
              </h3>
              <p className="mt-4 text-gray-200">
                Precision manufacturing with safety, durability and performance excellence.
              </p>
            </div>
          </div>
        </div>

        {/* ===== Services Grid ===== */}
        <div className="grid md:grid-cols-3 gap-12">

          {/* --- STYLE 1 (Animated Slide Cards) --- */}
 <div className="bg-white p-10 rounded-2xl shadow-lg border-t-4 border-red-600 transition duration-500 hover:shadow-2xl hover:-translate-y-2">
            <FaBolt className="text-red-600 text-4xl mb-6" />
            <h3 className="text-xl font-semibold mb-4">
              LT & HT Panel Manufacturing
            </h3>
            <p className="text-gray-600">
              High-performance engineering solutions ensuring reliability and safety.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="bg-white p-10 rounded-2xl shadow-lg border-t-4 border-red-600 transition duration-500 hover:shadow-2xl hover:-translate-y-2">
            <FaProjectDiagram className="text-red-600 text-4xl mb-6" />
            <h3 className="text-xl font-semibold mb-4">
              Control & Distribution Panels
            </h3>
            <p className="text-gray-600">
              Custom-built power distribution systems for industrial automation.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="bg-white p-10 rounded-2xl shadow-lg border-t-4 border-red-600 transition duration-500 hover:shadow-2xl hover:-translate-y-2">
            <FaIndustry className="text-red-600 text-4xl mb-6" />
            <h3 className="text-xl font-semibold mb-4">
              Industrial Automation Solutions
            </h3>
            <p className="text-gray-600">
              Advanced automation systems with safety and efficiency.
            </p>
          </div>

          {/* --- STYLE 2 (Top Border Highlight Cards) --- */}

          <div className="bg-white p-10 rounded-2xl shadow-lg border-t-4 border-red-600 transition duration-500 hover:shadow-2xl hover:-translate-y-2">
            <FaCogs className="text-red-600 text-4xl mb-6" />
            <h3 className="text-xl font-semibold mb-4">
              Panel Design & Engineering
            </h3>
            <p className="text-gray-600">
              Custom engineering designs compliant with industry standards.
            </p>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-lg border-t-4 border-red-600 transition duration-500 hover:shadow-2xl hover:-translate-y-2">
            <FaTools className="text-red-600 text-4xl mb-6" />
            <h3 className="text-xl font-semibold mb-4">
              Installation & Commissioning
            </h3>
            <p className="text-gray-600">
              Professional installation and commissioning services.
            </p>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-lg border-t-4 border-red-600 transition duration-500 hover:shadow-2xl hover:-translate-y-2">
            <FaShieldAlt className="text-red-600 text-4xl mb-6" />
            <h3 className="text-xl font-semibold mb-4">
              Maintenance & Support
            </h3>
            <p className="text-gray-600">
              Long-term maintenance ensuring operational excellence.
            </p>
          </div>

        </div>

        {/* ===== CTA ===== */}
        <div className="mt-28 bg-gradient-to-r from-red-600 to-red-800 rounded-3xl p-14 text-center text-white shadow-2xl transition duration-500 hover:shadow-red-400/40">
          <h3 className="text-3xl md:text-4xl font-bold mb-6">
            Looking for Custom Electrical Solutions?
          </h3>
          <p className="mb-8 text-lg text-gray-100">
            Partner with Murthy Industries for reliable, safe and high-performance panel systems.
          </p>
          <button className="bg-white text-red-700 px-8 py-3 rounded-md font-semibold hover:bg-gray-200 transition duration-300 hover:scale-105">
            Contact Our Team
          </button>
        </div>

      </div>
    </section>
  );
};

export default memo(Services);
