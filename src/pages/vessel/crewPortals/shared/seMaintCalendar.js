import toast from 'react-hot-toast';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DEFAULT_JOBS = [
  { id: 'j1', date: '2026-06-10', title: 'M/E Cyl #2 piston OH', hours: 16, status: 'completed' },
  { id: 'j2', date: '2026-06-11', title: 'M/E FO pump OH (Stbd)', hours: 8, status: 'in-progress' },
  { id: 'j3', date: '2026-06-12', title: 'A/E #2 injector replacement', hours: 4, status: 'scheduled' },
  { id: 'j4', date: '2026-06-12', title: 'Cyl #3 exhaust valve check', hours: 6, status: 'scheduled' },
  { id: 'j5', date: '2026-06-13', title: 'Boiler safety valve test', hours: 2, status: 'scheduled' },
  { id: 'j6', date: '2026-06-14', title: 'FO purifier #2 bowl inspection', hours: 6, status: 'scheduled' },
  { id: 'j7', date: '2026-06-15', title: 'Air comp #1 valve overhaul', hours: 4, status: 'scheduled' },
  { id: 'j8', date: '2026-06-03', title: 'LO purifier seal replacement', hours: 4, status: 'completed' },
  { id: 'j9', date: '2026-06-18', title: 'M/E turbocharger water wash', hours: 3, status: 'scheduled' },
  { id: 'j10', date: '2026-06-20', title: 'FW generator anode check', hours: 2, status: 'scheduled' },
  { id: 'j11', date: '2026-06-22', title: 'Steering gear oil change', hours: 5, status: 'scheduled' },
  { id: 'j12', date: '2026-06-25', title: 'A/E #3 LO filter change', hours: 2, status: 'scheduled' },
];

const pad = (n) => String(n).padStart(2, '0');

const toDateKey = (year, month, day) => `${year}-${pad(month + 1)}-${pad(day)}`;

const parseDateKey = (key) => {
  const [y, m, d] = key.split('-').map(Number);
  return { year: y, month: m - 1, day: d };
};

const formatDisplayDate = (key) => {
  const { year, month, day } = parseDateKey(key);
  const weekday = WEEKDAYS[(new Date(year, month, day).getDay() + 6) % 7];
  return `${weekday} ${day} ${MONTHS[month].slice(0, 3)}`;
};

const statusLabel = (status) => {
  if (status === 'completed') return 'Completed';
  if (status === 'in-progress') return 'In Progress';
  return 'Scheduled';
};

