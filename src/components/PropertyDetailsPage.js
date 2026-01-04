import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMapMarkerAlt, faClipboard, faMap, faHome, faStar, faCheckCircle } from "@fortawesome/free-solid-svg-icons";
import { FaCar, FaLeaf, FaWifi, FaDumbbell, FaExpand, FaBath, FaMapMarkerAlt } from "react-icons/fa"; // Modern icons for features
import LeafletMap from './Leaflet';
import './PropertyDetailsPage.css';

const images = {
  prop1: [
    require("../images/prop1/1.png"),
    require("../images/prop1/4.png"),
    require("../images/prop1/5.png"),
    require("../images/prop1/7.png"),
    require("../images/prop1/5.png"),
    require("../images/prop1/8.png"),
  ],
  prop2: [
    require("../images/prop2/8.png"),
    require("../images/prop2/5.png"),
    require("../images/prop2/7.png"),
    require("../images/prop2/6.png"),
    require("../images/prop2/4.png"),
    require("../images/prop2/1.png"),
    require("../images/prop2/2.png"),
    require("../images/prop2/3.png"),
  ],
  prop3: [
    require("../images/prop3/1.png"),
    require("../images/prop3/2.png"),
    require("../images/prop3/3.png"),
    require("../images/prop3/4.png"),
    require("../images/prop3/5.png"),
    require("../images/prop3/6.png"),
    require("../images/prop3/7.png"),
  ],
  prop4: [
    require("../images/prop4/1.png"),
    require("../images/prop4/2.png"),
    require("../images/prop4/3.png"),
    require("../images/prop4/4.png"),
    require("../images/prop4/5.png"),
    require("../images/prop4/6.png"),
    require("../images/prop4/7.png"),
  ],
  prop5: [
    require("../images/prop5/1.png"),
    require("../images/prop5/2.png"),
    require("../images/prop5/3.png"),
    require("../images/prop5/4.png"),
    require("../images/prop5/5.png"),
    require("../images/prop5/6.png"),
    require("../images/prop5/7.png"),
  ],
  prop6: [
    require("../images/prop6/1.png"),
    require("../images/prop6/2.png"),
    require("../images/prop6/3.png"),
    require("../images/prop6/4.png"),
    require("../images/prop6/5.png"),
    require("../images/prop6/6.png"),
    require("../images/prop6/7.png"),
  ],
  prop7: [
    require("../images/prop7/1.png"),
    require("../images/prop7/2.png"),
    require("../images/prop7/3.png"),
    require("../images/prop7/4.png"),
    require("../images/prop7/5.png"),
    require("../images/prop7/6.png"),
    require("../images/prop7/7.png"),
  ],
};

const floorPlans = {
  prop1: require("../images/prop1/floorPlan.png"),
  prop2: require("../images/prop2/floorPlan.png"),
  prop3: require("../images/prop3/floorPlan.png"),
  prop4: require("../images/prop4/floorPlan.png"),
  prop5: require("../images/prop5/floorPlan.png"),
  prop6: require("../images/prop6/floorPlan.png"),
  prop7: require("../images/prop7/floorPlan.png"),
};

const PropertyDetailsPage = ({ propertiesData }) => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('description');

  useEffect(() => {
    const propertyData = propertiesData.find((p) => p.id === id);
    setProperty(propertyData);
  }, [id, propertiesData]);

  if (!property) {
    return <div className="error-message">Property not found</div>;
  }

  const propertyImages = images[property.id] || [];
  const floorPlanImage = floorPlans[property.id] || null;
  const coordinates = property.coordinates;
  const formattedDate = property.added ? `${property.added.month}/${property.added.day}/${property.added.year}` : '';

  return (
    <div className="property-details-page">
      <div className="property-header">
        <div className="property-title">{property.type}</div>
        <div className="property-location">
          <FontAwesomeIcon icon={faMapMarkerAlt} /> {property.location}
        </div>
        <div className="property-price">£{property.price.toLocaleString()}</div>
        <div className="property-date">{formattedDate}</div>
      </div>

      {propertyImages.length > 0 && (
        <div className="selected-image">
          <img src={propertyImages[selectedImageIndex]} alt="Selected Property" />
          <div className="image-gallery">
            {propertyImages.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Property Image ${index + 1}`}
                onClick={() => setSelectedImageIndex(index)}
                className={selectedImageIndex === index ? 'active' : ''}
              />
            ))}
          </div>
        </div>
      )}

      <div className="tabs">
        <button
          onClick={() => setActiveTab('description')}
          className={activeTab === 'description' ? 'active' : ''}
        >
          <FontAwesomeIcon icon={faClipboard} /> Description
        </button>
        <button
          onClick={() => setActiveTab('floorPlan')}
          className={activeTab === 'floorPlan' ? 'active' : ''}
        >
          <FontAwesomeIcon icon={faHome} /> Floor Plan
        </button>
        <button
          onClick={() => setActiveTab('map')}
          className={activeTab === 'map' ? 'active' : ''}
        >
          <FontAwesomeIcon icon={faMap} /> Map
        </button>
        <button
          onClick={() => setActiveTab('features')}
          className={activeTab === 'features' ? 'active' : ''}
        >
          <FontAwesomeIcon icon={faStar} /> Key Features
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'description' && (
          <div className="description">
            <h2>Description</h2>
            <p>{property.fullDescription}</p>
          </div>
        )}
        {activeTab === 'floorPlan' && (
          <div className="floor-plan">
            <h2>Floor Plan</h2>
            {floorPlanImage && <img src={floorPlanImage} alt="Floor Plan" />}
          </div>
        )}
        {activeTab === 'map' && (
          <div className="map">
            <h2>Map</h2>
            <LeafletMap location={property.location} coordinates={coordinates} />
          </div>
        )}
        {activeTab === 'features' && (
          <div className="features">
            <h2>Key Features</h2>
            <ul className="features-list">
              {property.features && property.features.length > 0 ? (
                property.features.map((feature, index) => (
                  <li key={index} className="feature-item">
                    {feature === "Spacious garage" && <FaCar style={{ color: "blue" }} />}
                    {feature === "Beautiful garden" && <FaLeaf style={{ color: "green" }} />}
                    {feature === "High-speed internet" && <FaWifi style={{ color: "teal" }} />}
                    {feature === "On-site gym" && <FaDumbbell style={{ color: "purple" }} />}
                    {feature === "Private garden" && <FaLeaf style={{ color: "green" }} />}
                    {feature === "Off-street parking" && <FaCar style={{ color: "blue" }} />}
                    {feature === "Large landscaped garden" && <FaLeaf style={{ color: "green" }} />}
                    {feature === "Modern kitchen" && <FaExpand style={{ color: "brown" }} />}
                    {feature === "Contemporary kitchen design" && <FaExpand style={{ color: "brown" }} />}
                    {feature === "Efficient central heating" && <FaBath style={{ color: "red" }} />}
                    {feature === "Close to transportation hubs" && <FaMapMarkerAlt style={{ color: "orange" }} />}
                    {feature !== "Spacious garage" && feature !== "Beautiful garden" && feature !== "High-speed internet" && feature !== "On-site gym" && feature !== "Private garden" && feature !== "Off-street parking" && feature !== "Large landscaped garden" && feature !== "Modern kitchen" && feature !== "Contemporary kitchen design" && feature !== "Efficient central heating" && feature !== "Close to transportation hubs" && <FontAwesomeIcon icon={faCheckCircle} className="feature-icon" />}
                    {feature}
                  </li>
                ))
              ) : (
                <p>No features available for this property.</p>
              )}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyDetailsPage;
