import React from 'react';
import '../styles/ActivityList.css';

const ActivityList = ({ activities }) => {
  function getIcon(sportType) {
    const icons = {
      Run: '🏃',
      Bike: '🚴',
      Swim: '🏊',
    };
    return icons[sportType] || '🏃';
  }

  return (
    <div className="activity-list-container">
      <h2>Recent Activities</h2>
      <div className="activity-list">
        {activities.length === 0 ? (
          <p className="empty-message">No activities yet. Add one to get started!</p>
        ) : (
          activities.map((activity, index) => (
            <div key={index} className="activity-item">
              <span className="activity-icon">{getIcon(activity.sportType)}</span>
              <div className="activity-details">
                <span className="activity-sport">{activity.sportType}</span>
                <span className="activity-stats">
                  {activity.distance.toFixed(1)} km • {activity.duration}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ActivityList;
