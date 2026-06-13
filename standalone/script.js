// Standalone Vanilla JavaScript logic for Student Report Card CRUD
// Persisted purely in Local Storage

const DEFAULT_STANDALONE_STUDENTS = [
  { id: 'S-101', name: 'Ishika Mishra', className: 'Class 10', english: 92, maths: 95, science: 89, email: 'ishika.mishra@academy.com' },
  { id: 'S-102', name: 'David Beckham', className: 'Class 9', english: 78, maths: 88, science: 82, email: 'david.b@academy.com' },
  { id: 'S-103', name: 'Aarav Sharma', className: 'Class 10', english: 95, maths: 99, science: 97, email: 'aarav.sharma@academy.com' },
  { id: 'S-104', name: 'Sophia Martinez', className: 'Class 8', english: 84, maths: 72, science: 80, email: 'sophia.m@academy.com' },
  { id: 'S-105', name: 'James Peterson', className: 'Class 7', english: 62, maths: 58, science: 65, email: 'james.p@academy.com' },
];

let studentsList = [];
let editingStudentId = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  const stored = localStorage.getItem('school_students');
  if (stored) {
    try {
      studentsList = JSON.parse(stored);
    } catch (e) {
      studentsList = [...DEFAULT_STANDALONE_STUDENTS];
    }
  } else {
    studentsList = [...DEFAULT_STANDALONE_STUDENTS];
    localStorage.setItem('school_students', JSON.stringify(studentsList));
  }

  // Refresh icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Initial render calls
  updateDashboard();
  renderStudentList();
  populateReportDropdown();
  renderReportCard();
});

// Sync data helper
function saveToLocalStorage() {
  localStorage.setItem('school_students', JSON.stringify(studentsList));
  updateDashboard();
  renderStudentList();
  populateReportDropdown();
  renderReportCard();
}

// Switch navigation tabs
function switchTab(tabId) {
  const contents = document.querySelectorAll('.tab-content');
  contents.forEach(el => el.classList.add('hidden'));

  const targetSec = document.getElementById(`tab-${tabId}`);
  if (targetSec) {
    targetSec.classList.remove('hidden');
    targetSec.classList.add('animate-fade-in');
  }

  // Update tabs visual style state
  const navBtns = document.querySelectorAll('.nav-btn');
  navBtns.forEach(btn => {
    btn.className = 'nav-btn flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-50';
  });

  const activeBtn = document.getElementById(`nav-${tabId}`);
  if (activeBtn) {
    activeBtn.className = 'nav-btn flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-indigo-700 bg-indigo-50';
  }

  // Clean editing form state if swerving away
  if (tabId !== 'add-student') {
    resetFormState();
  }
}

// Toast Alert banner
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  const msgEl = document.getElementById('toast-message');
  const indicator = document.getElementById('toast-indicator');

  msgEl.innerText = message;
  if (type === 'success') {
    toast.className = 'fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-lg flex items-center gap-3 bg-white border border-emerald-100 text-emerald-800 transition-all duration-300 transform translate-y-0 opacity-100';
    indicator.className = 'w-2.5 h-2.5 rounded-full bg-emerald-500';
  } else {
    toast.className = 'fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-lg flex items-center gap-3 bg-white border border-rose-100 text-rose-800 transition-all duration-300 transform translate-y-0 opacity-100';
    indicator.className = 'w-2.5 h-2.5 rounded-full bg-rose-500';
  }

  setTimeout(() => {
    toast.className = 'fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-lg flex items-center gap-3 bg-white border border-emerald-100 text-emerald-800 transition-all duration-300 transform translate-y-20 opacity-0 pointer-events-none';
  }, 3000);
}

