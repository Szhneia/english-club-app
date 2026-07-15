import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EventCard = ({ event, onDelete }) => {
  const dateString = new Date(event.event_date).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
  return (
    <div className="card" style={{background: 'white', border: 'none', textAlign: 'left'}}>
      <div>
        <span style={{background: '#85c1e9', padding: '6px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: '600', color: '#1b263b'}}>{dateString}</span>
        <h3 style={{fontFamily: 'Playfair Display', margin: '15px 0 10px 0', fontSize: '1.5rem'}}>{event.event_name}</h3>
        <p style={{fontWeight: '500', margin: '0 0 15px 0'}}>📍 {event.location}</p>
        <p style={{color: '#5d6d7e'}}>{event.description}</p>
      </div>
      <div className="card-actions">
          <button className="card-btn btn-delete-post" onClick={() => onDelete(event.id)}>Cancel Event</button>
      </div>
    </div>
  );
};

function Events() {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({ event_name: '', event_date: '', location: '', description: '' });

  useEffect(() => { fetchEvents(); }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get('http://localhost:8080/api/events');
      setEvents(res.data);
    } catch (error) { console.error("Gagal menarik data", error); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/events', formData);
      alert("YAY! Event berhasil dijadwalkan!");
      setFormData({ event_name: '', event_date: '', location: '', description: '' });
      fetchEvents();
    } catch (error) {
      alert("YAH GAGAL: " + (error.response?.data?.error || error.message)); 
      console.error("Gagal mengirim data event", error);
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Cancel this event?')) {
      try {
        await axios.delete(`http://localhost:8080/api/events/${id}`);
        fetchEvents();
      } catch (error) {
        console.error("Gagal menghapus event", error);
      }
    }
  };

  return (
    <div className="content-section" id="events" style={{ paddingTop: '80px', paddingBottom: '100px' }}>
      
      <div className="form-section" style={{backgroundColor: '#1b263b', maxWidth: '700px', margin: '0 auto 80px auto'}}>
        <h3 style={{fontFamily: 'Playfair Display', marginTop: '0', fontSize: '2.5rem', textAlign: 'center'}}>Schedule Event</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><input type="text" placeholder="Event Name" value={formData.event_name} onChange={e => setFormData({...formData, event_name: e.target.value})} required style={{background: 'rgba(255,255,255,0.1)', color: 'white'}}/></div>
          <div className="form-group"><input type="date" value={formData.event_date} onChange={e => setFormData({...formData, event_date: e.target.value})} required style={{background: 'rgba(255,255,255,0.1)', color: 'white'}}/></div>
          <div className="form-group"><input type="text" placeholder="Location" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} required style={{background: 'rgba(255,255,255,0.1)', color: 'white'}}/></div>
          <div className="form-group"><textarea placeholder="Description..." value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} required rows="3" style={{background: 'rgba(255,255,255,0.1)', color: 'white'}}/></div>
          <button type="submit" className="submit-btn" style={{background: 'white', color: '#1b263b'}}>Publish Event</button>
        </form>
      </div>

      <div className="section-header" style={{ alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center' }}>
         <h2 style={{fontSize: '3.5rem', margin: 0}}>Club Events</h2>
         <p style={{color: '#5d6d7e', margin: '15px auto 40px auto', maxWidth: '500px', textAlign: 'center'}}>Join our upcoming speaking practices, debates, and community gatherings.</p>
      </div>

      <div className="grid-container">
        {events.map(ev => ( <EventCard key={ev.id} event={ev} onDelete={handleDelete} /> ))}
      </div>
    </div>
  );
}

export default Events;