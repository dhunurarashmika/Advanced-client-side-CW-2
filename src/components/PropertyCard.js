import React from "react";
import { motion } from "framer-motion";
import { FaHeart, FaExternalLinkAlt, FaMapMarkerAlt, FaBed, FaBath, FaExpand } from "react-icons/fa";
import "./PropertyCard.css";

const images = {
  prop1: require("../images/prop1.jpg"),
  prop2: require("../images/prop2.jpg"),
  prop3: require("../images/prop3.jpg"),
  prop4: require("../images/prop4.jpg"),
  prop5: require("../images/prop5.jpg"),
  prop6: require("../images/prop6.png"),
  prop7: require("../images/prop7.jpg"),
};

const PropertyCard = ({ property, onViewDetails, onAddFavorite }) => {
  const handleDragStart = (e) => {
    e.dataTransfer.setData("property", JSON.stringify(property));
  };

  const handleViewDetails = () => {
    const detailsUrl = `/property/${property.id}`;
    window.open(detailsUrl, "_blank");
  };

  return (
    <motion.div
      className="property-card"
      draggable
      onDragStart={handleDragStart}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="image-container">
        <img src={images[property.id]} alt={property.type || "Property"} />
        <div className="price-tag">£{property.price.toLocaleString()}</div>
        <motion.div
          className="heart-icon"
          whileHover={{ scale: 1.2 }}
          onClick={() => onAddFavorite(property)}
        >
          <FaHeart />
        </motion.div>
      </div>
      <div className="content">
        <h3>{property.type}</h3>
        <p className="location">
          <FaMapMarkerAlt style={{ color: "green", marginRight: "5px" }} />
          {property.location}
        </p>
        <div className="details-container">
          <p className="details">
            <FaBed style={{ color: "blue", marginRight: "5px" }} />
            {property.bedrooms}
          </p>
          <p className="details">
            <FaBath style={{ color: "teal", marginRight: "5px" }} />
            {property.bathrooms}
          </p>
          <p className="details">
            <FaExpand style={{ color: "orange", marginRight: "5px" }} />
            {property.size} 
          </p>
        </div>
        <p className="description">{property.description}</p>
        <button className="view-details-button" onClick={handleViewDetails}>
          <FaExternalLinkAlt className="button-icon" />
          View Full Details
        </button>
      </div>
    </motion.div>
  );
};

export default PropertyCard;