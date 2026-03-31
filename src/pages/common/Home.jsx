import { LayoutGrid, Users, GraduationCap, Calendar, FileText, Settings, LogIn, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';

import gallery1 from '../../assets/gallery/gallery-1.jpg';
import gallery2 from '../../assets/gallery/gallery-2.jpg';
import gallery3 from '../../assets/gallery/gallery-3.jpg';
import gallery4 from '../../assets/gallery/gallery-4.jpg';
import gallery5 from '../../assets/gallery/gallery-5.jpg';

const Home = () => {
  const features = [
    { title: 'Student Management', icon: <Users size={24} />, description: 'Easily manage student records, admissions, and attendance.' },
    { title: 'Faculty & Staff', icon: <GraduationCap size={24} />, description: 'Comprehensive tools for faculty profiles, schedules, and payroll.' },
    { title: 'Course Management', icon: <FileText size={24} />, description: 'Define courses, syllabus, and track academic progress effectively.' },
    { title: 'Scheduling', icon: <Calendar size={24} />, description: 'Automated timetable generation and event management.' },
    { title: 'Dashboard Analytics', icon: <LayoutGrid size={24} />, description: 'Real-time insights and reports for better decision making.' },
    { title: 'Admin Controls', icon: <Settings size={24} />, description: 'Secure and central control over system settings and user roles.' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">B</div>
              <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-indigo-800">BIREENA ERP SYSTEM</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">About</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
              <Link to="/login" className="flex items-center gap-2 px-5 py-2.5 text-indigo-600 font-semibold hover:text-indigo-700 transition-all">
                <LogIn size={18} />
                <span>Sign In</span>
              </Link>
              <Link to="/register" className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg active:scale-95">
                <UserPlus size={18} />
                <span>Get Started</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
            Streamline Your Institution with <br />
            <span className="text-indigo-600">BIREENA ERP SYSTEM</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            The all-in-one solution for managing students, faculty, and administrative tasks with precision and ease.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <button className="w-full sm:w-auto px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl hover:shadow-indigo-200 active:scale-95 text-lg">
              Get Started Now
            </button>
            <button className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 font-bold border-2 border-slate-200 rounded-2xl hover:border-indigo-600 hover:text-indigo-600 transition-all active:scale-95 text-lg">
              View Demo
            </button>
          </div>
        </div>
      </header>

      {/* Campus Gallery Section */}
      <section className="pb-24 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Campus Life & Gallery</h2>
              <div className="w-12 h-1 bg-indigo-600 rounded-full"></div>
            </div>
            <div className="hidden sm:flex gap-2">
              <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 cursor-pointer transition-colors">←</div>
              <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 cursor-pointer transition-colors">→</div>
            </div>
          </div>
          
          <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar">
            {[gallery1, gallery2, gallery3, gallery4, gallery5].map((img, index) => (
              <div 
                key={index}
                className="min-w-[320px] md:min-w-[400px] h-[280px] md:h-[350px] rounded-[2rem] overflow-hidden snap-start shadow-xl shadow-slate-200/50 group cursor-pointer relative"
              >
                <img 
                  src={img} 
                  alt={`Campus gallery ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <p className="text-white font-medium text-lg">Experience Modern Infrastructure</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <main id="features" className="pb-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Powerful Features for Modern Institutions</h2>
            <div className="w-20 h-1.5 bg-indigo-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300 shadow-inner">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 px-4 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">B</div>
            <span className="text-xl font-bold">BIREENA ERP SYSTEM</span>
          </div>
          <div className="flex gap-8 text-slate-400 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Help Center</a>
          </div>
          <p className="text-slate-500 text-sm">
            © 2026 BIREENA ERP SYSTEM. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
