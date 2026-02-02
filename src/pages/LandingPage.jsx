import React from 'react';
import { Calendar, Users, Shield, ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="font-sans">
      
      {/* HERO SECTION (HOME) */}
      <section id="home" className="relative h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 overflow-hidden pt-20">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-600/5 blur-3xl rounded-bl-full"></div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-100 text-blue-700 text-sm font-bold mb-6">
            🚀 The Future of Campus Management
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-tight mb-6">
            Manage Clubs, Events & <br /> <span className="text-blue-600">Student Life.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            A unified platform for students, faculty, and club managers to collaborate, organize events, and track extracurricular progress.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/signup-college" className="px-8 py-4 bg-blue-600 text-white rounded-full font-bold text-lg shadow-xl hover:bg-blue-700 transition hover:scale-105">
              Get Started Now
            </Link>
            {/* Scroll to Features button */}
            <a href="#features" className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-full font-bold text-lg hover:bg-gray-50 transition">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION (ID="FEATURES") */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why CampusConnect?</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">Everything you need to run a college community efficiently.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Calendar, title: 'Event Management', desc: 'Create, approve, and manage events seamlessly with real-time tracking.' },
              { icon: Users, title: 'Club Workflows', desc: 'Recruit members, manage roles, and maintain club history effortlessly.' },
              { icon: Shield, title: 'Faculty Oversight', desc: 'Dedicated portal for faculty to approve budgets and monitor activities.' }
            ].map((f, i) => (
              <div key={i} className="p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition border border-gray-100 group">
                <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition">
                  <f.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
                <p className="text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT US (ID="ABOUT") */}
      <section id="about" className="py-24 bg-blue-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <h2 className="text-4xl font-bold mb-6">About Our Mission</h2>
            <p className="text-blue-100 text-lg leading-relaxed mb-6">
              CampusConnect was built to bridge the gap between student initiative and administrative oversight. We believe that extracurriculars are the heart of college life.
            </p>
            <ul className="space-y-4">
              {['Real-time Analytics', 'Seamless Communication', 'Digital Certifications'].map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-xs">✓</div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl border border-white/10">
            <div className="flex gap-4 mb-6">
              <div className="text-center">
                <p className="text-4xl font-bold">50+</p>
                <p className="text-blue-200 text-sm">Active Clubs</p>
              </div>
              <div className="w-px bg-white/20"></div>
              <div className="text-center">
                <p className="text-4xl font-bold">12k</p>
                <p className="text-blue-200 text-sm">Students</p>
              </div>
            </div>
            <p className="italic text-blue-200">"This platform transformed how we organize our annual fest."</p>
          </div>
        </div>
      </section>

      {/* CONTACT US (ID="CONTACT") */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 bg-white rounded-3xl shadow-lg overflow-hidden">
            <div className="p-12 bg-blue-600 text-white">
              <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
              <p className="mb-8 text-blue-100">Have questions about deployment? Contact our admin team.</p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Mail className="text-blue-200" /> <span>support@campusconnect.edu</span>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-blue-200" /> <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center gap-4">
                  <MapPin className="text-blue-200" /> <span>Admin Block, University Campus</span>
                </div>
              </div>
            </div>
            <div className="p-12">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="How can we help?"></textarea>
                </div>
                <button className="w-full bg-gray-900 text-white font-bold py-3 rounded-lg hover:bg-black transition">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-12 text-center">
        <p>&copy; 2024 CampusConnect. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;