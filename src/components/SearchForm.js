import React, { useState } from "react";
import { sanitizeInput } from '../utils/security';
import "./SearchForm.css";

const SearchForm = ({ onSearch }) => {
  const [criteria, setCriteria] = useState({
    type: "",
    minPrice: "",
    maxPrice: "",
    minBedrooms: "",
    maxBedrooms: "",
    date: "",
    postcode: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const sanitizedValue = sanitizeInput(value);
    setCriteria((prev) => ({ ...prev, [name]: sanitizedValue }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(criteria); // Pass all criteria, including date
  };

  const handlePostcodeSearch = () => {
    if (!criteria.postcode) {
      alert("Please enter a postcode."); // Optional: Add validation
      return;
    }
    onSearch({ postcode: criteria.postcode }); // Pass only the postal code
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="type">Property Type</label>
        <select
          name="type"
          id="type"
          className="form-select"
          value={criteria.type}
          onChange={handleChange}
        >
          <option value="">Any</option>
          <option value="House">House</option>
          <option value="Flat">Flat</option>
        </select>
      </div>

      <div className="price-range">
        <div className="form-group">
          <label htmlFor="minPrice">Min Price</label>
          <input
            type="number"
            name="minPrice"
            id="minPrice"
            className="form-input"
            value={criteria.minPrice}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="maxPrice">Max Price</label>
          <input
            type="number"
            name="maxPrice"
            id="maxPrice"
            className="form-input"
            value={criteria.maxPrice}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="bedrooms-range">
        <div className="form-group">
          <label htmlFor="minBedrooms">Min Bedrooms</label>
          <input
            type="number"
            name="minBedrooms"
            id="minBedrooms"
            className="form-input"
            value={criteria.minBedrooms}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="maxBedrooms">Max Bedrooms</label>
          <input
            type="number"
            name="maxBedrooms"
            id="maxBedrooms"
            className="form-input"
            value={criteria.maxBedrooms}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="postcode">Postcode:</label>
        <input
          type="text"
          name="postcode"
          id="postcode"
          placeholder="Enter postcode (e.g., NW1)"
          value={criteria.postcode}
          onChange={handleChange}
          className="form-input"
        />
      </div>

      <div className="form-group">
        <label htmlFor="date">Date</label>
        <input
          type="date"
          name="date"
          id="date"
          className="form-input"
          value={criteria.date}
          onChange={handleChange}
        />
      </div>

      <div className="search-btn-wrapper">
        <button type="submit" className="search-button">
          <span className="search-icon">🔍</span>
          Search
        </button>
       
      </div>
    </form>
  );
};

export default SearchForm;