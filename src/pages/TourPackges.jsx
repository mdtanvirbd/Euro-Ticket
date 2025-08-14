import React, { useEffect, useState } from "react";
 // Adjust path if needed
import "./TourPackage.css";
import TourPackage from "../components/TourPackge";

const TourPackages = () => {
  const [tours, setTours] = useState([]);

  useEffect(() => {
    fetch("/tourpackge.json")
      .then((res) => res.json())
      .then((data) => setTours(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="tour-packages-container">
      
      <div className="tour-grid">
        {tours.map((tour) => (
          <TourPackage key={tour.id} tour={tour} />
        ))}
      </div>
    </div>
  );
};

export default TourPackages;
