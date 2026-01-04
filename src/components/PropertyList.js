import React from "react";
import PropertyCard from "./PropertyCard";
import "./PropertyCard.css";



const PropertyList = ({ properties, onViewDetails, onAddFavorite }) => {
  return (
    <div className="property-card-container">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
          onViewDetails={onViewDetails}
          onAddFavorite={onAddFavorite}
        />
      ))}
    </div>
  );
};

export default PropertyList;
