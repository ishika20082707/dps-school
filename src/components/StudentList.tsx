import React, { useState } from 'react';
import { Search, Filter, Edit, Trash2, Award, ClipboardList, Info, Trash } from 'lucide-react';
import { Student } from '../types';

interface StudentListProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (studentId: string) => void;
  onViewReport: (studentId: string) => void;
}

export default function StudentList({ students, onEdit, onDelete, onViewReport }: StudentListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [classFilter, setClassFilter] = useState('All');

  // Helper calculations
  const getTotals = (student: Student) => {
    const total = student.english + student.maths + student.science + (student.computer || 0) + (student.sst || 0);
    const percentage = Number(((total / 500) * 100).toFixed(1));
    return { total, percentage };
  };

  // Filter students
  const filteredStudents = students.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = classFilter === 'All' || s.className === classFilter;
    return matchesSearch && matchesClass;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Title section with quick analytics */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 id="student-list-header" className="text-2xl font-black text-neutral-800">
            Registered Class Records
          </h2>
          <p className="text-sm text-neutral-500">
            Search, filter, edit, or delete student academic metrics profiles.
          </p>
        </div>
        <div className="text-right text-xs text-neutral-400 font-medium">
          Showing {filteredStudents.length} of {students.length} students
        </div>
      </div>

      {/* Control panel: Search and Filter */}
      <div className="bg-white p-4 rounded-2xl border border-neutral-100 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search */}
        <div className="relative md:col-span-2">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5 pointer-events-none" />
          <input
            id="student-search-input"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by student name, ID code, or email..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-neutral-200 focus:border-indigo-500 hover:border-neutral-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-colors"
          />
        </div>

        {/* Filter */}
        <div className="relative">
          <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4 pointer-events-none" />
          <select
            id="student-class-filter"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 focus:border-indigo-500 hover:border-neutral-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 cursor-pointer appearance-none shadow-sm"
          >
            <option value="All">All School Classes</option>
            <option value="Class 10">Class 10</option>
            <option value="Class 9">Class 9</option>
            <option value="Class 8">Class 8</option>
            <option value="Class 7">Class 7</option>
          </select>
        </div>
      </div>

      {/* Table view */}
      {filteredStudents.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-neutral-200 p-12 text-center">
          <Info className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
          <h3 className="font-bold text-neutral-700 text-base">No Matching Student Found</h3>
          <p className="text-neutral-400 text-sm mt-1">
            Try correcting spelling keywords or change your class filters.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-neutral-50/75 border-b border-neutral-100 text-xs font-bold text-neutral-500 uppercase tracking-wider">
                  <th className="py-4 px-6">ID</th>
                  <th className="py-4 px-6">Full Name</th>
                  <th className="py-4 px-6">Class / Grade</th>
                  <th className="py-4 px-6 text-center">Subject Scores (E/M/S/C/SST)</th>
                  <th className="py-4 px-6 text-center">Total Marks</th>
                  <th className="py-4 px-6 text-center">Percentage</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-sm">
                {filteredStudents.map((s) => {
                  const { total, percentage } = getTotals(s);

                  // Distinct dynamic colors for rank percentages
                  let badgeColor = 'bg-rose-50 text-rose-700 border-rose-100';
                  if (percentage >= 90) badgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-100';
                  else if (percentage >= 75) badgeColor = 'bg-indigo-50 text-indigo-700 border-indigo-100';
                  else if (percentage >= 60) badgeColor = 'bg-amber-50 text-amber-700 border-amber-100';

                  return (
                    <tr key={s.id} className="hover:bg-neutral-50/50 transition-colors group">
                      {/* Student ID */}
                      <td className="py-4 px-6 font-mono font-semibold text-neutral-600 text-xs">
                        {s.id}
                      </td>

                      {/* Name & Email detail */}
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-bold text-neutral-800 group-hover:text-indigo-600 transition-colors">
                            {s.name}
                          </p>
                          <p className="text-xs text-neutral-400 font-medium">
                            {s.email}
                          </p>
                        </div>
                      </td>

                      {/* Class */}
                      <td className="py-4 px-6">
                        <span className="font-semibold text-neutral-700 bg-neutral-100 px-2.5 py-1 rounded-lg text-xs">
                          {s.className}
                        </span>
                      </td>

                      {/* Score breakups */}
                      <td className="py-4 px-6 text-center font-mono text-xs text-neutral-500 whitespace-nowrap">
                        <span className="font-bold text-blue-600" title="English">{s.english}</span>
                        <span className="text-neutral-300 mx-1">/</span>
                        <span className="font-bold text-amber-600" title="Mathematics">{s.maths}</span>
                        <span className="text-neutral-300 mx-1">/</span>
                        <span className="font-bold text-emerald-600" title="Science">{s.science}</span>
                        <span className="text-neutral-300 mx-1">/</span>
                        <span className="font-bold text-purple-600" title="Computer">{s.computer ?? 0}</span>
                        <span className="text-neutral-300 mx-1">/</span>
                        <span className="font-bold text-rose-600" title="SST">{s.sst ?? 0}</span>
                      </td>

                      {/* Total Marks */}
                      <td className="py-4 px-6 text-center">
                        <span className="font-extrabold text-neutral-700">{total}</span>
                        <span className="text-neutral-400 text-xs">/500</span>
                      </td>

                      {/* Percentage */}
                      <td className="py-4 px-6 text-center">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-extrabold border ${badgeColor}`}>
                          {percentage}%
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => onViewReport(s.id)}
                            className="p-1.5 border border-indigo-100 rounded-lg hover:bg-indigo-50 text-indigo-600 transition-colors"
                            title="Generate Report Card"
                          >
                            <ClipboardList className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onEdit(s)}
                            className="p-1.5 border border-amber-100 rounded-lg hover:bg-amber-50 text-amber-600 transition-colors"
                            title="Edit Student Info"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Are you sure you want to delete ${s.name}'s school profile? This cannot be undone.`)) {
                                onDelete(s.id);
                              }
                            }}
                            className="p-1.5 border border-rose-100 rounded-lg hover:bg-rose-50 text-rose-600 transition-colors"
                            title="Delete Student Record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
