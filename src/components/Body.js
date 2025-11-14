
import React, { useState } from 'react'
import './CSS/Body.css'

function Body() {
  const [events, setEvents] = useState([])
  const [name, setName] = useState('')
  const [date, setDate] = useState('')

  const addEvent = (e) => {
    e.preventDefault()
    if (!name || !date) return
    setEvents([...events, { id: Date.now(), name, date }])
    setName('')
    setDate('')
  }

  const deleteEvent = (id) => {
    setEvents(events.filter((ev) => ev.id !== id))
  }

  return (
    <div className="body-container">
      <h2 className="page-title">vs management </h2>

      <form className="event-form" onSubmit={addEvent}>
        <input
          className="event-input"
          placeholder="Event name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="date-input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button className="add-btn" type="submit">Add Event</button>
      </form>

      <div className="events-section">
        <h2>Events:</h2>
        {events.length === 0 ? (
          <p className="empty-note">evanum inum varala</p>
        ) : (
          <ul className="event-list">
            {events.map((ev) => (
              <li key={ev.id} className="event-item">
                <div className="event-info">
                  <div className="event-name">{ev.name}</div>
                  <div className="event-date">{ev.date}</div>
                </div>
                <button className="delete-btn" onClick={() => deleteEvent(ev.id)}>Delete</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default Body