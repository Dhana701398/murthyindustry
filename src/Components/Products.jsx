import { memo } from "react";
import { FaArrowRight } from "react-icons/fa";

const Products = () => {
  return (
    <div className="pt-24 bg-gray-50  min-h-screen" id="products">

      <section className="bg-blue-950 text-white py-28">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-extrabold mb-6">
            Our <span className="text-red-500">Products</span>
          </h1>
          <p className="text-blue-200 text-xl leading-relaxed ">
            High-performance Electrical Panel Boards and Power Distribution <br />
            Systems designed for industrial excellence.
          </p>
        </div>
      </section>


      
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">

            <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Motor Control Center (MCC)
              </h3>
              <p className="text-gray-600 mb-6">
                Reliable motor control panels designed for safe
                industrial motor operations and automation systems.
              </p>
              <button className="flex items-center gap-2 text-red-600 font-semibold">
                Enquire Now <FaArrowRight />
              </button>
            </div>

           
            <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Power Distribution Panels
              </h3>
              <p className="text-gray-600 mb-6">
                Engineered LT panels ensuring efficient power
                distribution and system protection.
              </p>
              <button className="flex items-center gap-2 text-red-600 font-semibold">
                Enquire Now <FaArrowRight />
              </button>
            </div>

            
            <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                AMF / ATS Panels
              </h3>
              <p className="text-gray-600 mb-6">
                Automatic mains failure panels for seamless
                power switching and uninterrupted supply.
              </p>
              <button className="flex items-center gap-2 text-red-600 font-semibold">
                Enquire Now <FaArrowRight />
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                APFC Panels
              </h3>
              <p className="text-gray-600 mb-6">
                Automatic power factor correction panels
                to optimize electrical efficiency.
              </p>
              <button className="flex items-center gap-2 text-red-600 font-semibold">
                Enquire Now <FaArrowRight />
              </button>
            </div>

          
            <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Bus Duct Systems
              </h3>
              <p className="text-gray-600 mb-6">
                Safe and compact bus duct systems for
                structured industrial power flow.
              </p>
              <button className="flex items-center gap-2 text-red-600 font-semibold">
                Enquire Now <FaArrowRight />
              </button>
            </div>

            <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition p-8">
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                Metering & Wiring Solutions
              </h3>
              <p className="text-gray-600 mb-6">
                Durable wiring systems and metering
                panels designed for industrial accuracy.
              </p>
              <button className="flex items-center gap-2 text-red-600 font-semibold">
                Enquire Now <FaArrowRight />
              </button>
            </div>

          </div>
        </div>
      </section>


      
      <section className="bg-blue-900 text-white py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">
          Need Custom Electrical Solutions?
        </h2>
        <p className="text-blue-200 mb-8">
          Contact Murthy Industries for tailored panel manufacturing services.
        </p>
        <button className="bg-red-600 px-8 py-3 rounded-md font-semibold hover:bg-red-700 transition">
          Get a Quote
        </button>
      </section>

    </div>
  );
};

export default memo(Products);
