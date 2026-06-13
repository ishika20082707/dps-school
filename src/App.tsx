import { useState, useEffect } from 'react';
import { 
  School, 
  Home, 
  UserPlus, 
  Users, 
  ClipboardList, 
  Trophy, 
  Menu, 
  X, 
  Heart,
  Database,
  GraduationCap
} from 'lucide-react';

import schoolLogo from './school.jpeg';

import { Student, ActiveTab } from './types';
import Dashboard from './components/Dashboard';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import ReportCard from './components/ReportCard';
import SportsGallery from './components/SportsGallery';
import TeachersGallery from './components/TeachersGallery';

const DEFAULT_STUDENTS: Student[] = [
  { id: 'S-101', name: 'Ishika Mishra', className: 'Class 10', english: 92, maths: 95, science: 89, computer: 96, sst: 91, email: 'ishika.mishra@academy.com' },
  { id: 'S-102', name: 'David Beckham', className: 'Class 9', english: 78, maths: 88, science: 82, computer: 85, sst: 80, email: 'david.b@academy.com' },
  { id: 'S-103', name: 'Aarav Sharma', className: 'Class 10', english: 95, maths: 99, science: 97, computer: 100, sst: 94, email: 'aarav.sharma@academy.com' },
  { id: 'S-104', name: 'Sophia Martinez', className: 'Class 8', english: 84, maths: 72, science: 80, computer: 88, sst: 76, email: 'sophia.m@academy.com' },
  { id: 'S-105', name: 'James Peterson', className: 'Class 7', english: 62, maths: 58, science: 65, computer: 70, sst: 59, email: 'james.p@academy.com' },
];

