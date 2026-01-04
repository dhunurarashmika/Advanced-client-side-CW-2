import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const LeafletMap = ({ location, coordinates }) => {
  const [mapCoordinates, setMapCoordinates] = useState(coordinates);
  const [loading, setLoading] = useState(!coordinates);

  useEffect(() => {
    if (!coordinates) {
      const fetchCoordinates = async () => {
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(location)}&limit=1`
          );
          const data = await response.json();
          
          if (data.length > 0) {
            const { lat, lon } = data[0];
            setMapCoordinates([parseFloat(lat), parseFloat(lon)]);
          }
        } catch (error) {
          console.error('Error fetching coordinates:', error);
        }
        setLoading(false);
      };

      fetchCoordinates();
    }
  }, [location, coordinates]);

  if (loading || !mapCoordinates) return <div>Loading map...</div>;

  const redIcon = new L.Icon({
    iconUrl: require('../images/location.png'),
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });

  return (
    <MapContainer 
      center={mapCoordinates} 
      zoom={13} 
      style={{ height: '400px', width: '100%' }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <Marker position={mapCoordinates} icon={redIcon}>
        <Popup>{`Property located at: ${location}`}</Popup>
      </Marker>
    </MapContainer>
  );
};

export default LeafletMap;