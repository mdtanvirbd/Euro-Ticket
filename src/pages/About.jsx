import React from 'react';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">About EuroTicket</h1>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">Our Mission</h2>
          <p className="mb-4">
            At EuroTicket, our mission is to simplify the visa application process and make international travel accessible to everyone. 
            We believe that exploring new countries and cultures should be an exciting experience, not hindered by complicated visa procedures.
          </p>
          <p>
            With years of experience in the travel and visa industry, we have developed streamlined processes and established strong relationships 
            with embassies and consulates worldwide to ensure your visa application is handled with care and efficiency.
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">Our Team</h2>
          <p className="mb-4">
            Our team consists of experienced travel and visa consultants who understand the nuances of visa applications for different countries. 
            We stay updated with the latest visa requirements and regulations to provide you with accurate information and guidance.
          </p>
          <p>
            We take pride in our attention to detail and personalized approach. Each application is handled individually, taking into account 
            the specific requirements of your destination country and your personal circumstances.
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4 text-blue-600">Why Choose Us?</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Expert guidance throughout the visa application process</li>
            <li>High success rate for visa approvals</li>
            <li>Time and cost-efficient procedures</li>
            <li>Transparent communication and updates</li>
            <li>Comprehensive travel services, including flights and accommodations</li>
            <li>24/7 customer support for all your queries</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
