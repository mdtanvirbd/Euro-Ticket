
import "./TourPackage.css";   

const TourPackage = ({ tour }) => {
  // Destructuring props
  const { image, location, title, description, date, Tk } = tour;

  return (
    <div className="tour-card">
      <img src={image} alt={title} className="tour-image" />
      <div className="tour-content">
        <h2 className="tour-title">{title}</h2>
        <p className="tour-location">{location}</p>
        <p className="tour-description">{description}</p>
        <div className="tour-footer">
          <span className="tour-date">{date}</span>
          <span className="tour-price">৳ {Tk}</span>
        </div>
      </div>
    </div>
  );
};

export default TourPackage;
