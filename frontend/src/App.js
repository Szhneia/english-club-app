import React from 'react';
import './App.css';
import Home from './pages/Home';
import Materials from './pages/Materials';
import Events from './pages/Events';

function App() {
  return (
    <div className="App">
      <nav className="navbar">
        <a href="#home" style={{fontFamily: 'Playfair Display', fontSize: '1.8rem', fontWeight: 'bold', color: '#023e8a', textDecoration: 'none'}}>
          EC.
        </a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#materials">Materials</a>
          <a href="#events">Events</a>
        </div>
      </nav>

      <div id="home"><Home /></div>
      <div id="materials"><Materials /></div>
      <div id="events"><Events /></div>
    </div>
  );
}

export default App;