export const initSeMaintCalendar = (root) => {
  const shell = root.querySelector('#se-maint-cal');
  if (!shell) return () => {};

  const titleEl = shell.querySelector('.se-maint-cal-title');
  const gridEl = shell.querySelector('.se-maint-cal-grid');
  const summaryEl = shell.querySelector('.se-maint-cal-summary');

  let viewYear = 2026;
  let viewMonth = 5;
  let jobs = DEFAULT_JOBS.map((job) => ({ ...job }));
  let draggedJobId = null;

  const jobsForDate = (dateKey) => jobs.filter((job) => job.date === dateKey);

  const updateSummary = () => {
    if (!summaryEl) return;
    const monthPrefix = `${viewYear}-${pad(viewMonth + 1)}`;
    const monthJobs = jobs.filter((job) => job.date.startsWith(monthPrefix));
    const completed = monthJobs.filter((job) => job.status === 'completed').length;
    const inProgress = monthJobs.filter((job) => job.status === 'in-progress').length;
    const scheduled = monthJobs.filter((job) => job.status === 'scheduled').length;
    summaryEl.replaceChildren();
    const totalSpan = document.createElement('span');
    const strong = document.createElement('strong');
    strong.textContent = String(monthJobs.length);
    totalSpan.appendChild(strong);
    totalSpan.appendChild(document.createTextNode(' jobs this month'));
    summaryEl.appendChild(totalSpan);
    [
      [completed, 'completed', ' completed'],
      [inProgress, 'progress', ' in progress'],
      [scheduled, 'scheduled', ' scheduled']
    ].forEach(([count, mod, suffix]) => {
      const pill = document.createElement('span');
      pill.className = `se-maint-cal-pill se-maint-cal-pill--${mod}`;
      pill.textContent = `${count}${suffix}`;
      summaryEl.appendChild(pill);
    });
  };

  const renderJobChip = (job) => {
    const chip = document.createElement('div');
    chip.className = `se-maint-cal-job se-maint-cal-job--${job.status}`;
    chip.draggable = true;
    chip.dataset.jobId = job.id;
    chip.title = `${job.title} (${job.hours}h) — ${statusLabel(job.status)}. Drag to reschedule.`;
    chip.replaceChildren();
    const titleSpan = document.createElement('span');
    titleSpan.className = 'se-maint-cal-job-title';
    titleSpan.textContent = job.title;
    const metaSpan = document.createElement('span');
    metaSpan.className = 'se-maint-cal-job-meta';
    metaSpan.textContent = `${job.hours}h`;
    chip.appendChild(titleSpan);
    chip.appendChild(metaSpan);
    return chip;
  };

  const renderCalendar = () => {
    if (!gridEl || !titleEl) return;

    titleEl.textContent = `${MONTHS[viewMonth]} ${viewYear}`;
    gridEl.replaceChildren();

    const firstDay = new Date(viewYear, viewMonth, 1);
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();
    const todayKey = toDateKey(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate()
    );

    const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

    for (let i = 0; i < totalCells; i += 1) {
      let dayNum;
      let cellMonth = viewMonth;
      let cellYear = viewYear;
      let isOtherMonth = false;

      if (i < startOffset) {
        dayNum = daysInPrevMonth - startOffset + i + 1;
        cellMonth = viewMonth - 1;
        if (cellMonth < 0) {
          cellMonth = 11;
          cellYear -= 1;
        }
        isOtherMonth = true;
      } else if (i >= startOffset + daysInMonth) {
        dayNum = i - startOffset - daysInMonth + 1;
        cellMonth = viewMonth + 1;
        if (cellMonth > 11) {
          cellMonth = 0;
          cellYear += 1;
        }
        isOtherMonth = true;
      } else {
        dayNum = i - startOffset + 1;
      }

      const dateKey = toDateKey(cellYear, cellMonth, dayNum);
      const cell = document.createElement('div');
      cell.className = 'se-maint-cal-day';
      if (isOtherMonth) cell.classList.add('se-maint-cal-day--other');
      if (dateKey === todayKey) cell.classList.add('se-maint-cal-day--today');
      cell.dataset.date = dateKey;

      const dayLabel = document.createElement('div');
      dayLabel.className = 'se-maint-cal-day-num';
      dayLabel.textContent = String(dayNum);
      cell.appendChild(dayLabel);

      const jobList = document.createElement('div');
      jobList.className = 'se-maint-cal-jobs';
      jobsForDate(dateKey).forEach((job) => {
        jobList.appendChild(renderJobChip(job));
      });
      cell.appendChild(jobList);

      gridEl.appendChild(cell);
    }

    updateSummary();
  };

  const moveJob = (jobId, newDateKey) => {
    const job = jobs.find((item) => item.id === jobId);
    if (!job || job.date === newDateKey) return;
    const oldDate = job.date;
    job.date = newDateKey;
    renderCalendar();
    toast(`"${job.title}" is shown on ${formatDisplayDate(newDateKey)} here only. Change the date in the maintenance system.`);
    if (job.status === 'completed' && oldDate !== newDateKey) {
      toast('Completed job rescheduled — update PMS record if required', { icon: 'ℹ️' });
    }
  };

  const onDragStart = (event) => {
    const chip = event.target.closest('.se-maint-cal-job');
    if (!chip) return;
    draggedJobId = chip.dataset.jobId;
    chip.classList.add('se-maint-cal-job--dragging');
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', draggedJobId);
  };

  const onDragEnd = (event) => {
    const chip = event.target.closest('.se-maint-cal-job');
    if (chip) chip.classList.remove('se-maint-cal-job--dragging');
    gridEl.querySelectorAll('.se-maint-cal-day--drop-target').forEach((cell) => {
      cell.classList.remove('se-maint-cal-day--drop-target');
    });
    draggedJobId = null;
  };

  const onDragOver = (event) => {
    const cell = event.target.closest('.se-maint-cal-day');
    if (!cell) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    gridEl.querySelectorAll('.se-maint-cal-day--drop-target').forEach((el) => {
      el.classList.remove('se-maint-cal-day--drop-target');
    });
    cell.classList.add('se-maint-cal-day--drop-target');
  };

  const onDragLeave = (event) => {
    const cell = event.target.closest('.se-maint-cal-day');
    if (!cell || cell.contains(event.relatedTarget)) return;
    cell.classList.remove('se-maint-cal-day--drop-target');
  };

  const onDrop = (event) => {
    event.preventDefault();
    const cell = event.target.closest('.se-maint-cal-day');
    if (!cell) return;
    cell.classList.remove('se-maint-cal-day--drop-target');
    const jobId = event.dataTransfer.getData('text/plain') || draggedJobId;
    if (jobId && cell.dataset.date) {
      moveJob(jobId, cell.dataset.date);
    }
  };

  const onClick = (event) => {
    const prevBtn = event.target.closest('[data-action="maintCalPrev"]');
    const nextBtn = event.target.closest('[data-action="maintCalNext"]');
    const todayBtn = event.target.closest('[data-action="maintCalToday"]');
    if (prevBtn) {
      viewMonth -= 1;
      if (viewMonth < 0) {
        viewMonth = 11;
        viewYear -= 1;
      }
      renderCalendar();
      return;
    }
    if (nextBtn) {
      viewMonth += 1;
      if (viewMonth > 11) {
        viewMonth = 0;
        viewYear += 1;
      }
      renderCalendar();
      return;
    }
    if (todayBtn) {
      const now = new Date();
      viewYear = now.getFullYear();
      viewMonth = now.getMonth();
      renderCalendar();
    }
  };

  gridEl.addEventListener('dragstart', onDragStart);
  gridEl.addEventListener('dragend', onDragEnd);
  gridEl.addEventListener('dragover', onDragOver);
  gridEl.addEventListener('dragleave', onDragLeave);
  gridEl.addEventListener('drop', onDrop);
  shell.addEventListener('click', onClick);

  renderCalendar();

  return () => {
    gridEl.removeEventListener('dragstart', onDragStart);
    gridEl.removeEventListener('dragend', onDragEnd);
    gridEl.removeEventListener('dragover', onDragOver);
    gridEl.removeEventListener('dragleave', onDragLeave);
    gridEl.removeEventListener('drop', onDrop);
    shell.removeEventListener('click', onClick);
  };
};
