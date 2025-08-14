import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Import local images from assets folder
import bgImage1 from '../assets/images/ali-maah-zyOeEm4NsPM-unsplash.jpg';
import bgImage2 from '../assets/images/ammie-ngo-vcu-OZBxxRk-unsplash.jpg';
import bgImage3 from '../assets/images/yannis-papanastasopoulos-whLWBRF1S2Y-unsplash.jpg';

// Use the imported local images
const bgImages = [bgImage1, bgImage2, bgImage3];

const countries = [
  { value: "", label: "Please select a country" },
  { value: "australia", label: "AUSTRALIA" },
  { value: "brazil", label: "BRAZIL" },
  { value: "cambodia", label: "CAMBODIA" },
  { value: "canada", label: "CANADA" },
  { value: "china", label: "CHINA" },
  { value: "dubai", label: "DUBAI (UAE)" },
  { value: "egypt", label: "EGYPT" },
  { value: "europe", label: "EUROPE 29 COUNTRIES" },
  { value: "india", label: "INDIA" },
  { value: "japan", label: "JAPAN" },
  { value: "malaysia", label: "MALAYSIA" },
  { value: "usa", label: "UNITED STATES" }
];

const Banner = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedCountry, setSelectedCountry] = useState("");

  // Image slider effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === bgImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000); // Change image every 5 seconds
    
    return () => clearInterval(interval);
  }, []);

  const navigate = useNavigate();
  
  const handleCountryChange = (e) => {
    setSelectedCountry(e.target.value);
    if (e.target.value) {
      // Navigate to the country-specific visa page
      navigate(`/visa/${e.target.value}`);
    }
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Images with Fade Animation */}
      {bgImages.map((img, index) => (
        <div 
          key={index}
          className={`absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}
      
      
      
      {/* Content Container */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-white">
        <div className="max-w-4xl mx-auto text-center">
          {/* Hero Text */}
          <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
            Get Your Visa <span className="text-blue-400">Faster</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 animate-fade-in-delay max-w-2xl mx-auto">
            EuroTicket is your trusted visa and travel management partner. 
            We're committed to providing exceptional service every step of the way.
          </p>
          
          {/* Country Selector */}
          <div className="w-full max-w-md mx-auto mt-8 animate-fade-in-delay-2 flex flex-col items-center">
            <label htmlFor="country-select" className="block text-lg font-medium mb-2">
              Select a country to get visa information
            </label>
            <select
              id="country-select"
              value={selectedCountry}
              onChange={handleCountryChange}
              className="w-200 p-4 text-gray-800 bg-white rounded-lg border-0 focus:ring-2 focus:ring-blue-600 text-lg"
            >
              {countries.map((country, index) => (
                <option key={index} value={country.value}>
                  {country.label}
                </option>
              ))}
            </select>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
