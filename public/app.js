const DERIVED_COLUMN_NAMES = new Set([
  'total', 'total_marks', 'total marks',
  'average', 'average_marks', 'average marks', 'avg',
  'percentage', 'percent', 'pct',
  'grade', 'performance_tier', 'performance tier',
  'status', 'rank', 's.no', 'sno', 'sl.no', 'serial',
]);

const CHART_COLORS = [
  '#0ea5e9', '#6366f1', '#10b981', '#f59e0b',
  '#ec4899', '#8b5cf6', '#14b8a6', '#f97316',
];

const SAMPLE_DATASET_ROWS = [
  { Student_ID: 'STU001', Student_Name: 'Rahul', Section: 'A', Python: 85, Maths: 90, Science: 78, English: 88 },
  { Student_ID: 'STU002', Student_Name: 'Priya', Section: 'A', Python: 92, Maths: 95, Science: 89, English: 91 },
  { Student_ID: 'STU003', Student_Name: 'Aman', Section: 'B', Python: 65, Maths: 70, Science: 75, English: 68 },
  { Student_ID: 'STU004', Student_Name: 'Sneha', Section: 'A', Python: 88, Maths: 82, Science: 91, English: 85 },
  { Student_ID: 'STU005', Student_Name: 'Arjun', Section: 'B', Python: 72, Maths: 68, Science: 80, English: 75 },
  { Student_ID: 'STU006', Student_Name: 'Ananya', Section: 'A', Python: 96, Maths: 89, Science: 74, English: 63 },
  { Student_ID: 'STU007', Student_Name: 'Vikram', Section: 'C', Python: 52, Maths: 39, Science: 78, English: 86 },
  { Student_ID: 'STU008', Student_Name: 'Kavya', Section: 'A', Python: 67, Maths: 58, Science: 93, English: 91 },
  { Student_ID: 'STU009', Student_Name: 'Rohan', Section: 'B', Python: 89, Maths: 84, Science: 62, English: 54 },
  { Student_ID: 'STU010', Student_Name: 'Meera', Section: 'A', Python: 78, Maths: 64, Science: 95, English: 88 },
  { Student_ID: 'STU011', Student_Name: 'Siddharth', Section: 'C', Python: 44, Maths: 35, Science: 68, English: 74 },
  { Student_ID: 'STU012', Student_Name: 'Neha', Section: 'B', Python: 61, Maths: 76, Science: 87, English: 92 },
  { Student_ID: 'STU013', Student_Name: 'Aditya', Section: 'B', Python: 93, Maths: 91, Science: 69, English: 59 },
  { Student_ID: 'STU014', Student_Name: 'Pooja', Section: 'A', Python: 71, Maths: 88, Science: 92, English: 66 },
  { Student_ID: 'STU015', Student_Name: 'Karan', Section: 'C', Python: 77, Maths: 42, Science: 59, English: 81 },
  { Student_ID: 'STU016', Student_Name: 'Divya', Section: 'B', Python: 58, Maths: 63, Science: 85, English: 94 },
  { Student_ID: 'STU017', Student_Name: 'Nikhil', Section: 'C', Python: 84, Maths: 49, Science: 53, English: 46 },
  { Student_ID: 'STU018', Student_Name: 'Ishita', Section: 'A', Python: 81, Maths: 72, Science: 94, English: 96 },
  { Student_ID: 'STU019', Student_Name: 'Varun', Section: 'B', Python: 90, Maths: 86, Science: 57, English: 62 },
  { Student_ID: 'STU020', Student_Name: 'Tanvi', Section: 'A', Python: 64, Maths: 79, Science: 89, English: 87 },
  { Student_ID: 'STU021', Student_Name: 'Harsh', Section: 'C', Python: 38, Maths: 31, Science: 64, English: 58 },
  { Student_ID: 'STU022', Student_Name: 'Riya', Section: 'B', Python: 73, Maths: 55, Science: 86, English: 90 },
  { Student_ID: 'STU023', Student_Name: 'Manish', Section: 'C', Python: 82, Maths: 47, Science: 61, English: 52 },
  { Student_ID: 'STU024', Student_Name: 'Shreya', Section: 'A', Python: 94, Maths: 92, Science: 87, English: 95 },
  { Student_ID: 'STU025', Student_Name: 'Deepak', Section: 'B', Python: 59, Maths: 74, Science: 81, English: 61 },
  { Student_ID: 'STU026', Student_Name: 'Nandini', Section: 'A', Python: 75, Maths: 61, Science: 90, English: 93 },
  { Student_ID: 'STU027', Student_Name: 'Gaurav', Section: 'C', Python: 48, Maths: 56, Science: 72, English: 45 },
  { Student_ID: 'STU028', Student_Name: 'Kriti', Section: 'B', Python: 87, Maths: 77, Science: 68, English: 84 },
  { Student_ID: 'STU029', Student_Name: 'Yash', Section: 'C', Python: 41, Maths: 34, Science: 55, English: 67 },
  { Student_ID: 'STU030', Student_Name: 'Simran', Section: 'A', Python: 86, Maths: 94, Science: 79, English: 73 },
  { Student_ID: 'STU031', Student_Name: 'Aarav', Section: 'B', Python: 80, Maths: 74, Science: 83, English: 64 },
  { Student_ID: 'STU032', Student_Name: 'Bhavna', Section: 'A', Python: 76, Maths: 97, Science: 91, English: 82 },
  { Student_ID: 'STU033', Student_Name: 'Chirag', Section: 'C', Python: 62, Maths: 43, Science: 69, English: 71 },
  { Student_ID: 'STU034', Student_Name: 'Devika', Section: 'B', Python: 57, Maths: 67, Science: 84, English: 89 },
  { Student_ID: 'STU035', Student_Name: 'Eshan', Section: 'A', Python: 91, Maths: 83, Science: 76, English: 69 },
];

