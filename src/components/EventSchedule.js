import React, { useState } from 'react';
import { EVENTS } from '../data/sportsData';

/**
 * EventSchedule Component
 * Displays upcoming sports events and their details
 */
const EventSchedule = ({ selectedSport }) => {
  const [expandedEventId, setExpandedEventId] = useState(null);

  const filteredEvents = selectedSport
    ? EVENTS.filter(event => event.sportId === selectedSport.id)
    : EVENTS;

  const toggleExpanded = (eventId) => {
    setExpandedEventId(expandedEventId === eventId ? null : eventId);
  };

  return (
    <section className="event-schedule-section">
      <h2>📅 {selectedSport ? `${selectedSport.name} Events` : 'All Upcoming Events'}</h2>
      <p className="section-subtitle">
        {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} scheduled
      </p>

      <div className="events-container">
        {filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <div
              key={event.id}
              className={`event-card ${expandedEventId === event.id ? 'expanded' : ''}`}
              onClick={() => toggleExpanded(event.id)}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => e.key === 'Enter' && toggleExpanded(event.id)}
            >
              <div className="event-header">
                <div className="event-sport-badge">
                  <span className="sport-badge">{event.sport}</span>
                </div>
                <div className="event-title-time">
                  <h3>{event.name}</h3>
                  <div className="event-date-time">
                    <span className="date">📅 {event.date}</span>
                    <span className="time">🕐 {event.time}</span>
                  </div>
                </div>
                <div className="event-status">
                  <span className={`status-badge ${event.status}`}>
                    {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                  </span>
                </div>
              </div>

              {expandedEventId === event.id && (
                <div className="event-details">
                  <hr />
                  <div className="details-grid">
                    <div className="detail-item">
                      <label>📍 Venue:</label>
                      <p>{event.venue}</p>
                    </div>
                    <div className="detail-item">
                      <label>👥 Teams/Participants:</label>
                      <p>{event.teams}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="no-events">
            <p>No events scheduled for this sport yet.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default EventSchedule;
