import { memo } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="bg-gray-50 pt-28 pb-24 px-6">

      <div className="max-w-7xl mx-auto">

        {/* ===== HEADER ===== */}
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-widest text-red-600 font-semibold">
            Get In Touch
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mt-4">
            Contact <span className="text-red-600">Murthy Industries</span>
          </h2>

          <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg">
            We are ready to support your industrial electrical requirements.
            Reach out for quotes, technical consultation or project discussions.
          </p>
        </div>

        {/* ===== CONTACT CARDS ===== */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">

          <div className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition text-center">
            <FaPhoneAlt className="text-red-600 text-3xl mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">Call Us</h4>
            <p className="text-gray-600">+91 98765 43210</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition text-center">
            <FaEnvelope className="text-red-600 text-3xl mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">Email</h4>
            <p className="text-gray-600">info@murthyindustries.com</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition text-center">
            <FaMapMarkerAlt className="text-red-600 text-3xl mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">Location</h4>
            <p className="text-gray-600">
              Hyderabad, Telangana, India
            </p>
          </div>

        </div>

        {/* ===== FORM + MAP SECTION ===== */}
        <div className="grid lg:grid-cols-2 gap-16">

          {/* ===== CONTACT FORM ===== */}
          <div className="bg-white p-10 rounded-2xl shadow-lg">

            <h3 className="text-2xl font-semibold text-slate-800 mb-8">
              Send Us a Message
            </h3>

            <form className="space-y-6">

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  rows="4"
                  placeholder="Write your requirement..."
                  className="w-full border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-600"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-red-600 text-white py-3 rounded-md font-semibold hover:bg-red-700 transition"
              >
                Submit Enquiry
              </button>

            </form>

          </div>

          {/* ===== GOOGLE MAP ===== */}
          <div className="rounded-2xl overflow-hidden shadow-lg">
           <iframe
  title="Murthy Industries Location"
  src="https://www.google.com/maps?q=Murthy+Industries+Pedagantyada+Visakhapatnam&output=embed"
  className="w-full h-full min-h-[500px]"
  loading="lazy"
></iframe>

          </div>

        </div>

        {/* ===== BOTTOM CTA ===== */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white rounded-2xl mt-20 p-12 text-center shadow-lg">
          <h3 className="text-3xl font-bold mb-4">
            Looking for Industrial Electrical Solutions?
          </h3>
          <p className="text-blue-200 mb-6">
            Our engineering team is ready to assist your project.
          </p>
          <button className="bg-red-600 px-8 py-3 rounded-md font-semibold hover:bg-red-700 transition">
            Request a Quote
          </button>
        </div>

      </div>

    </section>
  );
};

export default memo(Contact);