let currentWorkbook = null;
let currentFileName = '';
let rawLoadedRows = [];
let activeSourceLabel = '';
let activeSchema = null;
let activeSubjects = [];
let activeStudents = [];
let activeProfile = null;
let activeMaxMarks = 100;

const chartInstances = {
  subjectBar: null,
  histogram: null,
  gradeDoughnut: null,
  rankingBar: null,
};

function assignGrade(pct) {
  if (!Number.isFinite(pct)) return 'N/A';
  if (pct >= 90) return 'A+';
  if (pct >= 80) return 'A';
  if (pct >= 70) return 'B+';
  if (pct >= 60) return 'B';
  if (pct >= 50) return 'C';
  if (pct >= 40) return 'D';
  return 'Needs Improvement';
}

function assignTier(pct) {
  if (!Number.isFinite(pct)) return 'N/A';
  if (pct >= 85) return 'Top Performer';
  if (pct >= 65) return 'Proficient';
  if (pct >= 50) return 'Developing';
  return 'Needs Improvement';
}

function toNumeric(value) {
  if (value === null || value === undefined) return null;
  const str = String(value).trim();
  if (str === '') return null;
  const num = Number(str);
  return Number.isFinite(num) ? num : null;
}

function findColumn(headers, candidates) {
  const map = new Map(headers.map((h) => [h.trim().toLowerCase(), h]));
  for (const candidate of candidates) {
    if (map.has(candidate)) return map.get(candidate);
  }
  return null;
}

function inferMaxMarks(rows, subjects) {
  let maxSeen = 0;
  rows.forEach((row) => {
    subjects.forEach((subj) => {
      const n = toNumeric(row[subj]);
      if (n !== null && n > maxSeen) maxSeen = n;
    });
  });
  if (maxSeen <= 0) return 100;
  if (maxSeen <= 10) return 10;
  if (maxSeen <= 20) return 20;
  if (maxSeen <= 25) return 25;
  if (maxSeen <= 50) return 50;
  if (maxSeen <= 100) return 100;
  return Math.ceil(maxSeen / 10) * 10;
}

function detectSchema(rows) {
  const headers = [...new Set(rows.flatMap((r) => Object.keys(r)))].filter(
    (h) => String(h).trim() !== '' && !String(h).startsWith('__EMPTY')
  );

  const numericRatio = new Map();
  headers.forEach((h) => {
    const nonEmpty = rows.map((r) => String(r[h] ?? '').trim()).filter((v) => v !== '');
    if (!nonEmpty.length) {
      numericRatio.set(h, 0);
      return;
    }
    const numCount = nonEmpty.filter((v) => Number.isFinite(Number(v))).length;
    numericRatio.set(h, numCount / nonEmpty.length);
  });

  const idCol = findColumn(headers, [
    'student_id', 'student id', 'id', 'roll_no', 'roll no', 'roll_number', 'roll', 'usn', 'reg_no', 'enrollment',
  ]);

  let nameCol = findColumn(headers, [
    'student_name', 'student name', 'student', 'name', 'full_name', 'full name', 'candidate', 'learner',
  ]);
  if (!nameCol) {
    nameCol =
      headers.find((h) => h !== idCol && numericRatio.get(h) < 0.5 && !DERIVED_COLUMN_NAMES.has(h.toLowerCase())) ||
      idCol ||
      headers[0];
  }

  let groupCol = findColumn(headers, [
    'section', 'class', 'division', 'batch', 'group', 'department', 'dept', 'branch', 'stream', 'gender', 'semester',
  ]);
  if (!groupCol) {
    groupCol =
      headers.find((h) => {
        if (h === idCol || h === nameCol || numericRatio.get(h) >= 0.5) return false;
        const distinct = new Set(rows.map((r) => String(r[h] ?? '').trim()).filter(Boolean));
        return distinct.size >= 2 && distinct.size <= 15;
      }) || null;
  }

  const excluded = new Set([idCol, nameCol, groupCol].filter(Boolean));
  const subjects = headers.filter((h) => {
    if (excluded.has(h) || DERIVED_COLUMN_NAMES.has(h.trim().toLowerCase())) return false;
    return numericRatio.get(h) >= 0.5;
  });

  if (!subjects.length) {
    throw new Error('No numeric subject marks columns were detected in the uploaded file.');
  }

  return { headers, idCol, nameCol, groupCol, subjects };
}

