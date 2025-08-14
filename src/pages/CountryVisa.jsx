import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

// Country-specific visa information
const countryInfo = {
  australia: {
    name: "Australia",
    flag: "🇦🇺",
    requirements: [
      "Valid passport with at least 6 months validity",
      "Completed visa application form",
      "Passport-sized photographs",
      "Proof of sufficient funds",
      "Travel itinerary",
      "Health insurance"
    ],
    processingTime: "15-30 working days",
    fees: "$180 - $250 (depending on visa type)",
    validityPeriod: "Up to 12 months (tourist visa)",
    description: "Australia offers various visa options for tourists, business travelers, students, and workers. The most common is the Electronic Travel Authority (ETA) which allows for short stays of up to 3 months per visit within a 12-month period."
  },
  usa: {
    name: "United States of America",
    flag: "🇺🇸",
    requirements: [
      "Valid passport with at least 6 months validity",
      "DS-160 nonimmigrant visa application form",
      "Interview at US embassy or consulate",
      "Visa application fee payment receipt",
      "Photograph meeting specific requirements",
      "Proof of ties to home country",
      "Evidence of sufficient funds"
    ],
    processingTime: "3-5 weeks",
    fees: "$160 (B1/B2 visitor visa)",
    validityPeriod: "Up to 10 years (multiple entry)",
    description: "The United States offers various nonimmigrant visa categories for temporary visitors. The B1/B2 visitor visa is for business and tourism purposes. Application involves completing the DS-160 form, paying the fee, and attending an interview at a US embassy or consulate."
  },
  china: {
    name: "China",
    flag: "🇨🇳",
    requirements: [
      "Valid passport with at least 6 months validity",
      "Completed visa application form",
      "Recent passport photograph",
      "Proof of hotel reservation",
      "Round-trip air ticket booking",
      "Itinerary of your travel"
    ],
    processingTime: "4-7 working days",
    fees: "$140 (standard processing)",
    validityPeriod: "30-90 days (single entry) or 6-12 months (multiple entry)",
    description: "China issues various types of visas, including tourist (L), business (M), work (Z), student (X), and transit visas. Most tourists will require an L visa, which typically allows for stays of 30 days per entry."
  },
  india: {
    name: "India",
    flag: "🇮🇳",
    requirements: [
      "Valid passport with at least 6 months validity",
      "Completed online visa application",
      "Recent passport-sized photograph",
      "Proof of sufficient funds",
      "Return or onward ticket"
    ],
    processingTime: "3-5 working days (e-Tourist Visa)",
    fees: "$25 - $100 (depending on nationality and visa duration)",
    validityPeriod: "30 days to 5 years (depending on visa type)",
    description: "India offers e-Visa facilities for tourists, business visitors, and medical travelers from many countries. The e-Tourist Visa allows for short stays and must be applied for online before travel."
  },
  japan: {
    name: "Japan",
    flag: "🇯🇵",
    requirements: [
      "Valid passport",
      "Completed visa application form",
      "Recent passport photograph",
      "Itinerary in Japan",
      "Proof of sufficient funds",
      "Details of accommodation in Japan"
    ],
    processingTime: "5-7 working days",
    fees: "$30 - $60 (depending on nationality)",
    validityPeriod: "Single or multiple entry for 3 months, stay period up to 90 days",
    description: "Japan issues tourist visas for short-term stays. Citizens of many countries can enter Japan for tourism without a visa for up to 90 days. For others, a temporary visitor visa is required."
  },
  malaysia: {
    name: "Malaysia",
    flag: "🇲🇾",
    requirements: [
      "Valid passport with at least 6 months validity",
      "Completed visa application form",
      "Recent passport-sized photograph",
      "Return ticket",
      "Proof of sufficient funds",
      "Hotel reservation confirmation"
    ],
    processingTime: "3-5 working days",
    fees: "$20 - $60 (depending on nationality and visa duration)",
    validityPeriod: "Single or multiple entry, valid for 3-12 months with stays up to 90 days",
    description: "Malaysia offers visa-free entry for citizens of many countries for stays of 30-90 days. Others need to apply for a visa before travel. Malaysia also offers an e-Visa system for eligible countries."
  },
  brazil: {
    name: "Brazil",
    flag: "🇧🇷",
    requirements: [
      "Valid passport with at least 6 months validity",
      "Completed visa application form",
      "Recent passport-sized photograph",
      "Proof of accommodation",
      "Proof of sufficient funds",
      "Return ticket"
    ],
    processingTime: "10-15 working days",
    fees: "$80 - $160 (depending on nationality)",
    validityPeriod: "Up to 90 days, extendable to 180 days within a 12-month period",
    description: "Brazil issues tourist visas for those who wish to visit for tourism, business meetings, or to visit family and friends. Citizens of many countries require a visa to enter Brazil, while others can enter visa-free for short stays."
  },
  dubai: {
    name: "Dubai (UAE)",
    flag: "🇦🇪",
    requirements: [
      "Valid passport with at least 6 months validity",
      "Completed visa application form",
      "Recent passport-sized photograph",
      "Return flight ticket",
      "Hotel booking confirmation",
      "Travel insurance"
    ],
    processingTime: "3-5 working days",
    fees: "$80 - $160 (depending on visa type)",
    validityPeriod: "30-90 days (single or multiple entry)",
    description: "The UAE offers various visa options for tourists and business travelers. Many nationalities can get a visa on arrival, while others need to apply in advance. Tourist visas allow stays of 30 to 90 days, depending on the type."
  },
  europe: {
    name: "Europe (Schengen Area)",
    flag: "🇪🇺",
    requirements: [
      "Valid passport with at least 6 months validity beyond intended stay",
      "Completed visa application form",
      "Recent passport-sized photographs",
      "Travel insurance with minimum coverage of €30,000",
      "Proof of accommodation for entire stay",
      "Flight reservation (return ticket)",
      "Proof of sufficient financial means",
      "Cover letter explaining purpose of visit"
    ],
    processingTime: "10-15 working days",
    fees: "€80 (adults), €40 (children aged 6-12)",
    validityPeriod: "Up to 90 days within a 180-day period",
    description: "A Schengen visa allows travel to 29 European countries. Once issued, it permits the holder to enter, freely travel within, and leave the Schengen zone from any of the Schengen member countries. The visa is typically valid for 90 days within a 180-day period."
  },
  egypt: {
    name: "Egypt",
    flag: "🇪🇬",
    requirements: [
      "Valid passport with at least 6 months validity",
      "Completed visa application form",
      "Recent passport-sized photograph",
      "Hotel reservations",
      "Return flight ticket",
      "Proof of sufficient funds"
    ],
    processingTime: "5-7 working days",
    fees: "$25 (single entry) - $60 (multiple entry)",
    validityPeriod: "30 days (single entry) or 90 days (multiple entry)",
    description: "Egypt offers visas on arrival for many nationalities, as well as an e-Visa system. Tourist visas are typically valid for 30 days and can be extended once you're in the country."
  },
  cambodia: {
    name: "Cambodia",
    flag: "🇰🇭",
    requirements: [
      "Valid passport with at least 6 months validity",
      "Completed visa application form",
      "Recent passport-sized photograph",
      "Return flight ticket",
      "Proof of accommodation"
    ],
    processingTime: "3 working days (e-Visa) or on arrival",
    fees: "$30 (tourist visa) - $35 (e-Visa)",
    validityPeriod: "30 days, extendable for another 30 days",
    description: "Cambodia offers tourist visas on arrival at major entry points, as well as an e-Visa option that can be applied for online before travel. The standard tourist visa allows for a 30-day stay and can be extended once while in the country."
  },
  canada: {
    name: "Canada",
    flag: "🇨🇦",
    requirements: [
      "Valid passport with at least 6 months validity",
      "Completed Electronic Travel Authorization (eTA) or visa application",
      "Proof of ties to home country",
      "Proof of sufficient funds",
      "Travel itinerary",
      "Biometrics (fingerprints and photo) for visa applicants"
    ],
    processingTime: "A few minutes (eTA) to 2-4 weeks (visitor visa)",
    fees: "CAD $7 (eTA) or CAD $100 (visitor visa) + CAD $85 (biometrics fee)",
    validityPeriod: "Up to 6 months per entry, with validity up to 10 years or passport expiry",
    description: "Canada requires either an Electronic Travel Authorization (eTA) or a visitor visa, depending on your nationality. The eTA is for visa-exempt foreign nationals traveling to Canada by air, while others need to apply for a visitor visa (temporary resident visa)."
  }
};

const CountryVisa = () => {
  const { country } = useParams();
  const [visaInfo, setVisaInfo] = useState(null);

  useEffect(() => {
    // Get visa information for the selected country
    if (country && countryInfo[country]) {
      setVisaInfo(countryInfo[country]);
    }
  }, [country]);

  if (!visaInfo) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-6">Country Not Found</h1>
        <p className="mb-8">Sorry, we don't have visa information for this country yet.</p>
        <Link to="/" className="bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition duration-300">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-t-lg p-8 mb-0">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">{visaInfo.name} Visa Information</h1>
              <p className="text-xl">Everything you need to know about getting a visa for {visaInfo.name}</p>
            </div>
            <span className="text-6xl">{visaInfo.flag}</span>
          </div>
        </div>
        
        <div className="bg-white rounded-b-lg shadow-lg p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-blue-600">Overview</h2>
            <p className="text-gray-700">{visaInfo.description}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-600 mb-2">Processing Time</h3>
              <p>{visaInfo.processingTime}</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-600 mb-2">Visa Fees</h3>
              <p>{visaInfo.fees}</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-600 mb-2">Validity Period</h3>
              <p>{visaInfo.validityPeriod}</p>
            </div>
          </div>
          
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-blue-600">Requirements</h2>
            <ul className="list-disc pl-6 space-y-2">
              {visaInfo.requirements.map((req, index) => (
                <li key={index} className="text-gray-700">{req}</li>
              ))}
            </ul>
          </div>
          
          <div className="bg-blue-50 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-blue-600">How We Can Help</h2>
            <p className="mb-4">
              At EuroTicket, we specialize in making the visa application process smooth and stress-free. Our team of experts will guide you through every step, from document preparation to submission and follow-up.
            </p>
            <p>
              We understand the specific requirements for {visaInfo.name} visas and can significantly increase your chances of approval by ensuring all documentation is correctly prepared and submitted.
            </p>
          </div>
          
          <div className="text-center">
            <Link 
              to="/contact" 
              className="bg-blue-600 text-white py-3 px-8 rounded-md hover:bg-blue-700 transition duration-300 inline-block"
            >
              Contact Us for Visa Assistance
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryVisa;
