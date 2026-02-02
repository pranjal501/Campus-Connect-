import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, ChevronRight, Building2, ArrowLeft, PlusCircle } from 'lucide-react';
import { COLLEGES } from '../../data/mockData';

const CollegeSelection = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredColleges = COLLEGES.filter(college => 
    college.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative">
      
      {/* --- Section 1: Dark Header (Guarantees Text Visibility) --- */}
      <div className="bg-slate-900 pb-32 pt-12 px-6 rounded-b-[3rem] shadow-2xl relative z-0">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <button 
            onClick={() => navigate('/')} 
            className="text-slate-400 hover:text-white flex items-center gap-2 mb-8 transition font-medium"
          >
            <ArrowLeft size={20} /> Back to Landing
          </button>

          <div className="text-center">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">
                Find Your <span className="text-blue-500">Campus</span>
              </h1>
              <p className="text-slate-300 text-lg max-w-lg mx-auto leading-relaxed">
                Select your institution to access your specific student portal, events, and club activities.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* --- Section 2: Floating Search & List --- */}
      <div className="flex-1 px-6 -mt-8 pb-20 relative z-10">
        <div className="max-w-4xl mx-auto">
          
          {/* Floating Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-2 rounded-2xl shadow-xl mb-12 flex items-center border border-slate-100"
          >
            <div className="p-3 bg-blue-50 rounded-xl text-blue-600 ml-2">
              <Search size={24} />
            </div>
            <input 
              type="text" 
              placeholder="Search university name (e.g. Harvard)..." 
              className="flex-1 text-lg outline-none text-slate-800 placeholder:text-slate-400 h-14 px-4 font-medium rounded-xl"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </motion.div>

          {/* College Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredColleges.map((college, index) => (
              <motion.div
                key={college.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => navigate(`/signup-role/${college.id}`)}
                className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer border border-slate-200 group flex items-center gap-5 overflow-hidden relative"
              >
                {/* Hover Effect Bar */}
                <div className="absolute left-0 top-0 h-full w-1 bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <img src={college.image} alt={college.name} className="w-20 h-20 rounded-xl object-cover shadow-sm bg-slate-100" />
                
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 text-lg leading-tight group-hover:text-blue-600 transition-colors">
                    {college.name}
                  </h3>
                  <p className="text-slate-500 text-sm flex items-center gap-1 mt-1.5 font-medium">
                    <MapPin size={14} className="text-blue-400" /> {college.location}
                  </p>
                </div>
                
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <ChevronRight size={20} />
                </div>
              </motion.div>
            ))}
          </div>

          {/* --- "Not Found" Section --- */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-16 text-center"
          >
            {filteredColleges.length === 0 && (
               <div className="mb-8 p-8 bg-white rounded-2xl border border-dashed border-slate-300">
                 <Building2 className="mx-auto mb-3 opacity-20 text-slate-900" size={64} />
                 <p className="text-slate-500 font-medium text-lg">No college found matching "{searchTerm}"</p>
               </div>
            )}
            
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-lg inline-block w-full max-w-lg relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="font-bold text-xl mb-2">University not listed?</h3>
                <p className="text-blue-100 mb-6 text-sm">You can manually register your campus to join the network.</p>
                <button 
                  onClick={() => navigate('/add-college')}
                  className="bg-white text-blue-700 px-6 py-3 rounded-xl font-bold hover:bg-slate-100 transition flex items-center gap-2 mx-auto shadow-sm"
                >
                  <PlusCircle size={18} /> Register New College
                </button>
              </div>
              {/* Background Decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl translate-x-10 -translate-y-10"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default CollegeSelection;