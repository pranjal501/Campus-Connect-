import React from 'react';
import { MapPin, Clock } from 'lucide-react';

const EventCard = ({ event }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group">
      <div className="h-48 overflow-hidden">
        <img 
          src={event.image} 
          alt={event.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <span className="px-3 py-1 text-xs font-bold text-blue-600 bg-blue-50 rounded-full">
          {event.category}
        </span>
        <h3 className="mt-3 text-lg font-bold text-gray-900">{event.title}</h3>
        <div className="mt-4 flex flex-col gap-2 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <Clock size={16} /> {event.date} at {event.time}
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={16} /> {event.venue}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCard;