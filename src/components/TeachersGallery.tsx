import React, { useState } from 'react';
import { 
  GraduationCap, 
  Mail, 
  Award, 
  Clock, 
  MessageSquare, 
  BookOpen, 
  Search, 
  Filter, 
  CheckCircle2, 
  X, 
  Sparkles,
  CameraOff
} from 'lucide-react';

import t1Logo from '../t1.jpeg';

interface Teacher {
  id: string;
  name: string;
  subject: string;
  image: string;
  qualification: string;
  experience: string;
  email: string;
  bio: string;
  availability: string;
  ratingColor: string;
}

const TEACHERS_LIST: Teacher[] = [
  {
    id: 'T-101',
    name: 'Dr. Aditya Sharma',
    subject: 'Mathematics',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80',
    qualification: 'Ph.D. in Applied Mathematics (IIT Delhi)',
    experience: '12 Years',
    email: 'aditya.sharma@dpsrohini.edu.in',
    bio: 'Specializes in Algebra, Calculus, and making complex equations feel like a fun puzzle. Coach of the Math Olympiad squad.',
    availability: 'Mon, Wed, Fri (2:00 PM - 3:30 PM)',
    ratingColor: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'T-102',
    name: 'Mrs. Priya Patel',
    subject: 'English',
    image: t1Logo,
    qualification: 'M.A. in English Literature (Delhi University)',
    experience: '8 Years',
    email: 'priya.patel@dpsrohini.edu.in',
    bio: 'Passionate about Shakespeare, creative writing, and helping students find their authentic voice through literature and debate.',
    availability: 'Tue, Thu (1:30 PM - 3:00 PM)',
    ratingColor: 'from-pink-500 to-rose-600',
  },
  {
    id: 'T-103',
    name: 'Dr. Sarah Jenkins',
    subject: 'Science',
    image: 'https://images.unsplash.com/photo-1580894732444-8febeb28a57b?auto=format&fit=crop&w=400&h=400&q=80',
    qualification: 'Ph.D. in Organic Chemistry (St. Stephens)',
    experience: '10 Years',
    email: 'sarah.jenkins@dpsrohini.edu.in',
    bio: 'Believes in learning science by doing hands-on experiments. Organizes the annual DPS National Science Exhibition.',
    availability: 'Mon, Tue, Thu (11:00 AM - 12:30 PM)',
    ratingColor: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'T-104',
    name: 'Mr. Rajesh Kumar',
    subject: 'Computer Science',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80',
    qualification: 'M.Tech in Computer Science & AI (DTU)',
    experience: '6 Years',
    email: 'rajesh.kumar@dpsrohini.edu.in',
    bio: 'Full-stack software developer turned educator. Enjoys guiding the student coding club on modern JavaScript and AI modules.',
    availability: 'Wednesday, Friday (3:00 PM - 4:30 PM)',
    ratingColor: 'from-purple-500 to-indigo-600',
  },
  {
    id: 'T-105',
    name: 'Mr. Vikram Singh',
    subject: 'Social Studies (SST)',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=400&q=80',
    qualification: 'M.A. in History & Political Science (JNU)',
    experience: '9 Years',
    email: 'vikram.singh@dpsrohini.edu.in',
    bio: 'Brings historical events to life using interactive simulations, timeline stories, and modern geopolitical case studies.',
    availability: 'Mon, Thu (9:30 AM - 11:00 AM)',
    ratingColor: 'from-amber-500 to-orange-600',
  }
];

const getAcademicGradient = (subject: string) => {
  switch (subject.toLowerCase()) {
    case 'mathematics': return 'from-blue-600 to-indigo-700 text-blue-100';
    case 'english': return 'from-pink-600 to-rose-750 text-pink-100';
    case 'science': return 'from-emerald-600 to-teal-700 text-emerald-100';
    case 'computer science': return 'from-purple-600 to-indigo-750 text-purple-100';
    case 'social studies (sst)': return 'from-amber-600 to-orange-700 text-amber-100';
    default: return 'from-slate-600 to-slate-800 text-slate-100';
  }
};

const getInitalBadgeName = (name: string) => {
  const parts = name.replace('Dr. ', '').replace('Mrs. ', '').replace('Mr. ', '').split(' ');
  return parts.map(p => p[0]).join('').substring(0, 2).toUpperCase();
};

export default function TeachersGallery() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});
  const [fallbackGraphicMode, setFallbackGraphicMode] = useState(false);
  
  // Interactive consultation message state
  const [contactTeacher, setContactTeacher] = useState<Teacher | null>(null);
  const [parentName, setParentName] = useState('');
  const [messageText, setMessageText] = useState('');
  const [interactionLogged, setInteractionLogged] = useState(false);

  // Filter subjects list
  const subjects = ['All', 'Mathematics', 'English', 'Science', 'Computer Science', 'Social Studies (SST)'];

  const filteredTeachers = TEACHERS_LIST.filter(teacher => {
    const matchesSearch = teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          teacher.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          teacher.qualification.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || teacher.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName.trim() || !messageText.trim()) return;
    
    setInteractionLogged(true);
    setTimeout(() => {
      // Clear modal state
      setInteractionLogged(false);
      setContactTeacher(null);
      setParentName('');
      setMessageText('');
    }, 2800);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Vibrant Header Banner with Unsplash style branding */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-900 text-white p-8 md:p-10 rounded-3xl shadow-xl">
        <div className="absolute right-0 bottom-0 -mb-16 -mr-16 w-56 h-56 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute left-1/4 top-0 -mt-10 w-44 h-44 bg-purple-500/20 rounded-full blur-xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-amber-300" />
              <span className="text-xs font-bold tracking-wider text-amber-200 uppercase">Expert Educators</span>
            </div>
            <h2 id="teachers-gallery-heading" className="text-2xl md:text-3.5xl font-black tracking-tight leading-tight">
              Our Professional School Teachers
            </h2>
            <p className="text-indigo-100 text-xs md:text-sm leading-relaxed">
              Meet our random panel of world-class teachers at DPS School Rohini, driving academic rigor, critical thinking, and student-first mentoring.
            </p>
          </div>

          {/* Fallback Graphic UI Trigger */}
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 flex flex-col gap-2 shrink-0">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[10px] font-bold text-amber-300 uppercase tracking-widest block">Avatar Style</span>
              <span className="text-[10px] font-medium text-purple-200 bg-purple-900/40 px-2 py-0.5 rounded border border-purple-500/10">Firewall Guard</span>
            </div>
            <div className="flex items-center gap-3 mt-1">
              <span className={`text-xs font-bold ${!fallbackGraphicMode ? 'text-white' : 'text-indigo-200'}`}>Real Photos</span>
              <button
                type="button"
                onClick={() => setFallbackGraphicMode(!fallbackGraphicMode)}
                className={`w-11 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400/50 ${
                  fallbackGraphicMode ? 'bg-amber-400' : 'bg-white/30'
                }`}
                aria-label="Toggle visual style fallback"
              >
                <div
                  className={`w-5 h-5 rounded-full bg-indigo-900 shadow-md transform transition-transform duration-200 ${
                    fallbackGraphicMode ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
              <span className={`text-xs font-bold ${fallbackGraphicMode ? 'text-white' : 'text-indigo-200'}`}>Vector Badges</span>
            </div>
            <p className="text-[9px] text-indigo-100 max-w-[190px] leading-snug">
              Unsplash portrait photos can sometimes be blocked by school local firewalls.
            </p>
          </div>
        </div>
      </div>

      {/* Structured Search & Dynamic Filter Control Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-5 rounded-2xl border border-slate-100 shadow-xs">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search teachers by name, credentials, bio details..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all duration-150"
          />
        </div>

        <div className="flex flex-wrap gap-2 items-center w-full md:w-auto overflow-x-auto no-scrollbar py-1">
          <div className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1 shrink-0 mr-1">
            <Filter className="w-3.5 h-3.5" /> Department:
          </div>
          {subjects.map((subj) => (
            <button
              key={subj}
              onClick={() => setSelectedSubject(subj)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                selectedSubject === subj
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/10'
                  : 'bg-slate-50 text-slate-500 hover:text-slate-800 hover:bg-slate-100 border border-slate-100'
              }`}
            >
              {subj}
            </button>
          ))}
        </div>
      </div>

      {/* Teachers Portrait Gallery Grid */}
      {filteredTeachers.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 max-w-lg mx-auto">
          <CameraOff className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-base font-black text-slate-700">No Educators Found</h3>
          <p className="text-xs text-slate-400 mt-2 max-w-xs mx-auto">
            We couldn't find any teacher matching your search query. Try another keyword or department filter.
          </p>
          <button
            onClick={() => { setSearchTerm(''); setSelectedSubject('All'); }}
            className="mt-4 px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTeachers.map((teacher) => {
            const hasError = !!imageErrors[teacher.id];
            const forceGraphicFallback = fallbackGraphicMode || hasError;

            return (
              <div
                key={teacher.id}
                id={`teacher-card-${teacher.id}`}
                className="flex flex-col bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
              >
                {/* Image Section with hover zooms or stylized graphic fallbacks */}
                <div className="relative aspect-square overflow-hidden bg-slate-50 flex items-center justify-center border-b border-slate-100">
                  {!forceGraphicFallback ? (
                    <img
                      src={teacher.image}
                      alt={teacher.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={() => setImageErrors(prev => ({ ...prev, [teacher.id]: true }))}
                    />
                  ) : (
                    <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${getAcademicGradient(teacher.subject)} relative`}>
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_0%,transparent_100%)] pointer-events-none" />
                      <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white font-black text-2xl shadow-inner border border-white/25">
                        {getInitalBadgeName(teacher.name)}
                      </div>
                      <div className="mt-4 text-center z-10">
                        <span className="text-3xs font-extrabold uppercase tracking-widest bg-black/20 text-white/95 px-2.5 py-1 rounded-full border border-white/5">
                          {teacher.subject} Dept
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Absolute Badge Category */}
                  <div className={`absolute top-4 left-4 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border shadow-xs z-10 bg-white/90 backdrop-blur-md border-slate-200/50 text-slate-700`}>
                    {teacher.subject}
                  </div>

                  {/* ID Tag */}
                  <div className="absolute bottom-4 right-4 bg-slate-900/60 backdrop-blur-md px-2.5 py-0.5 rounded-md text-white text-[9px] font-mono tracking-widest border border-white/10">
                    {teacher.id}
                  </div>
                </div>

                {/* Information Content section */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-800 tracking-tight flex items-center gap-1.5 group-hover:text-indigo-600 transition-colors">
                        {teacher.name}
                      </h3>
                      {/* Qualification title */}
                      <p className="text-indigo-600 font-bold text-[11px] leading-snug mt-1 flex items-center gap-1.5 bg-indigo-50/50 p-1.5 rounded-lg border border-indigo-100/30">
                        <Award className="w-3.5 h-3.5 shrink-0" /> {teacher.qualification}
                      </p>
                    </div>

                    <p className="text-slate-500 text-xs leading-relaxed">
                      {teacher.bio}
                    </p>

                    {/* Stats panel */}
                    <div className="grid grid-cols-2 gap-2 bg-slate-50/70 p-2.5 rounded-xl border border-slate-100 text-[11px]">
                      <div>
                        <span className="text-slate-400 font-bold uppercase text-[9px] block">Experience</span>
                        <span className="font-extrabold text-slate-700 flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3 text-indigo-500" /> {teacher.experience}
                        </span>
                      </div>
                      <div>
                        <span className="text-slate-400 font-bold uppercase text-[9px] block">In-Office Hours</span>
                        <span className="font-bold text-slate-600 truncate block mt-0.5" title={teacher.availability}>
                          {teacher.availability.split(' (')[0]}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Footer interaction bar */}
                  <div className="border-t border-slate-100 pt-4 flex gap-2">
                    <a
                      href={`mailto:${teacher.email}`}
                      className="flex-1 flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 px-3 rounded-xl text-xs transition-colors"
                      title="Send direct internal email"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Email Faculty
                    </a>
                    <button
                      type="button"
                      onClick={() => setContactTeacher(teacher)}
                      className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-3 rounded-xl text-xs transition-transform active:scale-95 shadow-xs"
                      title="Open instant consultation note"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Parent Note
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Parents Interaction Note Modal Dialog */}
      {contactTeacher && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl max-w-md w-full overflow-hidden animate-scale-in">
            {/* Header banner of modal */}
            <div className={`p-6 text-white bg-gradient-to-r ${contactTeacher.ratingColor} relative`}>
              <button
                onClick={() => setContactTeacher(null)}
                className="absolute top-4 right-4 bg-black/10 hover:bg-black/20 p-2 rounded-full text-white transition-colors"
                aria-label="Close message window"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="space-y-1.5">
                <span className="text-3xs uppercase tracking-widest font-black bg-white/25 text-white/95 px-2.5 py-0.5 rounded border border-white/5 inline-block">
                  DPS Administrative Contact Desk
                </span>
                <h3 className="text-lg font-black tracking-tight mt-1">
                  Send Note to {contactTeacher.name}
                </h3>
                <p className="text-xs text-indigo-100/90 leading-snug">
                  Department: <span className="font-extrabold text-white">{contactTeacher.subject} Faculty</span>
                </p>
              </div>
            </div>

            {/* Content Form or Logged success animation */}
            <div className="p-6">
              {!interactionLogged ? (
                <form onSubmit={handleSendMessage} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Parent / Guardian Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mrs. Mishra / Dr. Kumar"
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-indigo-500/20 focus:outline-none placeholder-slate-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Message / Academic Consultation Request
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Write your note, exam progress questions, or requested appointment time slots here..."
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-indigo-500/20 focus:outline-none placeholder-slate-400 resize-none"
                    />
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100/80 flex gap-2.5 text-[10px] text-slate-500 leading-normal">
                    <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <p>
                      Messages submitted here are cataloged securely in local school administrative logs for internal review.
                    </p>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setContactTeacher(null)}
                      className="flex-1 bg-slate-100 hover:bg-slate-200 font-bold py-2.5 rounded-xl text-xs text-slate-700 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-xl text-xs shadow-md transition-transform active:scale-95"
                    >
                      Process & Send
                    </button>
                  </div>
                </form>
              ) : (
                <div className="py-8 text-center space-y-4 animate-fade-in">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-10 h-10 animate-bounce" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-slate-800 text-sm">Message Cataloged Successfully!</h4>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto mt-1.5">
                      Thank you Mr./Mrs. <span className="font-black text-slate-700">{parentName}</span>. Your consultation note has been processed and routed to <span className="font-bold text-slate-700">{contactTeacher.name}</span>.
                    </p>
                  </div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider animate-pulse pt-2">
                    Auto-closing dialog window...
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
