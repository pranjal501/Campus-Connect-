import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Building2, MapPin, Globe, ArrowLeft, Send } from 'lucide-react';

const AddCollege = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', location: '', website: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      alert(`Request sent to add "${formData.name}"! We will notify you once approved.`);
      setIsSubmitting(false);
      navigate('/signup-college');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50 relative">
      {/* Dark Header Background */}
      <div className="bg-slate-900 h-64 w-full absolute top-0 left-0 rounded-b-[3rem] z-0"></div>

      <div className="relative z-10 pt-10 px-6 flex justify-center">
        <div className="max-w-xl w-full">
          
          <button 
            onClick={() => navigate('/signup-college')} 
            className="flex items-center text-slate-400 hover:text-white mb-8 transition font-medium"
          >
            <ArrowLeft size={20} className="mr-2" /> Back to Selection
          </button>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-slate-100"
          >
            <div className="text-center mb-10">
              <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm transform -rotate-3">
                <Building2 size={40} />
              </div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Add University</h1>
              <p className="text-slate-500 mt-2 text-lg">Submit a request to add your campus.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">University Name</label>
                <div className="relative group">
                  <Building2 className="absolute left-4 top-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                  <input 
                    required 
                    type="text" 
                    placeholder="e.g. Yale University" 
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition font-medium text-slate-900"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Location</label>
                <div className="relative group">
                  <MapPin className="absolute left-4 top-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                  <input 
                    required 
                    type="text" 
                    placeholder="City, Country" 
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition font-medium text-slate-900"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Website URL</label>
                <div className="relative group">
                  <Globe className="absolute left-4 top-4 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
                  <input 
                    required 
                    type="url" 
                    placeholder="https://www.college.edu" 
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition font-medium text-slate-900"
                    value={formData.website}
                    onChange={(e) => setFormData({...formData, website: e.target.value})}
                  />
                </div>
              </div>

              <button 
                disabled={isSubmitting}
                className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-600 transition flex items-center justify-center gap-2 shadow-xl shadow-slate-900/20 mt-4 active:scale-[0.98]"
              >
                {isSubmitting ? 'Sending...' : <>Submit Request <Send size={20} /></>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AddCollege;