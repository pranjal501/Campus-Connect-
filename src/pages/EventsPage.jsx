import React from 'react';
import { useEvents } from '../context/EventContext';
import EventCard from '../components/EventCard';

const EventsPage = () => {
  const { events } = useEvents();
  // Public only sees approved events
  const approved = events.filter(e => e.status === 'approved');

  return (
    <div className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">All Campus Events</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {approved.length === 0 ? (
          <p className="text-gray-500">No events found.</p>
        ) : (
          approved.map(ev => <EventCard key={ev.id} event={ev} />)
        )}
      </div>
    </div>
  );
};

export default EventsPage;