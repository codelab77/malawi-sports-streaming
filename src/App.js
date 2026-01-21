import React, { useState } from 'react';
import './App.css';
import { ThemeProvider } from './context/ThemeContext';
import ThemeToggle from './components/ThemeToggle';
import SportsCategories from './components/SportsCategories';
import EventSchedule from './components/EventSchedule';
import LiveStream from './components/LiveStream';
import Chat from './components/Chat';
import Login from './components/Login';

/**
 * Main App Component
 * Malawi Sports Streaming Application
 */
function App() {
  const [selectedSport, setSelectedSport] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  const handleLogin = (email) => {
    setIsLoggedIn(true);
    setUserName(email.split('@')[0]);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
  };

  return (
    <ThemeProvider>
      <div className="App">
        {/* Header */}
        <header className="App-header">
          <div className="header-container">
            <div className="header-content">
              <h1>🏆 Malawi Sports Streaming</h1>
              <p className="tagline">Watch Live • Follow Events • Join Discussions</p>
            </div>
            <ThemeToggle />
          </div>
        </header>

        {/* Navigation */}
        <nav className="main-nav">
          <div className="nav-container">
            <a href="#home" className="nav-link">Home</a>
            <a href="#sports" className="nav-link">Sports</a>
            <a href="#events" className="nav-link">Events</a>
            <a href="#live" className="nav-link">Live</a>
            <a href="#chat" className="nav-link">Chat</a>
            {isLoggedIn && (
              <div className="user-info">
                <span className="user-name">👤 {userName}</span>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
              </div>
            )}
          </div>
        </nav>

        {/* Main Content */}
        <main className="App-container">
          {!isLoggedIn ? (
            // Login Section
            <div className="section-wrapper">
              <Login onLogin={handleLogin} />
            </div>
          ) : (
            <>
              {/* Sports Categories Section */}
              <div id="sports" className="section-wrapper">
                <SportsCategories onSelectSport={setSelectedSport} />
              </div>

              {/* Live Stream Section */}
              <div id="live" className="section-wrapper">
                <LiveStream />
              </div>

              {/* Events Schedule Section */}
              <div id="events" className="section-wrapper">
                <EventSchedule selectedSport={selectedSport} />
              </div>

              {/* Chat Section */}
              <div id="chat" className="section-wrapper">
                <Chat />
              </div>
            </>
          )}
        </main>

        {/* Footer */}
        <footer className="App-footer">
          <div className="footer-container">
            <p>&copy; 2026 Malawi Sports Streaming. All rights reserved.</p>
            <div className="footer-links">
              <a href="#privacy">Privacy Policy</a>
              <a href="#terms">Terms of Service</a>
              <a href="#contact">Contact Us</a>
            </div>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;
