import React, { useState } from 'react';
import { SPORTS, LIVE_EVENTS } from '../data/sportsData';

/**
 * LiveStream Component
 * Displays live streaming capability for events
 */
const LiveStream = () => {
  const [selectedChannel, setSelectedChannel] = useState(LIVE_EVENTS[0]?.channelId || '');

  const getYouTubeLiveEmbed = (channelId) => {
    return `https://www.youtube.com/embed/live_stream?channel=${channelId}`;
  };

  return (
    <section className="livestream-section">
      <h2>📺 Live Stream</h2>
      <p className="section-subtitle">Watch live sporting events from Malawi</p>

      <div className="livestream-container">
        {selectedChannel ? (
          <div className="video-wrapper">
            <iframe
              width="100%"
              height="500"
              src={getYouTubeLiveEmbed(selectedChannel)}
              title="Malawi Sports Live Stream"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        ) : (
          <div className="no-live-stream">
            <p>🎬 No live events currently streaming</p>
            <p>Check back soon for upcoming live broadcasts</p>
          </div>
        )}

        {LIVE_EVENTS.length > 0 && (
          <div className="live-events-list">
            <h3>Available Live Streams</h3>
            {LIVE_EVENTS.map(event => (
              <div
                key={event.id}
                className={`live-event-item ${selectedChannel === event.channelId ? 'active' : ''}`}
                onClick={() => setSelectedChannel(event.channelId)}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => e.key === 'Enter' && setSelectedChannel(event.channelId)}
              >
                <span className="live-badge">🔴 LIVE</span>
                <span className="event-name">{event.name}</span>
                <span className="sport-label">{event.sport}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default LiveStream;
