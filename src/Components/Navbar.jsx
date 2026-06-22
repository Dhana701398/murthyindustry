import { memo } from "react";
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { useState,useEffect} from "react";

const Navbar = () => {
  const [active, setActive] = useState("");

  useEffect(() => {

    const handleScroll = () => {

    const sections = document.querySelectorAll("section");
    const scrollY = window.scrollY;

    sections.forEach((section) => {

      const top = section.offsetTop - 150;
      const height = section.offsetHeight;
      const id= section.getAttribute("id");

      if(scrollY >= top && scrollY < top + height) {
        setActive(id);
      }
     
    });
  };
   window.addEventListener("scroll", handleScroll);

   return () => {
    window.removeEventListener("scroll",handleScroll);
   };

},[]);

const linkStyle = (name) =>
  active === name
? "text-red-500 font-bold border-b-2 border-red-500"
: "text-gray-700 hover:text-red-600";

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-white shadow-sm">

      
      <div className="bg-blue-900 text-white text-sm">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">

          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2 hover:text-red-300 transition">
              <FaPhoneAlt className="text-red-400 text-xs" />
              <span>+91 98765 43210</span>
            </div>

            <div className="flex items-center gap-2 hover:text-red-300 transition">
              <FaEnvelope className="text-red-400 text-xs" />
              <span>info@murthyindustries.com</span>
            </div>
          </div>

          <span className="hidden md:block text-xs tracking-wide text-blue-200">
            ISO Certified Electrical Panel Manufacturer
          </span>

        </div>
      </div>

    
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold tracking-wide text-blue-900">
          Murthy <span className="text-red-600">Industries</span>
        </h1>
       
        <ul className="hidden md:flex gap-10 text-gray-700 font-medium text-[15px]">

         <li>
  <a href="#home" className={`${linkStyle("home")} hover:text-red-600 transition`}>
    Home
  </a>
</li>

<li>
  <a href="#about" className={`${linkStyle("about")} hover:text-red-600 transition`}>
    About
  </a>
</li>

<li>
  <a href="#services" className={`${linkStyle("services")} hover:text-red-600 transition`}>
    Services
  </a>
</li>

<li>
  <a href="#products" className={`${linkStyle("products")} hover:text-red-600 transition`}>
    Products
  </a>
</li>

<li>
  <a href="#contact" className={`${linkStyle("contact")} hover:text-red-600 transition`}>
    Contact
  </a>
</li>

        </ul>

      </div>

    </header>
  
  );
};

export default memo(Navbar);

  