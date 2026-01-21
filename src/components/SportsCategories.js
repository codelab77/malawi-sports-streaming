import React, { useState } from 'react';
import { SPORTS } from '../data/sportsData';

/**
 * SportsCategories Component
 * Displays all available sporting activities
 */
const SportsCategories = ({ onSelectSport }) => {
  const [selectedSport, setSelectedSport] = useState(null);

  const handleSelectSport = (sport) => {
    setSelectedSport(sport);
    if (onSelectSport) {
      onSelectSport(sport);
    }
  };

  return (
    <section className="sports-categories-section">
      <h2>🏆 Featured Sports</h2>
      <p className="section-subtitle">Select a sport to view events and schedules</p>
      
      <div className="sports-grid">
        {SPORTS.map(sport => (
          <div
            key={sport.id}
            className={`sport-card ${selectedSport?.id === sport.id ? 'active' : ''}`}
            onClick={() => handleSelectSport(sport)}
            style={{
              borderLeftColor: sport.color,
            }}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => e.key === 'Enter' && handleSelectSport(sport)}
            aria-pressed={selectedSport?.id === sport.id}
          >
            <div className="sport-icon">{sport.icon}</div>
            <h3>{sport.name}</h3>
            <p>{sport.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SportsCategories;
