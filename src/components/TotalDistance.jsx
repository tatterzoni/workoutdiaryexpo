import React from 'react';
import '../styles/TotalDistance.css';

const TotalDistance = ({ activities }) => {
  const totalDistance = activities.reduce((sum, activity) => sum + activity.distance, 0);

  return (
    <div className="total-distance">
      <span className="distance-icon">📍</span>
      <div className="distance-content">
        <span className="distance-label">Total Distance:</span>
        <span className="distance-value">{totalDistance.toFixed(1)} km</span>
      </div>
    </div>
  );
};

export default TotalDistance;
