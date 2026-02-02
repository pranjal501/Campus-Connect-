import React, { createContext, useContext, useState } from 'react';

const EventContext = createContext();

export const EventProvider = ({ children }) => {
  // This simulates the Database
  const [events, setEvents] = useState([
    { id: 1, title: 'Tech Symposium 2024', club: 'Coding Club', date: '2024-10-12', status: 'approved', description: 'Annual tech meet.' },
    { id: 2, title: 'Music Fest', club: 'Cultural Committee', date: '2024-11-05', status: 'approved', description: 'Live music and food.' },
    { id: 3, title: 'Robotics Workshop', club: 'Robotics Team', date: '2024-11-10', status: 'pending', description: 'Learn Arduino.' },
  ]);

  // Manager calls this
  const addEvent = (newEvent) => {
    const eventWithId = { ...newEvent, id: Date.now(), status: 'pending' };
    setEvents((prev) => [eventWithId, ...prev]);
  };

  // Faculty calls this
  const approveEvent = (id) => {
    setEvents((prev) => prev.map(ev => ev.id === id ? { ...ev, status: 'approved' } : ev));
  };

  const rejectEvent = (id) => {
    setEvents((prev) => prev.filter(ev => ev.id !== id));
  };

  return (
    <EventContext.Provider value={{ events, addEvent, approveEvent, rejectEvent }}>
      {children}
    </EventContext.Provider>
  );
};

export const useEvents = () => useContext(EventContext);