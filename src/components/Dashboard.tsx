import React from 'react';
import { Users, Award, TrendingUp, BookOpen, GraduationCap, ChevronRight } from 'lucide-react';
import { Student } from '../types';

interface DashboardProps {
  students: Student[];
  onNavigate: (tab: 'add-student' | 'student-list') => void;
  onSelectStudentForReportCard: (studentId: string) => void;
}

export default function Dashboard({ students, onNavigate, onSelectStudentForReportCard }: DashboardProps) {
  // Calculations
  const totalStudents = students.length;

  const calculateStudentPercentage = (student: Student) => {
    const total = student.english + student.maths + student.science + (student.computer || 0) + (student.sst || 0);
    return Number(((total / 500) * 100).toFixed(1));
  };

  const highestPercentage = totalStudents > 0
    ? Math.max(...students.map(calculateStudentPercentage))
    : 0;

  const averagePercentage = totalStudents > 0
    ? Number((students.reduce((acc, s) => acc + calculateStudentPercentage(s), 0) / totalStudents).toFixed(1))
    : 0;

  // Class analytics
  const classStats = React.useMemo(() => {
    const statsMap: Record<string, { count: number; totalPct: number }> = {};
    students.forEach((s) => {
      const pct = calculateStudentPercentage(s);
      if (!statsMap[s.className]) {
        statsMap[s.className] = { count: 0, totalPct: 0 };
      }
      statsMap[s.className].count += 1;
      statsMap[s.className].totalPct += pct;
    });

    return Object.entries(statsMap).map(([className, data]) => ({
      className,
      count: data.count,
      avgPct: Number((data.totalPct / data.count).toFixed(1)),
    })).sort((a, b) => b.className.localeCompare(a.className));
  }, [students]);

  // Subject averages
  const subjectAverages = React.useMemo(() => {
    if (totalStudents === 0) return { english: 0, maths: 0, science: 0, computer: 0, sst: 0 };
    const englishSum = students.reduce((sum, s) => sum + s.english, 0);
    const mathsSum = students.reduce((sum, s) => sum + s.maths, 0);
    const scienceSum = students.reduce((sum, s) => sum + s.science, 0);
    const computerSum = students.reduce((sum, s) => sum + (s.computer || 0), 0);
    const sstSum = students.reduce((sum, s) => sum + (s.sst || 0), 0);
    return {
      english: Number((englishSum / totalStudents).toFixed(1)),
      maths: Number((mathsSum / totalStudents).toFixed(1)),
      science: Number((scienceSum / totalStudents).toFixed(1)),
      computer: Number((computerSum / totalStudents).toFixed(1)),
      sst: Number((sstSum / totalStudents).toFixed(1)),
    };
  }, [students, totalStudents]);

  // Top Achievers (top 3)
  const topAchievers = React.useMemo(() => {
    return [...students]
      .map(s => ({ ...s, percentage: calculateStudentPercentage(s) }))
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 3);
  }, [students]);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-700 to-indigo-800 text-white p-8 rounded-3xl shadow-xl">
        <div className="absolute right-0 top-0 -mt-12 -mr-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 -mb-16 w-48 h-48 bg-blue-500/20 rounded-full blur-xl pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl">
          <span className="bg-indigo-600/50 text-indigo-100 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider backdrop-blur-md">
            Academic Year 2026
          </span>
          <h1 id="welcome-title" className="text-3xl md:text-4xl font-extrabold tracking-tight mt-3">
            DPS SCHOOL ROHINI
          </h1>
          <p className="mt-2 text-indigo-100 text-sm md:text-base max-w-lg">
            Manage reports, track grading performance, and review detailed class analytics. Seeding administrative actions made simple.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              id="dashboard-add-btn"
              onClick={() => onNavigate('add-student')}
              className="bg-white text-indigo-800 hover:bg-neutral-100 px-5 py-2.5 rounded-xl font-semibold transition-colors duration-200 text-sm shadow-md"
            >
              Add New Student
            </button>
            <button
              id="dashboard-list-btn"
              onClick={() => onNavigate('student-list')}
              className="bg-indigo-600/40 text-white border border-white/20 hover:bg-indigo-600/60 px-5 py-2.5 rounded-xl font-semibold transition-colors duration-200 text-sm backdrop-blur-sm"
            >
              View Student List
            </button>
          </div>
        </div>
      </div>

      {/* Grid of counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Total Students */}
        <div id="stat-total-students" className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm flex items-center gap-5 transition-transform hover:-translate-y-1">
          <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl">
            <Users className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Total Students</span>
            <h3 className="text-3xl font-extrabold text-neutral-800 mt-1">{totalStudents}</h3>
          </div>
        </div>

        {/* Highest Percentage */}
        <div id="stat-highest-percentage" className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm flex items-center gap-5 transition-transform hover:-translate-y-1">
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Highest Score</span>
            <h3 className="text-3xl font-extrabold text-neutral-800 mt-1">
              {highestPercentage > 0 ? `${highestPercentage}%` : 'N/A'}
            </h3>
          </div>
        </div>

        {/* Average Percentage */}
        <div id="stat-average-percentage" className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm flex items-center gap-5 transition-transform hover:-translate-y-1 sm:col-span-2 lg:col-span-1">
          <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl">
            <TrendingUp className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Average Score</span>
            <h3 className="text-3xl font-extrabold text-neutral-800 mt-1">
              {averagePercentage > 0 ? `${averagePercentage}%` : 'N/A'}
            </h3>
          </div>
        </div>
      </div>

      {/* Analytics Breakdown & Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Class Enrollment & Avg Scores */}
        <div id="class-performance-card" className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-neutral-800 flex items-center gap-2">
              <GraduationCap className="text-blue-600 w-5 h-5" /> Class Analytics
            </h2>
            <span className="text-xs text-neutral-400">Student count & average grades</span>
          </div>

          {classStats.length === 0 ? (
            <div className="text-center py-12 text-neutral-400 text-sm">
              No student profiles found. Click Add Student to populate database.
            </div>
          ) : (
            <div className="space-y-5">
              {classStats.map((stat, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-neutral-700">{stat.className}</span>
                    <span className="text-neutral-500 font-medium">
                      {stat.count} {stat.count === 1 ? 'student' : 'students'} • Avg: <span className="text-indigo-600 font-semibold">{stat.avgPct}%</span>
                    </span>
                  </div>
                  {/* Visual CSS Bar */}
                  <div className="w-full bg-neutral-100 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-600 h-full rounded-full transition-all duration-500" 
                      style={{ width: `${stat.avgPct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Performing Academic Achievers */}
        <div id="top-students-card" className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-neutral-800 flex items-center gap-2">
              <Award className="text-amber-500 w-5 h-5" /> Top Academic Performers
            </h2>
          </div>

          {topAchievers.length === 0 ? (
            <div className="text-center py-12 text-neutral-400 text-sm">
              Enroll students to track leadership charts.
            </div>
          ) : (
            <div className="space-y-4">
              {topAchievers.map((student, idx) => {
                const colors = [
                  'bg-amber-50 border-amber-200 text-amber-700',
                  'bg-slate-50 border-slate-200 text-slate-700',
                  'bg-orange-50 border-orange-200 text-orange-700'
                ];
                return (
                  <div
                    key={student.id}
                    className="flex items-center justify-between p-4 rounded-xl border border-neutral-100 hover:border-neutral-200 transition-colors bg-neutral-50/50"
                  >
                    <div className="flex items-center gap-4">
                      {/* Rank badge */}
                      <span className={`w-8 h-8 flex items-center justify-center font-bold text-sm rounded-lg border ${colors[idx] || 'bg-neutral-100 text-neutral-600'}`}>
                        {idx + 1}
                      </span>
                      <div>
                        <h4 className="font-bold text-neutral-800 text-sm">{student.name}</h4>
                        <p className="text-xs text-neutral-500">{student.className} • ID: {student.id}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-extrabold text-neutral-800 bg-white border border-neutral-100 px-2.5 py-1 rounded-lg">
                        {student.percentage}%
                      </span>
                      <button
                        onClick={() => onSelectStudentForReportCard(student.id)}
                        className="p-1 px-2 border border-indigo-100 rounded-lg hover:bg-indigo-50 text-indigo-600 hover:text-indigo-700 font-semibold text-xs transition-colors flex items-center gap-1"
                        title="View Report Card"
                      >
                        Report <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Subject Performance Index */}
      <div id="subject-performance-card" className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-sm">
        <h2 className="text-lg font-bold text-neutral-800 flex items-center gap-2 mb-6">
          <BookOpen className="text-indigo-600 w-5 h-5" /> Subject Performance Indices
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* English */}
          <div className="p-4 rounded-2xl bg-blue-50/30 border border-blue-100/50">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-blue-800 uppercase tracking-wider">English</span>
              <span className="text-[10px] bg-blue-100/70 text-blue-800 px-2 py-0.5 rounded-full font-extrabold">AVG</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-neutral-800">{subjectAverages.english}</span>
              <span className="text-xs text-neutral-400">/ 100</span>
            </div>
            <div className="w-full bg-neutral-200/50 h-2 rounded-full overflow-hidden mt-3">
              <div className="bg-blue-600 h-full rounded-full" style={{ width: `${subjectAverages.english}%` }} />
            </div>
          </div>

          {/* Maths */}
          <div className="p-4 rounded-2xl bg-amber-50/30 border border-amber-100/50">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Maths</span>
              <span className="text-[10px] bg-amber-100/70 text-amber-800 px-2 py-0.5 rounded-full font-extrabold">AVG</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-neutral-800">{subjectAverages.maths}</span>
              <span className="text-xs text-neutral-400">/ 100</span>
            </div>
            <div className="w-full bg-neutral-200/50 h-2 rounded-full overflow-hidden mt-3">
              <div className="bg-amber-500 h-full rounded-full" style={{ width: `${subjectAverages.maths}%` }} />
            </div>
          </div>

          {/* Science */}
          <div className="p-4 rounded-2xl bg-emerald-50/30 border border-emerald-100/50">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Science</span>
              <span className="text-[10px] bg-emerald-100/70 text-emerald-800 px-2 py-0.5 rounded-full font-extrabold">AVG</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-neutral-800">{subjectAverages.science}</span>
              <span className="text-xs text-neutral-400">/ 100</span>
            </div>
            <div className="w-full bg-neutral-200/50 h-2 rounded-full overflow-hidden mt-3">
              <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${subjectAverages.science}%` }} />
            </div>
          </div>

          {/* Computer */}
          <div className="p-4 rounded-2xl bg-purple-50/30 border border-purple-100/50">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-purple-800 uppercase tracking-wider">Computer</span>
              <span className="text-[10px] bg-purple-100/70 text-purple-800 px-2 py-0.5 rounded-full font-extrabold">AVG</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-neutral-800">{subjectAverages.computer}</span>
              <span className="text-xs text-neutral-400">/ 100</span>
            </div>
            <div className="w-full bg-neutral-200/50 h-2 rounded-full overflow-hidden mt-3">
              <div className="bg-purple-600 h-full rounded-full" style={{ width: `${subjectAverages.computer}%` }} />
            </div>
          </div>

          {/* SST */}
          <div className="p-4 rounded-2xl bg-rose-50/30 border border-rose-100/50">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-rose-800 uppercase tracking-wider">SST</span>
              <span className="text-[10px] bg-rose-100/70 text-rose-800 px-2 py-0.5 rounded-full font-extrabold">AVG</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-neutral-800">{subjectAverages.sst}</span>
              <span className="text-xs text-neutral-400">/ 100</span>
            </div>
            <div className="w-full bg-neutral-200/50 h-2 rounded-full overflow-hidden mt-3">
              <div className="bg-rose-600 h-full rounded-full" style={{ width: `${subjectAverages.sst}%` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
