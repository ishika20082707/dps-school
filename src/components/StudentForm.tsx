import React, { useState, useEffect } from 'react';
import { Save, UserPlus, Sparkles, CheckCircle2 } from 'lucide-react';
import { Student } from '../types';

interface StudentFormProps {
  onSave: (student: Student) => boolean; // returns true if success, false if ID duplicate
  existingStudent?: Student | null; // For edit mode
  existingIds: string[];
}

export default function StudentForm({ onSave, existingStudent, existingIds }: StudentFormProps) {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    className: 'Class 10',
    english: '',
    maths: '',
    science: '',
    computer: '',
    sst: '',
    email: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Auto-populate when editing
  useEffect(() => {
    if (existingStudent) {
      setFormData({
        id: existingStudent.id,
        name: existingStudent.name,
        className: existingStudent.className,
        english: existingStudent.english.toString(),
        maths: existingStudent.maths.toString(),
        science: existingStudent.science.toString(),
        computer: (existingStudent.computer ?? '').toString(),
        sst: (existingStudent.sst ?? '').toString(),
        email: existingStudent.email,
      });
      setErrors({});
    } else {
      setFormData({
        id: '',
        name: '',
        className: 'Class 10',
        english: '',
        maths: '',
        science: '',
        computer: '',
        sst: '',
        email: '',
      });
      setErrors({});
    }
  }, [existingStudent]);

  // Form Field Validation
  const validate = () => {
    const newErrors: Record<string, string> = {};

    // ID Validation (if not in edit mode, must be unique)
    if (!formData.id.trim()) {
      newErrors.id = 'Student ID is required';
    } else if (!existingStudent && existingIds.includes(formData.id.trim())) {
      newErrors.id = 'This Student ID already exists in the database';
    } else if (!/^[A-Za-z0-9-]+$/.test(formData.id.trim())) {
      newErrors.id = 'ID must only contain letters, numbers, or dashes';
    }

    // Name Validation
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Name must be at least 3 characters';
    }

    // Email Validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address';
    }

    // Subject Marks Validation
    const validateMark = (val: string, subject: string) => {
      if (val === '') {
        newErrors[subject] = 'Marks is required';
      } else {
        const markNum = Number(val);
        if (isNaN(markNum) || markNum < 0 || markNum > 100) {
          newErrors[subject] = 'Marks must be an integer between 0 and 100';
        }
      }
    };

    validateMark(formData.english, 'english');
    validateMark(formData.maths, 'maths');
    validateMark(formData.science, 'science');
    validateMark(formData.computer, 'computer');
    validateMark(formData.sst, 'sst');

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field-specific error as user types
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const studentToSave: Student = {
      id: formData.id.trim(),
      name: formData.name.trim(),
      className: formData.className,
      english: Math.round(Number(formData.english)),
      maths: Math.round(Number(formData.maths)),
      science: Math.round(Number(formData.science)),
      computer: Math.round(Number(formData.computer)),
      sst: Math.round(Number(formData.sst)),
      email: formData.email.trim(),
    };

    const isSuccess = onSave(studentToSave);

    if (isSuccess) {
      setToastMessage(existingStudent ? 'Student details updated successfully!' : 'New student registered successfully!');
      setTimeout(() => setToastMessage(null), 3000);

      // Reset form if in Add Mode
      if (!existingStudent) {
        setFormData({
          id: '',
          name: '',
          className: 'Class 10',
          english: '',
          maths: '',
          science: '',
          computer: '',
          sst: '',
          email: '',
        });
      }
    } else {
      setErrors((prev) => ({ ...prev, id: 'Database rejection: Student ID already exists.' }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      {/* Header card with styling */}
      <div className="bg-gradient-to-r from-teal-500 to-indigo-600 p-6 rounded-2xl text-white shadow-md flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-teal-200" />
            <h2 className="text-xl font-bold">
              {existingStudent ? 'Modify Academic Profile' : 'Student Enrollment Form'}
            </h2>
          </div>
          <p className="text-teal-50 text-xs">
            {existingStudent
              ? `Updating academic logs for ID: ${existingStudent.id}`
              : 'Add standard student credentials, grades, and communication lines below.'}
          </p>
        </div>
        <div className="hidden sm:block p-3 bg-white/10 rounded-xl">
          <UserPlus className="w-8 h-8" />
        </div>
      </div>

      {toastMessage && (
        <div id="toast-success" className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl flex items-center gap-3 animate-slide-up shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Main Form container */}
      <div className="bg-white p-8 rounded-2xl border border-neutral-100 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Student ID */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-neutral-700">
                Student ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="id"
                disabled={!!existingStudent}
                value={formData.id}
                onChange={handleInputChange}
                placeholder="e.g. S-101"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                  existingStudent
                    ? 'bg-neutral-100 text-neutral-500 border-neutral-200 cursor-not-allowed'
                    : errors.id
                    ? 'border-red-400 focus:border-red-500 bg-red-50/10'
                    : 'border-neutral-200 focus:border-indigo-500 hover:border-neutral-300'
                }`}
              />
              {errors.id && <p className="text-xs text-red-500 font-medium">{errors.id}</p>}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-neutral-700">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="student@school.com"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                  errors.email
                    ? 'border-red-400 focus:border-red-500 bg-red-50/10'
                    : 'border-neutral-200 focus:border-indigo-500 hover:border-neutral-300'
                }`}
              />
              {errors.email && <p className="text-xs text-red-500 font-medium">{errors.email}</p>}
            </div>

            {/* Student Name */}
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-semibold text-neutral-700">
                Student Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter student first and last name"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                  errors.name
                    ? 'border-red-400 focus:border-red-500 bg-red-50/10'
                    : 'border-neutral-200 focus:border-indigo-500 hover:border-neutral-300'
                }`}
              />
              {errors.name && <p className="text-xs text-red-500 font-medium">{errors.name}</p>}
            </div>

            {/* Class */}
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-semibold text-neutral-700">
                School Class / Grade <span className="text-red-500">*</span>
              </label>
              <select
                name="className"
                value={formData.className}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 rounded-xl border border-neutral-200 focus:border-indigo-500 hover:border-neutral-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="Class 10">Class 10 (Senior High)</option>
                <option value="Class 9">Class 9 (Junior High)</option>
                <option value="Class 8">Class 8 (Middle Grade)</option>
                <option value="Class 7">Class 7 (Primary Senior)</option>
              </select>
            </div>
          </div>

          {/* Academic Mark Breakdown (English, Maths, Science, Computer, SST) */}
          <div className="border-t border-neutral-100 pt-6 mt-6 space-y-4">
            <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider">Academic Term Marks (Out of 100)</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {/* English Marks */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-neutral-600 uppercase">
                  English Language <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="english"
                  min="0"
                  max="100"
                  value={formData.english}
                  onChange={handleInputChange}
                  placeholder="0 - 100"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                    errors.english
                      ? 'border-red-400 focus:border-red-500 bg-red-50/10'
                      : 'border-neutral-200 focus:border-indigo-500 hover:border-neutral-300'
                  }`}
                />
                {errors.english && <p className="text-xs text-red-500 font-medium">{errors.english}</p>}
              </div>

              {/* Mathematics Marks */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-neutral-600 uppercase">
                  Mathematics <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="maths"
                  min="0"
                  max="100"
                  value={formData.maths}
                  onChange={handleInputChange}
                  placeholder="0 - 100"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                    errors.maths
                      ? 'border-red-400 focus:border-red-500 bg-red-50/10'
                      : 'border-neutral-200 focus:border-indigo-500 hover:border-neutral-300'
                  }`}
                />
                {errors.maths && <p className="text-xs text-red-500 font-medium">{errors.maths}</p>}
              </div>

              {/* Science Marks */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-neutral-600 uppercase">
                  Science <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="science"
                  min="0"
                  max="100"
                  value={formData.science}
                  onChange={handleInputChange}
                  placeholder="0 - 100"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                    errors.science
                      ? 'border-red-400 focus:border-red-500 bg-red-50/10'
                      : 'border-neutral-200 focus:border-indigo-500 hover:border-neutral-300'
                  }`}
                />
                {errors.science && <p className="text-xs text-red-500 font-medium">{errors.science}</p>}
              </div>

              {/* Computer Marks */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-neutral-600 uppercase">
                  Computer <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="computer"
                  min="0"
                  max="100"
                  value={formData.computer}
                  onChange={handleInputChange}
                  placeholder="0 - 100"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                    errors.computer
                      ? 'border-red-400 focus:border-red-500 bg-red-50/10'
                      : 'border-neutral-200 focus:border-indigo-500 hover:border-neutral-300'
                  }`}
                />
                {errors.computer && <p className="text-xs text-red-500 font-medium">{errors.computer}</p>}
              </div>

              {/* SST Marks */}
              <div className="space-y-2 col-span-1 sm:col-span-2 md:col-span-1">
                <label className="block text-xs font-bold text-neutral-600 uppercase">
                  SST <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="sst"
                  min="0"
                  max="100"
                  value={formData.sst}
                  onChange={handleInputChange}
                  placeholder="0 - 100"
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
                    errors.sst
                      ? 'border-red-400 focus:border-red-500 bg-red-50/10'
                      : 'border-neutral-200 focus:border-indigo-500 hover:border-neutral-300'
                  }`}
                />
                {errors.sst && <p className="text-xs text-red-500 font-medium">{errors.sst}</p>}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-4 justify-end border-t border-neutral-100 pt-6 mt-6">
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5 px-6 rounded-xl text-sm shadow-md hover:shadow-lg transition-transform duration-150 active:scale-95 flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {existingStudent ? 'Update Report' : 'Save & Register Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
