import React from 'react';
import EventCard from '../components/EventCard';
import { EVENTS } from '../data/mockData';

const Home = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900">
          Discover Campus Life
        </h1>
        <p className="mt-4 text-lg text-gray-500">
          Join clubs, attend events, and manage activities all in one place.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {EVENTS.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
};

export default Home;