// Update counters & charts inside the Dashboard
function updateDashboard() {
  const total = studentsList.length;
  document.getElementById('stat-total').innerText = total;

  if (total === 0) {
    document.getElementById('stat-highest').innerText = 'N/A';
    document.getElementById('stat-avg').innerText = 'N/A';
    document.getElementById('class-distribution-list').innerHTML = `<div class="text-xs text-neutral-400 py-4">No enrolled student profiles.</div>`;
    document.getElementById('top-performers-list').innerHTML = `<div class="text-xs text-neutral-400 py-4">No academic leaderboards.</div>`;
    return;
  }

  // Percentage list
  const percentages = studentsList.map(s => {
    const sum = s.english + s.maths + s.science;
    return Number(((sum / 300) * 100).toFixed(1));
  });

  const highest = Math.max(...percentages);
  const avg = Number((percentages.reduce((sum, p) => sum + p, 0) / total).toFixed(1));

  document.getElementById('stat-highest').innerText = `${highest}%`;
  document.getElementById('stat-avg').innerText = `${avg}%`;

  // Top performers
  const mapped = studentsList.map((s, idx) => {
    const sum = s.english + s.maths + s.science;
    const pct = Number(((sum / 300) * 100).toFixed(1));
    return { ...s, pct };
  }).sort((a, b) => b.pct - a.pct).slice(0, 3);

  let performersHtml = '';
  mapped.forEach((s, idx) => {
    performersHtml += `
      <div class="flex items-center justify-between p-3 rounded-xl bg-neutral-50 border border-neutral-100 text-xs">
        <div class="flex items-center gap-3">
          <span class="w-6 h-6 flex items-center justify-center font-bold bg-indigo-50 border border-indigo-100 text-indigo-700 rounded">${idx + 1}</span>
          <div>
            <span class="font-bold text-neutral-800">${s.name}</span>
            <span class="text-neutral-400 block">${s.className}</span>
          </div>
        </div>
        <span class="font-extrabold text-neutral-800 bg-white border border-neutral-200 px-2.5 py-1 rounded-lg">${s.pct}%</span>
      </div>
    `;
  });
  document.getElementById('top-performers-list').innerHTML = performersHtml;

  // Class aggregation
  const classes = {};
  studentsList.forEach(s => {
    if (!classes[s.className]) classes[s.className] = 0;
    classes[s.className] += 1;
  });

  let classHtml = '';
  Object.keys(classes).forEach(cls => {
    const pctBar = Math.min((classes[cls] / total) * 100, 100);
    classHtml += `
      <div class="space-y-1">
        <div class="flex justify-between text-xs font-semibold">
          <span class="text-neutral-700">${cls}</span>
          <span class="text-neutral-500">${classes[cls]} student(s)</span>
        </div>
        <div class="w-full bg-neutral-100 h-2 rounded-full overflow-hidden">
          <div class="bg-indigo-600 h-full rounded-full" style="width: ${pctBar}%"></div>
        </div>
      </div>
    `;
  });
  document.getElementById('class-distribution-list').innerHTML = classHtml;
}

// Student Form Actions (Add & Update)
function handleFormSubmit(e) {
  e.preventDefault();

  const id = document.getElementById('student-id').value.trim();
  const name = document.getElementById('student-name').value.trim();
  const email = document.getElementById('student-email').value.trim();
  const className = document.getElementById('student-class').value;
  const english = Math.round(Number(document.getElementById('marks-english').value));
  const maths = Math.round(Number(document.getElementById('marks-maths').value));
  const science = Math.round(Number(document.getElementById('marks-science').value));

  // Check unique ID if in add mode
  if (!editingStudentId) {
    const idExists = studentsList.some(s => s.id.toLowerCase() === id.toLowerCase());
    if (idExists) {
      document.getElementById('err-id').innerText = 'Student ID already active.';
      document.getElementById('err-id').classList.remove('hidden');
      return;
    }
  }

  const payload = { id, name, email, className, english, maths, science };

  if (editingStudentId) {
    studentsList = studentsList.map(s => s.id === editingStudentId ? payload : s);
    showToast(`Profile for ${name} updated successfully!`);
  } else {
    studentsList.push(payload);
    showToast(`Registered new student ${name}!`);
  }

  saveToLocalStorage();
  switchTab('student-list');
}

