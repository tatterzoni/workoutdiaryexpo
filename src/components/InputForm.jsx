import React, { useState } from 'react';
import '../styles/InputForm.css';

const InputForm = ({ onAddActivity }) => {
  const [sportType, setSportType] = useState('Run');
  const [distance, setDistance] = useState('');
  const [duration, setDuration] = useState('');

  const sportOptions = ['Run', 'Bike', 'Swim'];

  const handleAddActivity = () => {
    if (distance && duration) {
      onAddActivity({
        sportType,
        distance: parseFloat(distance),
        duration,
      });
      setDistance('');
      setDuration('');
    }
  };

  return (
    <div className="input-form">
      <div className="form-group">
        <label>Sport Type:</label>
        <div className="custom-select">
          <button className="select-button">
            {getIcon(sportType)} {sportType}
          </button>
          <div className="dropdown-menu">
            {sportOptions.map((sport) => (
              <button
                key={sport}
                className={`dropdown-item ${sportType === sport ? 'selected' : ''}`}
                onClick={() => setSportType(sport)}
              >
                {getIcon(sport)} {sport}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="form-group">
        <label>
          <span className="icon">📍</span>
          Distance:
        </label>
        <input
          type="number"
          placeholder="km"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
          step="0.1"
        />
      </div>

      <div className="form-group">
        <label>Duration:</label>
        <input
          type="text"
          placeholder="HH:MM"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />
      </div>

      <button className="add-activity-btn" onClick={handleAddActivity}>
        Add Activity
      </button>
    </div>
  );
};

function getIcon(sportType) {
  const icons = {
    Run: '🏃',
    Bike: '🚴',
    Swim: '🏊',
  };
  return icons[sportType] || '🏃';
}

export default InputForm;
