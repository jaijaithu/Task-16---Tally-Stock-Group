import welcomeimg from "/welcomepageimg.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faUser,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import Authentication from "./Authentication";
import { useState } from "react";

export default function Welcome() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  return (
    <div className="bg-gray-50 font-sans overflow-hidden">
      <header className="bg-black bg-opacity-90 shadow-xl sticky top-0 z-50 backdrop-blur-sm">
        <div className="container mx-auto flex flex-wrap items-center justify-between px-6 py-3">
          <h1 className="text-2xl text-white font-bold flex items-center">
            <span className="bg-linear-to-b from-blue-400 to-blue-600 bg-clip-text text-transparent">
              TALLY REACT
            </span>
          </h1>
          <button
            className="lg:hidden text-white focus:outline-none"
            onClick={toggleMobileMenu}
          >
            <FontAwesomeIcon
              icon={mobileMenuOpen ? faTimes : faBars}
              className="text-xl"
            />
          </button>
          <nav className="hidden lg:flex gap-8 text-gray-300 items-center">
            <a
              href="#"
              className="hover:text-white font-medium transition-colors group"
            >
              Home
              <span className="block h-0.5 bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
            </a>
            <a
              href="#"
              className="hover:text-white font-medium transition-colors group"
            >
              Services
              <span className="block h-0.5 bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
            </a>
            <a
              href="#"
              className="hover:text-white font-medium transition-colors group"
            >
              Contact
              <span className="block h-0.5 bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
            </a>
          </nav>

          <div className="hidden lg:flex gap-4">
            <button
              onClick={() => setShowAuthModal(true)}
              className="bg-linear-to-b from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full px-6 py-2 font-medium transition-all shadow-lg hover:shadow-xl"
            >
              <FontAwesomeIcon icon={faUser} className="mr-2" />
              Login / Sign Up
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden bg-gray-900 w-full px-6 py-4 transition-all duration-300 ease-in-out">
            <nav className="flex flex-col space-y-4">
              {["Home", "Services", "Contact"].map(
                (link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-gray-300 hover:text-white font-medium transition-colors py-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link}
                  </a>
                )
              )}
              <button
                onClick={() => {
                  setShowAuthModal(true);
                  setMobileMenuOpen(false);
                }}
                className="bg-linear-to-b from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-full px-6 py-3 font-medium transition-all shadow-lg hover:shadow-xl w-full mt-4"
              >
                <FontAwesomeIcon icon={faUser} className="mr-2" />
                Login / Register
              </button>
            </nav>
          </div>
        )}
      </header>

      <div className="relative w-full overflow-hidden bg-black">
        <div className="absolute inset-0 bg-linear-to-b from-black/80 via-black/50 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent z-10"></div>
        
        <div className="flex justify-center items-center w-full h-[600px] md:h-[800px] overflow-hidden">
          <img
            src={welcomeimg}
            alt="Welcome Image"
            className="w-full h-full object-cover object-center transform scale-105 hover:scale-100 transition-transform duration-1000 ease-out"
          />
        </div>
        
        <div className="absolute inset-0 flex items-center z-20">
          <div className="container mx-auto px-6 text-white">
            <div className="max-w-2xl bg-black/40 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                <span className="text-blue-400 drop-shadow-lg">Experience</span> The Ultimate
                <br />
                <span className="bg-linear-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Tally Solution
                </span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200 font-light leading-relaxed">
                Streamline your accounting and business management with our powerful, 
                intuitive Tally solutions designed for modern enterprises.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-linear-to-b from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:-translate-y-1 shadow-2xl hover:shadow-2xl hover:shadow-blue-500/25">
                  Get Started
                  <FontAwesomeIcon icon={faUser} className="ml-2" />
                </button>
                <button className="bg-transparent border-2 border-white/80 hover:bg-white/10 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:-translate-y-1 backdrop-blur-sm">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="bg-linear-to-b from-gray-900 to-black text-white pt-20 pb-8 relative">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 relative">
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-all flex items-center group hover:translate-x-2"
                >
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-all flex items-center group hover:translate-x-2"
                >
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-all flex items-center group hover:translate-x-2"
                >
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-all flex items-center group hover:translate-x-2"
                >
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Working Hours</h4>
            <ul className="text-gray-400 space-y-3">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 shrink-0"></div>
                <div>
                  <span className="font-medium text-white">Monday - Friday:</span>
                  <span className="block">9:00 AM - 8:00 PM</span>
                </div>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 shrink-0"></div>
                <div>
                  <span className="font-medium text-white">Saturday:</span>
                  <span className="block">10:00 AM - 6:00 PM</span>
                </div>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 shrink-0"></div>
                <div>
                  <span className="font-medium text-white">Sunday:</span>
                  <span className="block">Closed</span>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Contact Us</h4>
            <ul className="text-gray-400 space-y-3">
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 shrink-0"></div>
                <span>123 Business District, Financial City, FC 12345</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 shrink-0"></div>
                <span>support@tallyreact.com</span>
              </li>
              <li className="flex items-start">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 shrink-0"></div>
                <span>+1 (555) 123-4567</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
          <p>&copy; 2025 Tally React. All rights reserved.</p>
        </div>
      </footer>
      {showAuthModal && <Authentication onClose={() => setShowAuthModal(false)} />}
    </div>
  );
}