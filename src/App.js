import React, { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import SearchForm from "./components/SearchForm";
import PropertyCard from "./components/PropertyCard";
import Favorites from "./components/Favorites";
import useLocalStorage from './hooks/useLocalStorage';
import PropertyDetailsPage from "./components/PropertyDetailsPage";
import propertiesData from "./data/properties.json";
import "./App.css";
import { sanitizeInput } from './utils/security';

const MainContent = ({ 
  filteredProperties,
  favorites, 
  handleAddFavorite, 
  handleRemoveFavorite, 
  handleClearAllFavorites, 
  handleDropOnFavorites, 
  handleDropOnProperties 
}) => {
  const navigate = useNavigate();

  const handlePropertyClick = (id) => {
    navigate(`/property/${id}`);
  };

  return (
    <div className="main-content">
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDropOnProperties}
        className="properties-section"
      >
        <h2>Properties ({filteredProperties.length})</h2>
        <div className="properties-grid">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={handlePropertyClick}
                onAddFavorite={handleAddFavorite}
                isFavorite={favorites.some(fav => fav.id === property.id)}
              />
            ))
          ) : (
            <div className="no-results">
              <p>No properties match your search criteria</p>
            </div>
          )}
        </div>
      </div>
      <div
     onDragOver={(e) => e.preventDefault()}
     onDrop={handleDropOnFavorites}
     className="favorites-container"
   >
     <div className="favorites-header">
     <h2>Favorites ({favorites.length})</h2>
       <button
         onClick={handleClearAllFavorites}
         className="clear-all-button"
       >
         Clear All
       </button>
     </div>
     <Favorites
       favorites={favorites}
       onRemoveFavorite={handleRemoveFavorite}
          onViewDetails={(id) => navigate(`/property/${id}`)}
     />
   </div>
 </div>
  );
};

const App = () => {
  const [properties] = useState(propertiesData.properties || []);
  const [filteredProperties, setFilteredProperties] = useState(properties);
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("favorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  const handleSearch = (criteria) => {
    const sanitizedCriteria = {
      type: sanitizeInput(criteria.type),
      minPrice: sanitizeInput(criteria.minPrice),
      maxPrice: sanitizeInput(criteria.maxPrice),
      minBedrooms: sanitizeInput(criteria.minBedrooms),
      maxBedrooms: sanitizeInput(criteria.maxBedrooms),
      postcode: sanitizeInput(criteria.postcode),
      date: sanitizeInput(criteria.date),
    };

    const results = properties.filter((property) => {
      // Type matching
      if (sanitizedCriteria.type && property.type !== sanitizedCriteria.type) return false;
  
      // Price range matching
      if (sanitizedCriteria.minPrice && property.price < Number(sanitizedCriteria.minPrice)) return false;
      if (sanitizedCriteria.maxPrice && property.price > Number(sanitizedCriteria.maxPrice)) return false;
  
      // Bedrooms matching
      if (sanitizedCriteria.minBedrooms && property.bedrooms < Number(sanitizedCriteria.minBedrooms)) return false;
      if (sanitizedCriteria.maxBedrooms && property.bedrooms > Number(sanitizedCriteria.maxBedrooms)) return false;
  
      // Postcode matching
      if (sanitizedCriteria.postcode && 
          !property .location.toLowerCase().includes(sanitizedCriteria.postcode.toLowerCase())) return false;
  
      // Date matching
      if (sanitizedCriteria.date) {
        const propertyDate = new Date(
          property.added.year,
          property.added.month - 1, // Months are 0-indexed in JavaScript
          property.added.day
        );
        propertyDate.setHours(0, 0, 0, 0); // Set to start of day
  
        const searchDate = new Date(sanitizedCriteria.date);
        searchDate.setHours(0, 0, 0, 0);
  
        // Check if the property date matches the search date
        return propertyDate.getTime() === searchDate.getTime();
      }
  
      return true;
    });
  
    setFilteredProperties(results);
  };

  const handleAddFavorite = (property) => {
    if (!favorites.some((fav) => fav.id === property.id)) {
      const updatedFavorites = [...favorites, property];
      setFavorites(updatedFavorites);
      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
    }
  };

  const handleRemoveFavorite = (id) => {
    const updatedFavorites = favorites.filter((fav) => fav.id !== id);
    setFavorites(updatedFavorites);
    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
  };

  const handleClearAllFavorites = () => {
    if (window.confirm("Are you sure you want to clear all favorites?")) {
      setFavorites([]);
      localStorage.removeItem("favorites");
    }
  };

  const handleDropOnFavorites = (e) => {
    e.preventDefault();
    try {
      const property = JSON.parse(e.dataTransfer.getData("property"));
      handleAddFavorite(property);
    } catch (error) {
      console.error("Error processing dropped item:", error);
    }
  };

  const handleDropOnProperties = (e) => {
    e.preventDefault();
    try {
      const property = JSON.parse(e.dataTransfer.getData("property"));
      handleRemoveFavorite(property.id);
    } catch (error) {
      console.error("Error processing dropped item:", error);
    }
  };

  const handleResetFilters = () => {
    setFilteredProperties(properties);
  };

  return (
    <div className="app-container">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <SearchForm 
                onSearch={handleSearch} 
                onReset={handleResetFilters}
              />
              <MainContent
                filteredProperties={filteredProperties}
                favorites={favorites}
                handleAddFavorite={handleAddFavorite}
                handleRemoveFavorite={handleRemoveFavorite}
                handleClearAllFavorites={handleClearAllFavorites}
                handleDropOnFavorites={handleDropOnFavorites}
                handleDropOnProperties={handleDropOnProperties}
              />
            </>
          }
        />
        <Route
          path="/property/:id"
          element={
            <PropertyDetailsPage 
              propertiesData={properties}
              onAddFavorite={handleAddFavorite}
              onRemoveFavorite={handleRemoveFavorite}
              favorites={favorites}
            />
          }
        />
      </Routes>
    </div>
  );
};

export default App;