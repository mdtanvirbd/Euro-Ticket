import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { GiCommercialAirplane } from "react-icons/gi";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };
  
  return (
    <div className="sticky top-0 z-50 shadow-md">
      <div className="flex items-center justify-between p-3 bg-gray-100">
        <p className="font-small">info@euroticket.com</p>
        <ul className="flex gap-4 space-x-4">
          <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors"><FaFacebook /></a></li>
          <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors"><FaXTwitter /></a></li>
          <li><a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition-colors"><FaYoutube /></a></li>
          <li><a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="hover:text-green-500 transition-colors"><FaWhatsapp /></a></li>
        </ul>
      </div>
      <hr />
      <div className="flex justify-between items-center bg-white py-4 px-6">
        <Link to="/" className="flex items-center">
          <GiCommercialAirplane className="text-5xl text-blue-600" />
          <span className="ml-2 text-xl font-bold text-blue-800">EuroTicket</span>
        </Link>
        
        {/* Mobile menu button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="p-2">
            {menuOpen ? <HiX className="text-2xl" /> : <HiMenu className="text-2xl" />}
          </button>
        </div>
        
        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-8">
          <li>
            <NavLink 
              to="/" 
              className={({isActive}) => 
                isActive ? "text-blue-600 font-medium" : "hover:text-blue-600 transition-colors"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/about" 
              className={({isActive}) => 
                isActive ? "text-blue-600 font-medium" : "hover:text-blue-600 transition-colors"
              }
            >
              Visa
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/services" 
              className={({isActive}) => 
                isActive ? "text-blue-600 font-medium" : "hover:text-blue-600 transition-colors"
              }
            >
              Air Ticket
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/tour-package" 
              className={({isActive}) => 
                isActive ? "text-blue-600 font-medium" : "hover:text-blue-600 transition-colors"
              }
            >
              Tour Package
            </NavLink>
          </li>
        </ul>
      </div>
      
      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white py-4 px-6 shadow-md">
          <ul className="flex flex-col gap-4">
            <li>
              <NavLink 
                to="/" 
                onClick={toggleMenu}
                className={({isActive}) => 
                  isActive ? "text-blue-600 font-medium block py-2" : "hover:text-blue-600 transition-colors block py-2"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/about" 
                onClick={toggleMenu}
                className={({isActive}) => 
                  isActive ? "text-blue-600 font-medium block py-2" : "hover:text-blue-600 transition-colors block py-2"
                }
              >
                Visa
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/services" 
                onClick={toggleMenu}
                className={({isActive}) => 
                  isActive ? "text-blue-600 font-medium block py-2" : "hover:text-blue-600 transition-colors block py-2"
                }
              >
                Air Ticket
              </NavLink>
            </li>
            <li>
              <NavLink 
                to="/tour-package" 
                onClick={toggleMenu}
                className={({isActive}) => 
                  isActive ? "text-blue-600 font-medium block py-2" : "hover:text-blue-600 transition-colors block py-2"
                }
              >
                Tour Package
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </div>
  )
}

export default Navbar