function analyzeUploadedRows(rawRows, scaleMode = 'AUTO') {
  const nonEmptyRows = rawRows.filter((row) =>
    Object.values(row).some((val) => String(val ?? '').trim() !== '')
  );
  if (!nonEmptyRows.length) {
    throw new Error('The uploaded file or sheet contains no data rows.');
  }

  const schema = detectSchema(nonEmptyRows);
  const maxMarks = scaleMode === 'AUTO' ? inferMaxMarks(nonEmptyRows, schema.subjects) : Number(scaleMode);

  let missingCells = 0;
  const students = nonEmptyRows.map((row, idx) => {
    const rawId = schema.idCol ? String(row[schema.idCol] ?? '').trim() : '';
    const rawName = schema.nameCol ? String(row[schema.nameCol] ?? '').trim() : '';
    const rawGroup = schema.groupCol ? String(row[schema.groupCol] ?? '').trim() : '';

    const scores = {};
    let total = 0;
    let validSubjectCount = 0;

    schema.subjects.forEach((subj) => {
      const val = toNumeric(row[subj]);
      scores[subj] = val;
      if (val !== null) {
        total += val;
        validSubjectCount += 1;
      } else {
        missingCells += 1;
      }
    });

    const avg = validSubjectCount > 0 ? Number((total / validSubjectCount).toFixed(2)) : null;
    const pct = avg !== null && maxMarks > 0 ? Number(((avg / maxMarks) * 100).toFixed(2)) : null;

    return {
      __rowIndex: idx,
      __raw: row,
      __id: rawId,
      __name: rawName || rawId || `Row ${idx + 1}`,
      __group: rawGroup,
      __scores: scores,
      __validCount: validSubjectCount,
      __total: validSubjectCount > 0 ? Number(total.toFixed(2)) : null,
      __avg: avg,
      __pct: pct,
      __grade: assignGrade(pct),
      __tier: assignTier(pct),
    };
  });

  const duplicateIds = schema.idCol
    ? nonEmptyRows.length - new Set(nonEmptyRows.map((r) => String(r[schema.idCol] ?? '').trim()).filter(Boolean)).size
    : 0;

  const notes = [
    `Original uploaded data preserved without modification (${students.length} row(s), ${schema.headers.length} column(s)).`,
    `Detected student label column: "${schema.nameCol}"${schema.idCol ? `, ID column: "${schema.idCol}"` : ''}${schema.groupCol ? `, grouping column: "${schema.groupCol}"` : ''}.`,
    `Detected ${schema.subjects.length} subject column(s): ${schema.subjects.join(', ')}.`,
    `Score scale ${scaleMode === 'AUTO' ? 'auto-detected' : 'set'} as ${maxMarks} max marks per subject.`,
  ];
  if (missingCells > 0) {
    notes.push(`Found ${missingCells} blank/non-numeric mark cell(s) — skipped automatically in averages without altering source cells.`);
  }
  if (duplicateIds > 0) {
    notes.push(`Detected ${duplicateIds} repeated "${schema.idCol}" value(s) — kept all rows intact.`);
  }

  return {
    schema,
    maxMarks,
    students,
    profile: {
      rows: students.length,
      subjectCount: schema.subjects.length,
      missingCells,
      maxMarks,
      notes,
    },
  };
}

function applyAnalyzedData(rawRows, label) {
  rawLoadedRows = rawRows;
  activeSourceLabel = label;

  const scaleMode = document.getElementById('activeScaleSelect').value || document.getElementById('maxMarksMode').value || 'AUTO';
  const result = analyzeUploadedRows(rawRows, scaleMode);

  activeSchema = result.schema;
  activeSubjects = result.schema.subjects;
  activeStudents = result.students;
  activeProfile = result.profile;
  activeMaxMarks = result.maxMarks;

  document.getElementById('uploadEmptyState').hidden = true;
  document.getElementById('analyticsWorkspace').hidden = false;
  document.getElementById('clearDataBtn').disabled = false;
  document.getElementById('downloadCleanedCsvBtn').disabled = false;
  document.getElementById('downloadCleanedXlsxBtn').disabled = false;
  document.getElementById('datasetBadge').textContent = label;

  populateSlicers();
  renderDashboard();
  renderEdaTab();
}

function loadSheetFromWorkbook(sheetName) {
  const sheet = currentWorkbook.Sheets[sheetName];
  const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' });
  applyAnalyzedData(rows, `${currentFileName} (${sheetName})`);
}