function cancelForm() {
  switchTab('student-list');
}

function resetFormState() {
  editingStudentId = null;
  document.getElementById('student-form').reset();
  document.getElementById('student-id').placeholder = 'e.g. S-101';
  document.getElementById('student-id').disabled = false;
  document.getElementById('form-title').innerHTML = `<i data-lucide="user-plus" class="text-teal-200"></i> Student Enrollment Form`;
  document.getElementById('err-id').classList.add('hidden');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

// Render dynamic tables
function renderStudentList() {
  const tbody = document.getElementById('student-list-tbody');
  const search = document.getElementById('search-input').value.toLowerCase();
  const clsFilter = document.getElementById('filter-class').value;

  const data = studentsList.filter(s => {
    const mSearch = s.name.toLowerCase().includes(search) || s.id.toLowerCase().includes(search) || s.email.toLowerCase().includes(search);
    const mClass = clsFilter === 'All' || s.className === clsFilter;
    return mSearch && mClass;
  });

  if (data.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" class="py-12 text-center text-neutral-400 text-xs font-semibold">
          No matches found. Populate student datasets.
        </td>
      </tr>
    `;
    return;
  }

  let rowHtml = '';
  data.forEach(s => {
    const total = s.english + s.maths + s.science;
    const pct = Number(((total / 300) * 100).toFixed(1));

    let badgeColor = 'bg-rose-50 text-rose-700 border-rose-100';
    if (pct >= 90) badgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-100';
    else if (pct >= 75) badgeColor = 'bg-indigo-50 text-indigo-700 border-indigo-100';
    else if (pct >= 60) badgeColor = 'bg-amber-50 text-amber-700 border-amber-100';

    rowHtml += `
      <tr class="hover:bg-neutral-50/50 group">
        <td class="py-4 px-6 font-mono text-xs font-semibold text-neutral-500">${s.id}</td>
        <td class="py-4 px-6">
          <p class="font-bold text-neutral-800">${s.name}</p>
          <p class="text-xs text-neutral-400">${s.email}</p>
        </td>
        <td class="py-4 px-6"><span class="bg-neutral-100 px-2.5 py-1 rounded-lg text-xs font-semibold text-neutral-600">${s.className}</span></td>
        <td class="py-4 px-6 text-center font-mono text-xs">
          <span class="text-blue-600 font-bold">${s.english}</span> / 
          <span class="text-amber-600 font-bold">${s.maths}</span> / 
          <span class="text-emerald-600 font-bold">${s.science}</span>
        </td>
        <td class="py-4 px-6 text-center font-black">${total}<span class="text-3xs text-neutral-400">/300</span></td>
        <td class="py-4 px-6 text-center"><span class="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-black border ${badgeColor}">${pct}%</span></td>
        <td class="py-4 px-6 text-right">
          <div class="flex items-center justify-end gap-2">
            <button onclick="viewReportCardStandalone('${s.id}')" class="p-1 px-1.5 border border-indigo-100 text-indigo-600 hover:bg-indigo-50 rounded-lg" title="Report card"><i data-lucide="clipboard-list" class="w-4 h-4"></i></button>
            <button onclick="editStudentStandalone('${s.id}')" class="p-1 px-1.5 border border-amber-100 text-amber-600 hover:bg-amber-50 rounded-lg" title="Edit info"><i data-lucide="edit" class="w-4 h-4"></i></button>
            <button onclick="deleteStudentStandalone('${s.id}', '${s.name}')" class="p-1 px-1.5 border border-rose-100 text-rose-600 hover:bg-rose-50 rounded-lg" title="Delete record"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
          </div>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = rowHtml;
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

// Edit handler
function editStudentStandalone(id) {
  const s = studentsList.find(item => item.id === id);
  if (!s) return;

  editingStudentId = id;

  document.getElementById('student-id').value = s.id;
  document.getElementById('student-id').disabled = true;
  document.getElementById('student-name').value = s.name;
  document.getElementById('student-email').value = s.email;
  document.getElementById('student-class').value = s.className;
  document.getElementById('marks-english').value = s.english;
  document.getElementById('marks-maths').value = s.maths;
  document.getElementById('marks-science').value = s.science;

  document.getElementById('form-title').innerHTML = `<i data-lucide="edit" class="text-teal-200"></i> Update Academic Profile for ${s.name}`;

  if (typeof lucide !== 'undefined') lucide.createIcons();
  switchTab('add-student');
}

// Delete handler
function deleteStudentStandalone(id, name) {
  if (confirm(`Remove student ${name} from records permanently?`)) {
    studentsList = studentsList.filter(s => s.id !== id);
    showToast(`Removed record for ${name}.`, 'danger');
    saveToLocalStorage();
  }
}

// Navigation to Report direct
function viewReportCardStandalone(id) {
  document.getElementById('report-student-select').value = id;
  switchTab('report-cards');
  renderReportCard();
}

// Populate dropdown select items
function populateReportDropdown() {
  const select = document.getElementById('report-student-select');
  if (!select) return;

  if (studentsList.length === 0) {
    select.innerHTML = `<option value="">No Active Students</option>`;
    return;
  }

  let options = '';
  studentsList.forEach(s => {
    options += `<option value="${s.id}">${s.name} (${s.className})</option>`;
  });
  select.innerHTML = options;
}

function handleReportSelect() {
  renderReportCard();
}

// Render selected report card layout
function renderReportCard() {
  const select = document.getElementById('report-student-select');
  if (!select) return;

  const activeId = select.value;
  const s = studentsList.find(item => item.id === activeId);

  if (!s) {
    // Fill mockup with empty indicators
    return;
  }

  const total = s.english + s.maths + s.science;
  const pct = Number(((total / 300) * 100).toFixed(1));

  let grade = 'F';
  let remarks = 'Needs improvement. Focus more on basic concepts and seek extra coaching.';
  if (pct >= 90) {
    grade = 'A';
    remarks = 'Excellent performance! Keeps showing remarkable attention to detail and outstanding conceptual understanding.';
  } else if (pct >= 80) {
    grade = 'B';
    remarks = 'Very good scholastic output. Consistent focus on curriculum with admirable critical thinking skills.';
  } else if (pct >= 70) {
    grade = 'C';
    remarks = 'Satisfactory work. Demonstrates solid competency in most segments, with potential for further acceleration.';
  } else if (pct >= 60) {
    grade = 'D';
    remarks = 'Passable effort. Clear understanding in elements but needs broader practice across science and mathematical systems.';
  }

  const getSubGradeLetter = (mark) => {
    if (mark >= 90) return 'A';
    if (mark >= 80) return 'B';
    if (mark >= 70) return 'C';
    if (mark >= 60) return 'D';
    return 'F';
  };

  document.getElementById('rep-name').innerText = s.name;
  document.getElementById('rep-id').innerText = s.id;
  document.getElementById('rep-class').innerText = s.className;
  document.getElementById('rep-email').innerText = s.email;

  document.getElementById('rep-score-english').innerText = s.english;
  document.getElementById('rep-score-maths').innerText = s.maths;
  document.getElementById('rep-score-science').innerText = s.science;

  document.getElementById('rep-grade-english').innerText = getSubGradeLetter(s.english);
  document.getElementById('rep-grade-maths').innerText = getSubGradeLetter(s.maths);
  document.getElementById('rep-grade-science').innerText = getSubGradeLetter(s.science);

  document.getElementById('rep-total').innerText = total;
  document.getElementById('rep-percentage').innerText = `${pct}%`;
  document.getElementById('rep-con-grade').innerText = `Grade ${grade}`;
  document.getElementById('rep-remarks').innerText = `"${remarks}"`;
}