export default function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [selectedStudentForReport, setSelectedStudentForReport] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'danger' } | null>(null);

  // Load from local storage
  useEffect(() => {
    const stored = localStorage.getItem('school_students');
    if (stored) {
      try {
        setStudents(JSON.parse(stored));
      } catch (e) {
        console.error('Error parsing student credentials array from localStorage', e);
        setStudents(DEFAULT_STUDENTS);
        localStorage.setItem('school_students', JSON.stringify(DEFAULT_STUDENTS));
      }
    } else {
      setStudents(DEFAULT_STUDENTS);
      localStorage.setItem('school_students', JSON.stringify(DEFAULT_STUDENTS));
    }
  }, []);

  // Sync to local storage on changes
  const saveStudentsToStorage = (updatedList: Student[]) => {
    setStudents(updatedList);
    localStorage.setItem('school_students', JSON.stringify(updatedList));
  };

  const triggerNotification = (message: string, type: 'success' | 'danger') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // CRUD Actions
  const handleSaveStudent = (studentData: Student): boolean => {
    const isEditMode = !!editingStudent;

    if (isEditMode) {
      const updated = students.map((s) => (s.id === studentData.id ? studentData : s));
      saveStudentsToStorage(updated);
      setEditingStudent(null);
      triggerNotification(`Academic profile for ${studentData.name} updated successfully!`, 'success');
      // Redirect to list
      setActiveTab('student-list');
      return true;
    } else {
      // Add mode - check for ID unique validation
      const idExists = students.some((s) => s.id.toLowerCase() === studentData.id.toLowerCase());
      if (idExists) {
        return false;
      }
      const updated = [...students, studentData];
      saveStudentsToStorage(updated);
      triggerNotification(`New student ${studentData.name} enrolled in system!`, 'success');
      setActiveTab('student-list');
      return true;
    }
  };

  const handleDeleteStudent = (studentId: string) => {
    const student = students.find((s) => s.id === studentId);
    const updated = students.filter((s) => s.id !== studentId);
    saveStudentsToStorage(updated);
    triggerNotification(`Student ${student ? student.name : studentId} removed from records.`, 'danger');
  };

  const handleEditInitiate = (student: Student) => {
    setEditingStudent(student);
    setActiveTab('add-student');
  };

  const handleViewReportCard = (studentId: string) => {
    setSelectedStudentForReport(studentId);
    setActiveTab('report-cards');
  };

  const handleTabChange = (tab: ActiveTab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
    // Clear editing student if user manually navigated away
    if (tab !== 'add-student') {
      setEditingStudent(null);
    }
  };

  const handleResetData = () => {
    if (confirm('Are you sure you want to restore variables to default demo records? Your changes will be replaced.')) {
      saveStudentsToStorage(DEFAULT_STUDENTS);
      triggerNotification('School database restored to demo values!', 'success');
      setActiveTab('home');
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'add-student', label: editingStudent ? 'Edit Student' : 'Add Student', icon: UserPlus },
    { id: 'student-list', label: 'Student List', icon: Users },
    { id: 'report-cards', label: 'Report Cards', icon: ClipboardList },
    { id: 'teachers', label: 'Our Teachers', icon: GraduationCap },
    { id: 'sports-gallery', label: 'Sports Gallery', icon: Trophy },
  ];

  return (
    <div className="min-h-screen bg-slate-50/50 flex flex-col font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Top Header Navigation (Hidden on print) */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-slate-100/80 shadow-xs backdrop-blur-md bg-white/95 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo Section */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleTabChange('home')}>
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-indigo-600/10 overflow-hidden">
                <img src={schoolLogo} alt="DPS SCHOOL ROHINI" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h1 className="text-lg md:text-xl font-black text-slate-800 tracking-tight leading-none">
                  DPS SCHOOL ROHINI
                </h1>
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest block mt-0.5">
                  Report Card System
                </span>
              </div>
            </div>

            {/* Desktop Navigation Link Menu */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`nav-item-${item.id}`}
                    onClick={() => handleTabChange(item.id as ActiveTab)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <IconComponent className={`w-4 h-4 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Operations buttons on top header */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                id="reset-database-btn"
                onClick={handleResetData}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-rose-650 hover:bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 transition-colors"
                title="Restore default administrative datasets"
              >
                <Database className="w-3.5 h-3.5" /> Reset Database
              </button>
            </div>

            {/* Mobile menu trigger */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Dropdown List */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white/95 backdrop-blur-md px-4 py-4 space-y-2 shadow-inner">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabChange(item.id as ActiveTab)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <IconComponent className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
            <div className="border-t border-slate-100 pt-3 mt-3 flex items-center justify-between">
              <span className="text-2xs font-semibold text-slate-400">Database Tools:</span>
              <button
                onClick={handleResetData}
                className="flex items-center gap-1 text-[11px] font-bold text-slate-500 hover:text-rose-600 border border-slate-200 px-3 py-1 rounded-lg bg-white"
              >
                <Database className="w-3 h-3" /> Reset Data
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Floating System-Wide Notifications (Hidden on print) */}
      {notification && (
        <div 
          id="system-notification"
          className={`fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-lg flex items-center gap-3 select-none text-sm font-semibold border ${
            notification.type === 'success'
              ? 'bg-white border-emerald-100 text-emerald-800 shadow-emerald-700/5'
              : 'bg-white border-rose-100 text-rose-800 shadow-rose-700/5'
          } animate-slide-up print:hidden`}
        >
          <div className={`w-2.5 h-2.5 rounded-full ${notification.type === 'success' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
          {notification.message}
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {activeTab === 'home' && (
          <Dashboard 
            students={students} 
            onNavigate={(tab) => handleTabChange(tab)}
            onSelectStudentForReportCard={(id) => handleViewReportCard(id)}
          />
        )}

        {activeTab === 'add-student' && (
          <StudentForm 
            onSave={handleSaveStudent} 
            existingStudent={editingStudent}
            existingIds={students.map((s) => s.id)}
          />
        )}

        {activeTab === 'student-list' && (
          <StudentList 
            students={students} 
            onEdit={handleEditInitiate} 
            onDelete={handleDeleteStudent}
            onViewReport={handleViewReportCard}
          />
        )}

        {activeTab === 'report-cards' && (
          <ReportCard 
            students={students} 
            selectedStudentId={selectedStudentForReport}
            onBackToList={() => handleTabChange('student-list')}
          />
        )}

        {activeTab === 'sports-gallery' && (
          <SportsGallery />
        )}

        {activeTab === 'teachers' && (
          <TeachersGallery />
        )}
      </main>

      {/* Modern High-contrast Footer (Hidden on print) */}
      <footer className="bg-slate-900 text-slate-400 py-10 mt-auto border-t border-slate-800 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white overflow-hidden">
              <img src={schoolLogo} alt="DPS SCHOOL ROHINI" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div>
              <p className="text-white text-sm font-extrabold tracking-tight">DPS SCHOOL ROHINI</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Academic Records Administration System</p>
            </div>
          </div>
          <div className="text-xs text-slate-500 font-medium">
            &copy; 2026 Academic Records. Managed Offline via LocalStorage.
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for active learning</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
