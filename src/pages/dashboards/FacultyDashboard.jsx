import React from 'react';
import { useEvents } from '../../context/EventContext';
import { Check, X, FileText } from 'lucide-react';

const FacultyDashboard = () => {
  const { events, approveEvent, rejectEvent } = useEvents();
  
  // Faculty sees ALL events, but focuses on Pending
  const pendingEvents = events.filter(e => e.status === 'pending');

  return (
    <div className="min-h-screen bg-slate-50 pt-24 px-6 pb-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-black text-slate-900 mb-2">Faculty Portal</h1>
        <p className="text-slate-500 mb-8">Review and approve event proposals from clubs.</p>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Pending List */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6">
             <h3 className="font-bold text-lg text-amber-600 mb-4 flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-amber-500"></span> Pending Approvals
             </h3>
             {pendingEvents.length === 0 ? <p className="text-slate-400">No pending requests.</p> : (
               <div className="space-y-4">
                 {pendingEvents.map(ev => (
                   <div key={ev.id} className="p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition flex justify-between items-center">
                      <div>
                        <h4 className="font-bold">{ev.title}</h4>
                        <p className="text-xs text-slate-500">{ev.club} • {ev.date}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => approveEvent(ev.id)} className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200"><Check size={18} /></button>
                        <button onClick={() => rejectEvent(ev.id)} className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200"><X size={18} /></button>
                      </div>
                   </div>
                 ))}
               </div>
             )}
          </div>

          {/* All Events History */}
          <div className="bg-slate-900 text-white rounded-3xl p-8">
            <h3 className="font-bold text-lg mb-4">Approved Event History</h3>
            <div className="space-y-4">
              {events.filter(e => e.status === 'approved').map(ev => (
                <div key={ev.id} className="flex gap-4 items-center opacity-80">
                   <div className="p-2 bg-white/10 rounded-lg"><FileText size={16} /></div>
                   <div>
                     <p className="font-bold text-sm">{ev.title}</p>
                     <p className="text-xs text-slate-400">{ev.club}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;