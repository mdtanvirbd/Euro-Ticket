import React, { useState, useEffect } from 'react';

const TourPackages = () => {
  // Sample tour package data
  const allTours = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1565967511849-76a60a516170?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2FpbnQlMjBtYXJ0aW58ZW58MHx8MHx8fDA%3D&w=1000&q=80",
      location: "Cox's Bazar, Bangladesh",
      title: "Beach Paradise Getaway",
      description: "Enjoy 4 nights and 5 days at the longest natural sea beach in the world.",
      date: "Nov 20 - Nov 24, 2025",
      Tk: "15,000"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1579160851218-c20678ee8a12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJhbGl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
      location: "Bali, Indonesia",
      title: "Tropical Island Retreat",
      description: "Experience the magic of Bali with a 6-day tour of beaches, temples, and culture.",
      date: "Dec 5 - Dec 11, 2025",
      Tk: "75,000"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dmVuaWNlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
      location: "Venice, Italy",
      title: "Romantic Venetian Tour",
      description: "Discover the charm of Venice with gondola rides, Italian cuisine, and historic sites.",
      date: "Sep 15 - Sep 22, 2025",
      Tk: "120,000"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
      location: "Dubai, UAE",
      title: "Desert Safari Adventure",
      description: "Experience the luxurious side of Dubai with desert safaris, shopping, and world-class attractions.",
      date: "Oct 10 - Oct 16, 2025",
      Tk: "90,000"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1543832923-44667a44c804?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
      location: "Paris, France",
      title: "Parisian Culture Tour",
      description: "Explore the City of Light with visits to the Eiffel Tower, Louvre Museum, and more.",
      date: "Jan 5 - Jan 12, 2026",
      Tk: "150,000"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1589308078059-be1415eab4c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
      location: "Maldives",
      title: "Island Paradise Escape",
      description: "Relax in luxury overwater bungalows and enjoy pristine beaches and crystal-clear waters.",
      date: "Feb 14 - Feb 20, 2026",
      Tk: "180,000"
    }
  ];

  // State for filters and tours
  const [tours, setTours] = useState(allTours);
  const [filters, setFilters] = useState({
    destination: "",
    date: "",
    price: ""
  });

  // Helper function to convert price string to number
  const priceToNumber = (priceStr) => {
    return parseInt(priceStr.replace(/,/g, ""));
  };

  // Filter tours based on selected criteria
  useEffect(() => {
    let filteredTours = allTours;

    // Filter by destination
    if (filters.destination) {
      filteredTours = filteredTours.filter(tour => 
        tour.location.toLowerCase().includes(filters.destination.toLowerCase())
      );
    }

    // Filter by date
    if (filters.date) {
      const selectedDate = new Date(filters.date);
      filteredTours = filteredTours.filter(tour => {
        const tourStartDate = new Date(tour.date.split(" - ")[0] + ", 2025");
        const tourEndDate = new Date(tour.date.split(" - ")[1] + ", 2025");
        return selectedDate >= tourStartDate && selectedDate <= tourEndDate;
      });
    }

    // Filter by price range
    if (filters.price) {
      filteredTours = filteredTours.filter(tour => {
        const price = priceToNumber(tour.Tk);
        switch(filters.price) {
          case 'budget':
            return price < 50000;
          case 'mid':
            return price >= 50000 && price <= 100000;
          case 'luxury':
            return price > 100000;
          default:
            return true;
        }
      });
    }

    setTours(filteredTours);
  }, [filters]);

  // Handle filter changes
  const handleFilterChange = (e) => {
    const { id, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [id]: value
    }));
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Tour Packages</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Explore our handpicked selection of tour packages designed to provide unforgettable travel experiences around the world.
        </p>
      </div>

      {/* Search and Filter Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
            <select 
              id="destination" 
              value={filters.destination}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Destinations</option>
              <option value="bangladesh">Bangladesh</option>
              <option value="indonesia">Indonesia</option>
              <option value="italy">Italy</option>
              <option value="uae">UAE</option>
              <option value="france">France</option>
              <option value="maldives">Maldives</option>
            </select>
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">Date</label>
            <input 
              type="date" 
              id="date" 
              value={filters.date}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500" 
            />
          </div>

          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Price Range</label>
            <select 
              id="price" 
              value={filters.price}
              onChange={handleFilterChange}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Any Price</option>
              <option value="budget">Budget (Under ৳50,000)</option>
              <option value="mid">Mid-Range (৳50,000 - ৳100,000)</option>
              <option value="luxury">Luxury (Above ৳100,000)</option>
            </select>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            {Object.values(filters).some(filter => filter !== "") && (
              <button 
                onClick={() => setFilters({ destination: "", date: "", price: "" })}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 py-1 px-4 rounded transition-colors"
              >
                Reset Filters
              </button>
            )}
          </div>
          <div className="text-gray-600">
            Showing {tours.length} of {allTours.length} tour packages
          </div>
        </div>
      </div>

      {/* Tour Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tours.length === 0 ? (
          <div className="col-span-1 md:col-span-2 lg:col-span-3 py-12 text-center">
            <h3 className="text-xl font-semibold mb-2">No tours match your search criteria</h3>
            <p className="text-gray-600 mb-4">Try adjusting your filters or</p>
            <button 
              onClick={() => setFilters({ destination: "", date: "", price: "" })}
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          tours.map((tour) => (
          <div key={tour.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <img src={tour.image} alt={tour.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h2 className="text-xl font-semibold mb-2 text-blue-700">{tour.title}</h2>
              <p className="text-blue-600 font-medium mb-2">{tour.location}</p>
              <p className="text-gray-600 mb-4">{tour.description}</p>
              <div className="flex justify-between items-center border-t pt-4">
                <span className="text-gray-500">{tour.date}</span>
                <span className="font-bold text-blue-600">৳ {tour.Tk}</span>
              </div>
            </div>
          </div>
        )))}
      </div>

      {/* Call to Action */}
      <div className="bg-blue-50 rounded-lg shadow-md p-8 my-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Can't find what you're looking for?</h2>
        <p className="text-lg mb-6">We can create custom tour packages tailored to your preferences and budget.</p>
        <button className="bg-blue-600 text-white py-3 px-8 rounded-lg hover:bg-blue-700 transition duration-300">
          Contact for Custom Tour
        </button>
      </div>
    </div>
  );
};

export default TourPackages;
