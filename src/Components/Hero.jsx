import { memo, useState, useEffect } from "react";

const Hero = () => {

  const images = [
    "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg",
    "https://images.pexels.com/photos/257736/pexels-photo-257736.jpeg",
       "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=2400&auto=format&fit=crop",

  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex items-center overflow-hidden " id="home">

     
      <img
        src={images[index]}
        alt="Electrical Panel Board"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#0F172A]/85 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-white">

        <div className="max-w-xl">

          <span className="inline-block text-sm uppercase tracking-widest text-orange-400 mb-4">
            ISO Certified Manufacturing Unit
          </span>

          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-4">
            Murthy Industries
          </h1>

          <h2 className="text-xl md:text-2xl font-semibold text-gray-200 mb-6">
            Electrical Panel Board Manufacturers
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-10">
            Specializing in Electrical Control Panels, Metering Wires,
            and Industrial Electrical Solutions with guaranteed safety,
            precision, and long-term reliability.
          </p>

          <div className="flex flex-wrap gap-5">
            <button className="bg-orange-500 px-8 py-3 rounded-md font-semibold hover:bg-orange-600 transition">
              Contact Us
            </button>

            <button className="border border-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-[#0F172A] transition">
              View Products
            </button>
          </div>

        </div>

      </div>

    </section>
  );
};

export default memo(Hero);
