import React, { useState, useRef } from 'react';
import { Printer, ArrowLeft, Award, BookOpen, GraduationCap, ClipboardList, CheckCircle2 } from 'lucide-react';
import { Student } from '../types';

interface ReportCardProps {
  students: Student[];
  selectedStudentId?: string | null;
  onBackToList?: () => void;
}

export default function ReportCard({ students, selectedStudentId, onBackToList }: ReportCardProps) {
  const [activeStudentId, setActiveStudentId] = useState<string>(selectedStudentId || (students[0]?.id || ''));

  const student = students.find((s) => s.id === activeStudentId);

  // If no students in system
  if (students.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-neutral-100 p-12 text-center max-w-xl mx-auto shadow-sm animate-fade-in">
        <ClipboardList className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
        <h3 className="font-bold text-neutral-700 text-lg">No Students Enrolled</h3>
        <p className="text-neutral-400 text-sm mt-2 max-w-sm mx-auto">
          Add student records first on the Add Student page before reviewing official printable report cards.
        </p>
      </div>
    );
  }

  // Calculate scores
  const getReportData = (s: Student) => {
    const total = s.english + s.maths + s.science + (s.computer || 0) + (s.sst || 0);
    const percentage = Number(((total / 500) * 100).toFixed(1));

    // Grade Mapping
    let grade = 'F';
    let remarks = 'Needs improvement. Focus more on basic concepts and seek extra coaching.';
    let textColor = 'text-red-600 bg-red-50';

    if (percentage >= 90) {
      grade = 'A';
      remarks = 'Excellent performance! Keeps showing remarkable attention to detail and outstanding conceptual understanding.';
      textColor = 'text-emerald-700 bg-emerald-50 border-emerald-100';
    } else if (percentage >= 80) {
      grade = 'B';
      remarks = 'Very good scholastic output. Consistent focus on curriculum with admirable critical thinking skills.';
      textColor = 'text-indigo-700 bg-indigo-50 border-indigo-100';
    } else if (percentage >= 70) {
      grade = 'C';
      remarks = 'Satisfactory work. Demonstrates solid competency in most segments, with potential for further acceleration.';
      textColor = 'text-amber-700 bg-amber-50 border-amber-100';
    } else if (percentage >= 60) {
      grade = 'D';
      remarks = 'Passable effort. Clear understanding in elements but needs broader practice across science and mathematical systems.';
      textColor = 'text-orange-700 bg-orange-50 border-orange-100';
    }

    const getSubjectGrade = (mark: number) => {
      if (mark >= 90) return { letter: 'A', class: 'text-emerald-600' };
      if (mark >= 80) return { letter: 'B', class: 'text-indigo-600' };
      if (mark >= 70) return { letter: 'C', class: 'text-amber-600' };
      if (mark >= 60) return { letter: 'D', class: 'text-orange-600' };
      return { letter: 'F', class: 'text-red-500' };
    };

    return { total, percentage, grade, remarks, textColor, getSubjectGrade };
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-in print:bg-white print:p-0 print:m-0 print:shadow-none">
      
      {/* Control Actions (Hidden on Print) */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-neutral-100 shadow-sm print:hidden">
        {/* Navigation Selector */}
        <div className="flex items-center gap-3 shrink-1">
          {onBackToList && (
            <button
              onClick={onBackToList}
              className="p-1.5 border border-neutral-200 hover:bg-neutral-50 rounded-lg text-neutral-500"
              title="Return to Student Directory"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <label className="text-xs font-bold text-neutral-500 uppercase tracking-wider hidden md:block">Select Student:</label>
          <select
            id="report-student-select"
            value={activeStudentId}
            onChange={(e) => setActiveStudentId(e.target.value)}
            className="px-3 py-2 rounded-xl border border-neutral-200 focus:border-indigo-500 bg-white text-sm focus:outline-none min-w-[180px] sm:min-w-[240px]"
          >
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.className})
              </option>
            ))}
          </select>
        </div>

        {/* Print Button */}
        <button
          id="print-card-btn"
          onClick={handlePrint}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-5 rounded-xl text-sm shadow-md active:scale-95 transition-transform flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          <Printer className="w-4 h-4" /> Print Report Card
        </button>
      </div>

      {student && (
        <>
          {/* Main Visual Report Layout */}
          <div 
            id="report-card-printout" 
            className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl border border-neutral-100 shadow-lg relative print:shadow-none print:border-none print:p-0 print:rounded-none"
          >
            {/* Elegant Watermark/Crests */}
            <div className="absolute top-8 right-8 text-neutral-100 pointer-events-none hidden md:block print:hidden">
              <Award className="w-36 h-36" />
            </div>

            {/* School Header Title Block */}
            <div className="text-center pb-8 border-b border-indigo-100 space-y-2">
              <div className="flex justify-center items-center gap-2">
                <GraduationCap className="w-10 h-10 text-indigo-700" />
                <span className="text-sm font-semibold tracking-widest text-indigo-800 uppercase block">Academic Academy</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-serif font-black text-neutral-800">
                OFFICIAL STUDENT REPORT CARD
              </h1>
              <p className="text-xs text-neutral-400 uppercase tracking-widest font-semibold">
                Consolidated Academic Record • Term I
              </p>
            </div>

            {/* Student Metadata Information block */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-8 border-b border-indigo-50">
              <div className="space-y-3">
                <div className="flex gap-4">
                  <span className="text-xs font-semibold text-neutral-400 w-24 uppercase">Student Name:</span>
                  <span className="text-sm font-bold text-neutral-800">{student.name}</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-xs font-semibold text-neutral-400 w-24 uppercase">Student ID:</span>
                  <span className="text-sm font-mono font-extrabold text-neutral-700">{student.id}</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-xs font-semibold text-neutral-400 w-24 uppercase">Email Registered:</span>
                  <span className="text-sm text-neutral-600">{student.email}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex gap-4">
                  <span className="text-xs font-semibold text-neutral-400 w-24 uppercase">Term Period:</span>
                  <span className="text-sm font-bold text-neutral-800">Summer Semester 2026</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-xs font-semibold text-neutral-400 w-24 uppercase">Enrolled Class:</span>
                  <span className="text-sm font-extrabold text-neutral-700">{student.className}</span>
                </div>
                <div className="flex gap-4">
                  <span className="text-xs font-semibold text-neutral-400 w-24 uppercase">Status:</span>
                  <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Pass / Qualified
                  </span>
                </div>
              </div>
            </div>

            {/* Core Term Score Sheet */}
            <div className="py-8 space-y-4">
              <h3 className="text-xs font-bold text-indigo-700 uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4" /> Curriculum Subject Breakdown
              </h3>
              
              <div className="overflow-hidden border border-neutral-100 rounded-2xl">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-neutral-50/70 border-b border-neutral-100 text-xs font-bold text-neutral-500 uppercase tracking-wider">
                      <th className="py-3.5 px-5">Subject Term</th>
                      <th className="py-3.5 px-5 text-center">Maximum Marks</th>
                      <th className="py-3.5 px-5 text-center">Obtained Marks</th>
                      <th className="py-3.5 px-5 text-center">Grade Rating</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-50">
                    {/* English */}
                    <tr>
                      <td className="py-4 px-5 font-semibold text-neutral-800 text-sm">English Language</td>
                      <td className="py-4 px-5 text-center text-neutral-500">100</td>
                      <td className="py-4 px-5 text-center font-extrabold text-neutral-800">{student.english}</td>
                      <td className={`py-4 px-5 text-center font-black ${getReportData(student).getSubjectGrade(student.english).class}`}>
                        {getReportData(student).getSubjectGrade(student.english).letter}
                      </td>
                    </tr>
                    {/* Maths */}
                    <tr>
                      <td className="py-4 px-5 font-semibold text-neutral-800 text-sm">Mathematics</td>
                      <td className="py-4 px-5 text-center text-neutral-500">100</td>
                      <td className="py-4 px-5 text-center font-extrabold text-neutral-800">{student.maths}</td>
                      <td className={`py-4 px-5 text-center font-black ${getReportData(student).getSubjectGrade(student.maths).class}`}>
                        {getReportData(student).getSubjectGrade(student.maths).letter}
                      </td>
                    </tr>
                    {/* Science */}
                    <tr>
                      <td className="py-4 px-5 font-semibold text-neutral-800 text-sm">General Sciences</td>
                      <td className="py-4 px-5 text-center text-neutral-500">100</td>
                      <td className="py-4 px-5 text-center font-extrabold text-neutral-800">{student.science}</td>
                      <td className={`py-4 px-5 text-center font-black ${getReportData(student).getSubjectGrade(student.science).class}`}>
                        {getReportData(student).getSubjectGrade(student.science).letter}
                      </td>
                    </tr>
                    {/* Computer */}
                    <tr>
                      <td className="py-4 px-5 font-semibold text-neutral-800 text-sm">Computer Science</td>
                      <td className="py-4 px-5 text-center text-neutral-500">100</td>
                      <td className="py-4 px-5 text-center font-extrabold text-neutral-800">{student.computer ?? 0}</td>
                      <td className={`py-4 px-5 text-center font-black ${getReportData(student).getSubjectGrade(student.computer ?? 0).class}`}>
                        {getReportData(student).getSubjectGrade(student.computer ?? 0).letter}
                      </td>
                    </tr>
                    {/* SST */}
                    <tr>
                      <td className="py-4 px-5 font-semibold text-neutral-800 text-sm">Social Studies (SST)</td>
                      <td className="py-4 px-5 text-center text-neutral-500">100</td>
                      <td className="py-4 px-5 text-center font-extrabold text-neutral-800">{student.sst ?? 0}</td>
                      <td className={`py-4 px-5 text-center font-black ${getReportData(student).getSubjectGrade(student.sst ?? 0).class}`}>
                        {getReportData(student).getSubjectGrade(student.sst ?? 0).letter}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Results Counters Summary */}
            <div className="grid grid-cols-3 gap-4 py-6 px-5 rounded-2xl bg-indigo-50/20 border border-indigo-100/30">
              <div className="text-center border-r border-neutral-100">
                <span className="text-2xs font-bold text-neutral-400 uppercase tracking-widest block">Total Gathered</span>
                <span id="report-total-marks" className="text-xl md:text-2xl font-black text-neutral-800 mt-1 block">
                  {getReportData(student).total}
                </span>
                <span className="text-3xs font-medium text-neutral-400">out of 500</span>
              </div>
              
              <div className="text-center border-r border-neutral-100">
                <span className="text-2xs font-bold text-neutral-400 uppercase tracking-widest block">Score Percentage</span>
                <span id="report-percentage" className="text-xl md:text-2xl font-black text-neutral-800 mt-1 block">
                  {getReportData(student).percentage}%
                </span>
              </div>

              <div className="text-center">
                <span className="text-2xs font-bold text-neutral-400 uppercase tracking-widest block">Consolidated Grade</span>
                <span id="report-grade" className="text-xl md:text-2xl font-black text-indigo-700 mt-1 block">
                  Grade {getReportData(student).grade}
                </span>
              </div>
            </div>

            {/* Teacher Remarks Box */}
            <div className="pt-8 pb-12 space-y-2">
              <span className="text-2xs font-bold text-neutral-400 uppercase tracking-widest block">Official Instructor Evaluation Remarks:</span>
              <p className="text-sm font-medium text-neutral-600 bg-neutral-50 px-5 py-4 rounded-2xl italic border border-neutral-100 leading-relaxed">
                "{getReportData(student).remarks}"
              </p>
            </div>

            {/* Signature Authentication Row */}
            <div className="grid grid-cols-2 gap-16 pt-12 border-t border-neutral-100">
              <div className="text-center space-y-1">
                <div className="h-10 flex items-end justify-center">
                  <div className="w-32 border-b border-neutral-300 font-serif italic text-xs text-neutral-400 select-none">
                    Admin Office
                  </div>
                </div>
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                  Class Homeroom Coordinator
                </p>
              </div>

              <div className="text-center space-y-1">
                <div className="h-10 flex items-end justify-center">
                  <div className="w-32 border-b border-neutral-300 font-serif italic text-xs text-indigo-800 select-none">
                    M. Archbold
                  </div>
                </div>
                <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                  Principal of Academy
                </p>
              </div>
            </div>

          </div>
        </>
      )}
    </div>
  );
}
