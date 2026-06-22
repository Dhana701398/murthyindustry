import { memo } from "react";
import { FaIndustry, FaShieldAlt, FaUsers, FaBolt } from "react-icons/fa";

const About = () => {
  return (
    <section className="bg-gray-50 py-28 px-6 " id="about">

      <div className="max-w-7xl mx-auto">

  
        <div className="text-center mb-20">
          <p className="text-sm uppercase tracking-widest text-red-600 font-semibold">
            Since 2008 • Trusted Industrial Partner
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mt-4">
            About <span className="text-red-600">Murthy Industries</span>
          </h2>

          <div className="w-24 h-1 bg-red-600 mx-auto mt-6 mb-6 transition-all duration-500 hover:w-40"></div>

          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Delivering reliable and high-performance electrical panel solutions 
            for industrial, commercial and infrastructure projects.
          </p>
        </div>


        {/* ===== Main Content ===== */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image Section */}
          <div className="relative  transition duration-500 hover:-translate-y-2">

            {/* Glow Background */}
            <div className="absolute  rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-500"></div>

            <img
              src="https://www.scpindia.com/java/1.jpg"
              alt="Electrical Panel Manufacturing"
              className="relative rounded-3xl shadow-2xl w-full h-[420px] object-cover"
            />
          </div>


         
          <div className="transition duration-700  hover:translate-x-1">

            <h3 className="text-3xl font-semibold text-slate-800 mb-4">
              Engineering Excellence with Precision
            </h3>

            <div className="w-20 h-[3px] bg-red-600 mb-6"></div>

            <p className="text-gray-600 mb-6 leading-relaxed">
              Murthy Industries specializes in designing and manufacturing 
              LT & HT electrical panels with strict adherence to safety 
              and industry standards.
            </p>

            <p className="text-gray-600 mb-8 leading-relaxed">
              Our experienced engineering team ensures durability, 
              performance and customized power distribution systems 
              tailored to client requirements.
            </p>

            <button className="bg-red-600 text-white px-6 py-3 rounded-md hover:bg-red-700 hover:shadow-lg transition duration-300">
              Know More
            </button>

          </div>

        </div>


        <div className="grid md:grid-cols-4 gap-8 mt-24">

          <div className="bg-white p-8 rounded-xl shadow transition duration-300 hover:-translate-y-2 hover:shadow-xl text-center">
            <FaIndustry className="text-red-600 text-3xl mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">Manufacturing</h4>
            <p className="text-gray-600 text-sm">
              Advanced fabrication and panel assembly systems.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow transition duration-300 hover:-translate-y-2 hover:shadow-xl text-center">
            <FaShieldAlt className="text-red-600 text-3xl mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">Quality Assurance</h4>
            <p className="text-gray-600 text-sm">
              Strict testing and compliance with safety standards.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow transition duration-300 hover:-translate-y-2 hover:shadow-xl text-center">
            <FaUsers className="text-red-600 text-3xl mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">Expert Team</h4>
            <p className="text-gray-600 text-sm">
              Skilled engineers delivering precision solutions.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow transition duration-300 hover:-translate-y-2 hover:shadow-xl text-center">
            <FaBolt className="text-red-600 text-3xl mx-auto mb-4" />
            <h4 className="font-semibold text-lg mb-2">Reliable Systems</h4>
            <p className="text-gray-600 text-sm">
              High-performance and dependable electrical panels.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default memo(About);