async function handleUploadedFile(file) {
  const errorBox = document.getElementById('uploadErrorMsg');
  errorBox.hidden = true;
  errorBox.textContent = '';

  const ext = file.name.split('.').pop().toLowerCase();
  if (!['csv', 'xlsx', 'xls'].includes(ext)) {
    errorBox.textContent = 'Unsupported file type. Please upload a .csv, .xlsx, or .xls file.';
    errorBox.hidden = false;
    return;
  }

  try {
    currentFileName = file.name;
    const buffer = await file.arrayBuffer();
    currentWorkbook = XLSX.read(buffer, { type: 'array' });

    const initialScale = document.getElementById('maxMarksMode').value || 'AUTO';
    document.getElementById('activeScaleSelect').value = initialScale;

    const sheetGroup = document.getElementById('sheetSelectorGroup');
    const sheetSelect = document.getElementById('sheetSelector');
    if (ext !== 'csv' && currentWorkbook.SheetNames.length > 1) {
      sheetSelect.innerHTML = currentWorkbook.SheetNames
        .map((name) => `<option value="${name}">${name}</option>`)
        .join('');
      sheetGroup.hidden = false;
    } else {
      sheetGroup.hidden = true;
      sheetSelect.innerHTML = '';
    }

    const firstSheet = currentWorkbook.SheetNames[0];
    const rows = XLSX.utils.sheet_to_json(currentWorkbook.Sheets[firstSheet], { defval: '' });
    const label = currentWorkbook.SheetNames.length > 1 && ext !== 'csv'
      ? `${file.name} (${firstSheet})`
      : file.name;
    applyAnalyzedData(rows, label);
  } catch (err) {
    errorBox.textContent = `Could not process "${file.name}": ${err.message}`;
    errorBox.hidden = false;
    if (!document.getElementById('analyticsWorkspace').hidden) {
      alert(`Could not process "${file.name}": ${err.message}`);
    }
  }
}

function clearUploadedFile() {
  currentWorkbook = null;
  currentFileName = '';
  rawLoadedRows = [];
  activeSchema = null;
  activeSubjects = [];
  activeStudents = [];
  activeProfile = null;

  document.getElementById('analyticsWorkspace').hidden = true;
  document.getElementById('uploadEmptyState').hidden = false;
  document.getElementById('clearDataBtn').disabled = true;
  document.getElementById('downloadCleanedCsvBtn').disabled = true;
  document.getElementById('downloadCleanedXlsxBtn').disabled = true;
  document.getElementById('sheetSelectorGroup').hidden = true;
  document.getElementById('uploadErrorMsg').hidden = true;
}

function pearsonValidPairs(students, subjA, subjB) {
  const pairs = [];
  students.forEach((s) => {
    const a = s.__scores[subjA];
    const b = s.__scores[subjB];
    if (a !== null && b !== null) pairs.push([a, b]);
  });
  const n = pairs.length;
  if (n < 2) return subjA === subjB ? 1 : null;

  const meanX = pairs.reduce((acc, p) => acc + p[0], 0) / n;
  const meanY = pairs.reduce((acc, p) => acc + p[1], 0) / n;
  let num = 0;
  let denX = 0;
  let denY = 0;
  for (let i = 0; i < n; i += 1) {
    const dx = pairs[i][0] - meanX;
    const dy = pairs[i][1] - meanY;
    num += dx * dy;
    denX += dx * dx;
    denY += dy * dy;
  }
  const den = Math.sqrt(denX * denY);
  return den === 0 ? 0 : Number((num / den).toFixed(2));
}

function populateSlicers() {
  const groupWrap = document.getElementById('groupFilterWrap');
  const groupSelect = document.getElementById('sectionFilter');
  if (activeSchema.groupCol) {
    const groups = [...new Set(activeStudents.map((s) => s.__group).filter(Boolean))].sort();
    document.getElementById('groupFilterLabel').textContent = activeSchema.groupCol;
    groupSelect.innerHTML = `<option value="ALL">All ${activeSchema.groupCol}</option>`;
    groups.forEach((g) => {
      groupSelect.innerHTML += `<option value="${g}">${g}</option>`;
    });
    groupWrap.hidden = groups.length === 0;
  } else {
    groupWrap.hidden = true;
    groupSelect.innerHTML = '<option value="ALL">All</option>';
  }

  const grades = ['A+', 'A', 'B+', 'B', 'C', 'D', 'Needs Improvement', 'N/A'].filter((g) =>
    activeStudents.some((s) => s.__grade === g)
  );
  const gradeSelect = document.getElementById('gradeFilter');
  gradeSelect.innerHTML = '<option value="ALL">All Grades</option>';
  grades.forEach((g) => {
    gradeSelect.innerHTML += `<option value="${g}">Grade ${g}</option>`;
  });

  const tiers = ['Top Performer', 'Proficient', 'Developing', 'Needs Improvement', 'N/A'].filter((t) =>
    activeStudents.some((s) => s.__tier === t)
  );
  const tierSelect = document.getElementById('tierFilter');
  tierSelect.innerHTML = '<option value="ALL">All Tiers</option>';
  tiers.forEach((t) => {
    tierSelect.innerHTML += `<option value="${t}">${t}</option>`;
  });
}

function getFilteredStudents() {
  const search = document.getElementById('searchInput').value.trim().toLowerCase();
  const groupVal = document.getElementById('sectionFilter').value;
  const grade = document.getElementById('gradeFilter').value;
  const tier = document.getElementById('tierFilter').value;
  const sortMode = document.getElementById('sortBySelect').value;

  const filtered = activeStudents.filter((s) => {
    if (activeSchema.groupCol && groupVal !== 'ALL' && s.__group !== groupVal) return false;
    if (grade !== 'ALL' && s.__grade !== grade) return false;
    if (tier !== 'ALL' && s.__tier !== tier) return false;
    if (search && !s.__name.toLowerCase().includes(search) && !s.__id.toLowerCase().includes(search)) {
      return false;
    }
    return true;
  });

  if (sortMode === 'Total_Marks_desc') {
    filtered.sort((a, b) => (b.__pct ?? -1) - (a.__pct ?? -1));
  } else if (sortMode === 'Total_Marks_asc') {
    filtered.sort((a, b) => (a.__pct ?? Infinity) - (b.__pct ?? Infinity));
  } else if (sortMode === 'Name_asc') {
    filtered.sort((a, b) => a.__name.localeCompare(b.__name));
  }

  return filtered;
}

function getSubjectMean(students, subj) {
  const vals = students.map((s) => s.__scores[subj]).filter((v) => v !== null);
  if (!vals.length) return 0;
  return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
}

function renderDashboard() {
  const students = getFilteredStudents();
  document.getElementById('tableCountLabel').textContent = `Showing ${students.length} of ${activeStudents.length} students`;

  renderKPIs(students);
  renderInsights(students);
  renderCharts(students);
  renderHeatmap(students);
  renderLeaderboards(students);
  renderTable(students);
}

function renderKPIs(students) {
  const kpiGrid = document.getElementById('kpiGrid');
  const scored = students.filter((s) => s.__pct !== null);
  if (!scored.length) {
    kpiGrid.innerHTML = '<div class="kpi-card"><div class="kpi-label">No Numeric Records</div><div class="kpi-value">0</div><div class="kpi-sub">Adjust filters or check data</div></div>';
    return;
  }

  const avgPct = (scored.reduce((acc, s) => acc + s.__pct, 0) / scored.length).toFixed(2);
  const avgMarks = (scored.reduce((acc, s) => acc + s.__avg, 0) / scored.length).toFixed(2);
  const passRate = ((scored.filter((s) => s.__pct >= 50).length / scored.length) * 100).toFixed(1);
  const sorted = [...scored].sort((a, b) => b.__pct - a.__pct);
  const top = sorted[0];

  const subjAvgs = activeSubjects.map((subj) => ({
    subject: subj,
    avg: getSubjectMean(students, subj),
  }));
  const bestSubj = [...subjAvgs].sort((a, b) => b.avg - a.avg)[0];
  const weakSubj = [...subjAvgs].sort((a, b) => a.avg - b.avg)[0];

  const cards = [
    { label: 'Total Students', value: students.length, sub: `Pass rate: ${passRate}% (>=50%)`, accent: '#2563eb' },
    { label: 'Class Average', value: `${avgPct}%`, sub: `Mean marks: ${avgMarks} / ${activeMaxMarks}`, accent: '#4f46e5' },
    { label: 'Top Performer', value: top.__name, sub: `${top.__total} (${top.__pct}%)`, accent: '#059669' },
    { label: 'Highest Subject', value: bestSubj.subject, sub: `Subject avg: ${bestSubj.avg} / ${activeMaxMarks}`, accent: '#0ea5e9' },
    { label: 'Lowest Subject', value: weakSubj.subject, sub: `Subject avg: ${weakSubj.avg} / ${activeMaxMarks}`, accent: '#d97706' },
  ];

  kpiGrid.innerHTML = cards
    .map(
      (c) => `
      <div class="kpi-card" style="--accent:${c.accent}">
        <div class="kpi-label">${c.label}</div>
        <div class="kpi-value">${c.value}</div>
        <div class="kpi-sub">${c.sub}</div>
      </div>`
    )
    .join('');
}

function renderInsights(students) {
  const banner = document.getElementById('insightsBanner');
  const scored = students.filter((s) => s.__pct !== null);
  if (!scored.length) {
    banner.innerHTML = '';
    return;
  }
  const sorted = [...scored].sort((a, b) => b.__pct - a.__pct);
  const top = sorted[0];
  const low = sorted[sorted.length - 1];
  const subjAvgs = activeSubjects.map((subj) => ({
    subject: subj,
    avg: getSubjectMean(students, subj),
  }));
  const bestSubj = [...subjAvgs].sort((a, b) => b.avg - a.avg)[0];
  const weakSubj = [...subjAvgs].sort((a, b) => a.avg - b.avg)[0];
  const supportCount = scored.filter((s) => s.__pct < 60).length;

  const items = [
    `${top.__name} ranks #1 with ${top.__pct}% (Total ${top.__total}, Grade ${top.__grade}).`,
    `${bestSubj.subject} leads subject averages (${bestSubj.avg}), while ${weakSubj.subject} is lowest (${weakSubj.avg}).`,
    `${low.__name} scored ${low.__pct}% overall; ${supportCount} student(s) in current view scored below 60%.`,
  ];

  banner.innerHTML = items
    .map((text) => `<div class="insight-item"><span class="insight-dot"></span><span>${text}</span></div>`)
    .join('');
}

function renderCharts(students) {
  const subjAvgs = activeSubjects.map((subj) => getSubjectMean(students, subj));
  if (chartInstances.subjectBar) chartInstances.subjectBar.destroy();
  chartInstances.subjectBar = new Chart(document.getElementById('subjectBarChart'), {
    type: 'bar',
    data: {
      labels: activeSubjects,
      datasets: [
        {
          label: 'Average Marks',
          data: subjAvgs,
          backgroundColor: activeSubjects.map((_, i) => CHART_COLORS[i % CHART_COLORS.length]),
          borderRadius: 8,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, max: activeMaxMarks } },
    },
  });

  const scored = students.filter((s) => s.__pct !== null);
  const buckets = [
    { label: '0-40%', min: -Infinity, max: 40 },
    { label: '40-50%', min: 40, max: 50 },
    { label: '50-60%', min: 50, max: 60 },
    { label: '60-70%', min: 60, max: 70 },
    { label: '70-80%', min: 70, max: 80 },
    { label: '80-90%', min: 80, max: 90 },
    { label: '90%+', min: 90, max: Infinity },
  ];
  const histCounts = buckets.map(
    (b) => scored.filter((s) => s.__pct >= b.min && s.__pct < b.max).length
  );

  if (chartInstances.histogram) chartInstances.histogram.destroy();
  chartInstances.histogram = new Chart(document.getElementById('histogramChart'), {
    type: 'bar',
    data: {
      labels: buckets.map((b) => b.label),
      datasets: [
        {
          label: 'Students',
          data: histCounts,
          backgroundColor: '#4f46e5',
          borderRadius: 6,
          barPercentage: 0.92,
          categoryPercentage: 0.92,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
    },
  });

  const gradeLabels = ['A+', 'A', 'B+', 'B', 'C', 'D', 'Needs Improvement'];
  const gradeCounts = gradeLabels.map((g) => students.filter((s) => s.__grade === g).length);

  if (chartInstances.gradeDoughnut) chartInstances.gradeDoughnut.destroy();
  chartInstances.gradeDoughnut = new Chart(document.getElementById('gradeDoughnutChart'), {
    type: 'doughnut',
    data: {
      labels: gradeLabels,
      datasets: [
        {
          data: gradeCounts,
          backgroundColor: ['#059669', '#10b981', '#2563eb', '#60a5fa', '#f59e0b', '#fb7185', '#e11d48'],
          borderWidth: 2,
          borderColor: '#ffffff',
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'right' } },
    },
  });
}

function renderHeatmap(students) {
  const container = document.getElementById('heatmapContainer');
  if (students.length < 2 || activeSubjects.length < 2) {
    container.innerHTML = '<p style="color:#64748b;text-align:center;">At least 2 students and 2 subjects are required for a correlation heatmap.</p>';
    return;
  }

  let html = '<table class="heatmap-table"><thead><tr><th></th>';
  activeSubjects.forEach((s) => {
    html += `<th>${s}</th>`;
  });
  html += '</tr></thead><tbody>';

  activeSubjects.forEach((rowSubj) => {
    html += `<tr><th class="row-head">${rowSubj}</th>`;
    activeSubjects.forEach((colSubj) => {
      const r = pearsonValidPairs(students, rowSubj, colSubj);
      if (r === null) {
        html += '<td class="heatmap-cell" style="background:#f1f5f9;color:#64748b">N/A</td>';
      } else {
        const intensity = Math.max(0.15, Math.min(1, (r + 0.1) / 1.1));
        const bg = `rgba(37, 99, 235, ${intensity.toFixed(2)})`;
        const fg = intensity > 0.55 ? '#ffffff' : '#0f172a';
        html += `<td class="heatmap-cell" style="background:${bg};color:${fg}">${r.toFixed(2)}</td>`;
      }
    });
    html += '</tr>';
  });

  html += '</tbody></table>';
  container.innerHTML = html;
}

function renderLeaderboards(students) {
  const topList = document.getElementById('topPerformersList');
  const lowList = document.getElementById('lowPerformersList');
  const scored = students.filter((s) => s.__pct !== null);
  if (!scored.length) {
    topList.innerHTML = '';
    lowList.innerHTML = '';
    return;
  }

  const desc = [...scored].sort((a, b) => b.__pct - a.__pct).slice(0, 5);
  const asc = [...scored].sort((a, b) => a.__pct - b.__pct).slice(0, 5);

  const metaLine = (s) => [s.__id, s.__group].filter(Boolean).join(' · ');

  topList.innerHTML = desc
    .map(
      (s, i) => `
      <div class="leader-row">
        <div class="leader-meta">
          <div class="rank-badge">#${i + 1}</div>
          <div>
            <div class="leader-name">${s.__name} ${metaLine(s) ? `<span class="leader-sub">(${metaLine(s)})</span>` : ''}</div>
            <div class="leader-sub">${activeSubjects.map((sub) => `${sub}: ${s.__scores[sub] ?? '—'}`).join(' · ')}</div>
          </div>
        </div>
        <div class="leader-score" style="color:#059669">${s.__pct}%<div class="leader-sub">Grade ${s.__grade}</div></div>
      </div>`
    )
    .join('');

  lowList.innerHTML = asc
    .map((s, i) => {
      const validSubs = activeSubjects.filter((sub) => s.__scores[sub] !== null);
      const weakest = validSubs.reduce((minSubj, subj) => (s.__scores[subj] < s.__scores[minSubj] ? subj : minSubj), validSubs[0]);
      return `
      <div class="leader-row">
        <div class="leader-meta">
          <div class="rank-badge">${i + 1}</div>
          <div>
            <div class="leader-name">${s.__name} ${metaLine(s) ? `<span class="leader-sub">(${metaLine(s)})</span>` : ''}</div>
            <div class="leader-sub">Weakest: ${weakest} (${s.__scores[weakest]})</div>
          </div>
        </div>
        <div class="leader-score" style="color:#d97706">${s.__pct}%<div class="leader-sub">Grade ${s.__grade}</div></div>
      </div>`;
    })
    .join('');
}

function gradeBadgeClass(grade) {
  if (grade === 'A+') return 'grade-aplus';
  if (grade === 'A') return 'grade-a';
  if (grade === 'B+') return 'grade-bplus';
  if (grade === 'B') return 'grade-b';
  if (grade === 'C') return 'grade-c';
  if (grade === 'D') return 'grade-d';
  return 'grade-low';
}

function renderTable(students) {
  const thead = document.querySelector('#studentsTable thead');
  const tbody = document.querySelector('#studentsTable tbody');
  const originalHeaders = activeSchema.headers;

  thead.innerHTML = `
    <tr>
      ${originalHeaders.map((h) => `<th>${h}</th>`).join('')}
      <th>Total</th>
      <th>Average</th>
      <th>Percentage</th>
      <th>Grade</th>
    </tr>
  `;

  tbody.innerHTML = students
    .map(
      (s) => `
      <tr>
        ${originalHeaders.map((h) => {
          const val = s.__raw[h];
          const display = val === '' || val === null || val === undefined ? '—' : val;
          return h === activeSchema.nameCol ? `<td><strong>${display}</strong></td>` : `<td>${display}</td>`;
        }).join('')}
        <td><strong>${s.__total ?? '—'}</strong></td>
        <td>${s.__avg ?? '—'}</td>
        <td>${s.__pct !== null ? `${s.__pct}%` : '—'}</td>
        <td><span class="grade-badge ${gradeBadgeClass(s.__grade)}">${s.__grade}</span></td>
      </tr>`
    )
    .join('');
}

function renderEdaTab() {
  if (!activeProfile) return;

  const auditStats = document.getElementById('cleaningAuditStats');
  const auditActions = document.getElementById('cleaningAuditActions');
  auditStats.innerHTML = `
    <div class="audit-box"><strong>${activeProfile.rows}</strong><span>Uploaded Rows (Unchanged)</span></div>
    <div class="audit-box"><strong>${activeProfile.subjectCount}</strong><span>Detected Subjects</span></div>
    <div class="audit-box"><strong>${activeProfile.maxMarks}</strong><span>Max Marks / Subject</span></div>
    <div class="audit-box"><strong>${activeProfile.missingCells}</strong><span>Blank / Non-Numeric Cells</span></div>
  `;
  auditActions.innerHTML = activeProfile.notes.map((a) => `<li>${a}</li>`).join('');

  const passThreshold = activeMaxMarks * 0.5;
  const tbody = document.querySelector('#subjectStatsTable tbody');
  tbody.innerHTML = activeSubjects
    .map((subj) => {
      const vals = activeStudents.map((s) => s.__scores[subj]).filter((v) => v !== null).sort((a, b) => a - b);
      if (!vals.length) {
        return `<tr><td><strong>${subj}</strong></td><td>0</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>`;
      }
      const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
      const median = vals.length % 2 === 0
        ? (vals[vals.length / 2 - 1] + vals[vals.length / 2]) / 2
        : vals[Math.floor(vals.length / 2)];
      const variance = vals.length > 1
        ? vals.reduce((acc, v) => acc + (v - mean) ** 2, 0) / (vals.length - 1)
        : 0;
      const passRate = (vals.filter((v) => v >= passThreshold).length / vals.length) * 100;
      return `
        <tr>
          <td><strong>${subj}</strong></td>
          <td>${vals.length}</td>
          <td>${mean.toFixed(2)}</td>
          <td>${median.toFixed(2)}</td>
          <td>${vals[0]}</td>
          <td>${vals[vals.length - 1]}</td>
          <td>${Math.sqrt(variance).toFixed(2)}</td>
          <td>${passRate.toFixed(1)}%</td>
        </tr>`;
    })
    .join('');

  const scored = activeStudents.filter((s) => s.__pct !== null);
  const sorted = [...scored].sort((a, b) => b.__pct - a.__pct);
  const top5 = sorted.slice(0, Math.min(5, sorted.length));
  const low5 = sorted.slice(Math.max(0, sorted.length - 5)).filter((s) => !top5.includes(s));
  const combined = [...low5, ...top5.reverse()];

  if (chartInstances.rankingBar) chartInstances.rankingBar.destroy();
  chartInstances.rankingBar = new Chart(document.getElementById('rankingBarChart'), {
    type: 'bar',
    data: {
      labels: combined.map((s) => (s.__id ? `${s.__name} (${s.__id})` : s.__name)),
      datasets: [
        {
          label: 'Overall Percentage (%)',
          data: combined.map((s) => s.__pct),
          backgroundColor: combined.map((s) => (s.__pct >= 65 ? '#10b981' : '#f97316')),
          borderRadius: 6,
        },
      ],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { x: { beginAtZero: true } },
    },
  });
}

function getExportRows() {
  const originalHeaders = activeSchema.headers;
  const computedHeaders = ['Total_Marks', 'Average_Marks', 'Percentage', 'Grade', 'Performance_Tier'];
  const headers = [...originalHeaders, ...computedHeaders.filter((h) => !originalHeaders.includes(h))];

  return {
    headers,
    rows: activeStudents.map((s) => {
      const obj = { ...s.__raw };
      if (!originalHeaders.includes('Total_Marks')) obj.Total_Marks = s.__total ?? '';
      if (!originalHeaders.includes('Average_Marks')) obj.Average_Marks = s.__avg ?? '';
      if (!originalHeaders.includes('Percentage')) obj.Percentage = s.__pct ?? '';
      if (!originalHeaders.includes('Grade')) obj.Grade = s.__grade;
      if (!originalHeaders.includes('Performance_Tier')) obj.Performance_Tier = s.__tier;
      return obj;
    }),
  };
}

function triggerCsvDownload(headers, rows, filename) {
  const csvLines = [
    headers.join(','),
    ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? '').replace(/"/g, '""')}"`).join(',')),
  ];
  const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function downloadAnalyzedCsv() {
  const { headers, rows } = getExportRows();
  triggerCsvDownload(headers, rows, 'analyzed_student_marks.csv');
}

function downloadAnalyzedExcel() {
  const { rows } = getExportRows();
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Analyzed_Marks');
  XLSX.writeFile(wb, 'analyzed_student_marks.xlsx');
}

function downloadSampleCsv() {
  const headers = ['Student_ID', 'Student_Name', 'Section', 'Python', 'Maths', 'Science', 'English'];
  triggerCsvDownload(headers, SAMPLE_DATASET_ROWS, 'student_performance_dataset.csv');
}

function downloadSampleExcel() {
  const wb = XLSX.utils.book_new();
  const allSheet = XLSX.utils.json_to_sheet(SAMPLE_DATASET_ROWS);
  const secASheet = XLSX.utils.json_to_sheet(
    SAMPLE_DATASET_ROWS.filter((r) => String(r.Section).toUpperCase() === 'A')
  );
  XLSX.utils.book_append_sheet(wb, allSheet, 'All_Students');
  XLSX.utils.book_append_sheet(wb, secASheet, 'Section_A');
  XLSX.writeFile(wb, 'student_performance_dataset.xlsx');
}

function setupTabs() {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
    });
  });
}

function setupEvents() {
  setupTabs();

  const onFileSelected = (e) => {
    const file = e.target.files?.[0];
    if (file) handleUploadedFile(file);
    e.target.value = '';
  };

  document.getElementById('fileUploadInput').addEventListener('change', onFileSelected);
  document.getElementById('dropZoneFileInput').addEventListener('change', onFileSelected);

  const dropZone = document.getElementById('dropZone');
  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
  });
  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('drag-over');
  });
  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    const file = e.dataTransfer?.files?.[0];
    if (file) handleUploadedFile(file);
  });

  document.getElementById('sheetSelector').addEventListener('change', (e) => {
    if (currentWorkbook && e.target.value) {
      loadSheetFromWorkbook(e.target.value);
    }
  });

  document.getElementById('activeScaleSelect').addEventListener('change', () => {
    if (rawLoadedRows.length) {
      applyAnalyzedData(rawLoadedRows, activeSourceLabel);
    }
  });

  document.getElementById('clearDataBtn').addEventListener('click', clearUploadedFile);
  document.getElementById('downloadCleanedCsvBtn').addEventListener('click', downloadAnalyzedCsv);
  document.getElementById('downloadCleanedXlsxBtn').addEventListener('click', downloadAnalyzedExcel);
  document.getElementById('downloadSampleCsvBtn').addEventListener('click', downloadSampleCsv);
  document.getElementById('downloadSampleXlsxBtn').addEventListener('click', downloadSampleExcel);

  ['searchInput', 'sectionFilter', 'gradeFilter', 'tierFilter', 'sortBySelect'].forEach((id) => {
    document.getElementById(id).addEventListener('input', renderDashboard);
    document.getElementById(id).addEventListener('change', renderDashboard);
  });

  document.getElementById('clearFiltersBtn').addEventListener('click', () => {
    document.getElementById('searchInput').value = '';
    document.getElementById('sectionFilter').value = 'ALL';
    document.getElementById('gradeFilter').value = 'ALL';
    document.getElementById('tierFilter').value = 'ALL';
    renderDashboard();
  });
}

setupEvents();
