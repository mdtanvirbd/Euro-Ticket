import React from 'react';
import { MdAirplaneTicket, MdCardTravel, MdHotel, MdSupportAgent, MdOutlineVpnKey, MdOutlineDocumentScanner } from "react-icons/md";

const Services = () => {
  const serviceItems = [
    {
      icon: <MdOutlineVpnKey className='text-6xl' />,
      title: "Visa Services",
      description: "Expert assistance with visa applications for over 100 countries worldwide. We handle tourist, business, student, and work visas."
    },
    {
      icon: <MdAirplaneTicket className='text-6xl' />,
      title: "Air Ticketing",
      description: "Best deals on international and domestic flights. We partner with all major airlines to offer you competitive prices."
    },
    {
      icon: <MdHotel className='text-6xl' />,
      title: "Hotel Booking",
      description: "Wide range of accommodation options to suit every budget and preference in destinations around the globe."
    },
    {
      icon: <MdCardTravel className='text-6xl' />,
      title: "Tour Packages",
      description: "Curated travel experiences with customizable itineraries for solo travelers, couples, families, and groups."
    },
    {
      icon: <MdOutlineDocumentScanner className='text-6xl' />,
      title: "Document Authentication",
      description: "Professional assistance with document legalization, apostille, and attestation services for international use."
    },
    {
      icon: <MdSupportAgent className='text-6xl' />,
      title: "Travel Insurance",
      description: "Comprehensive travel insurance packages to ensure you're protected during your international adventures."
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Our Services</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          We offer comprehensive visa and travel solutions to make your international journey smooth and hassle-free.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {serviceItems.map((item, index) => (
          <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="bg-blue-600 p-6 flex justify-center text-white">
              {item.icon}
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 bg-gray-100 rounded-lg p-8">
        <h2 className="text-3xl font-bold mb-6 text-center">Why Choose Our Services?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-3 text-blue-600">Expert Consultants</h3>
            <p>Our team consists of experienced visa and travel consultants who understand the nuances of international travel requirements.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-3 text-blue-600">High Success Rate</h3>
            <p>We pride ourselves on our high visa approval rate, thanks to our meticulous attention to detail and expertise in the application process.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-3 text-blue-600">Time-Efficient</h3>
            <p>Our streamlined processes ensure that your applications are processed quickly, saving you valuable time and reducing stress.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold mb-3 text-blue-600">24/7 Support</h3>
            <p>Our customer support team is available round the clock to address any queries or concerns you may have about your travel plans.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
