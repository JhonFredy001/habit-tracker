const STORAGE_KEY = "habit-tracker-data";
const WEEKS_TO_SHOW = 18;

const habitList = document.getElementById("habit-list");
const emptyState = document.getElementById("empty-state");
const addForm = document.getElementById("add-form");
const habitInput = document.getElementById("habit-input");
const template = document.getElementById("habit-template");

function loadHabits() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveHabits(habits) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

let habits = loadHabits();

function fmtDate(d) {
  return d.toISOString().slice(0, 10);
}

function todayStr() {
  return fmtDate(new Date());
}

function calcStreak(doneDates) {
  const set = new Set(doneDates);
  let streak = 0;
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  if (!set.has(fmtDate(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (set.has(fmtDate(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function buildHeatmapDays() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const totalDays = WEEKS_TO_SHOW * 7;
  // align so the grid ends on the current week's Saturday
  const endPad = 6 - today.getDay();
  const days = [];
  for (let i = totalDays - 1 + endPad; i >= -endPad; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    days.push(d);
  }
  return days;
}

function render() {
  habitList.innerHTML = "";
  emptyState.style.display = habits.length === 0 ? "block" : "none";

  habits.forEach((habit) => {
    const node = template.content.cloneNode(true);
    const card = node.querySelector(".habit-card");
    const nameEl = node.querySelector(".habit-name");
    const toggleBtn = node.querySelector(".today-toggle");
    const streakBadge = node.querySelector(".streak-badge");
    const deleteBtn = node.querySelector(".delete-btn");
    const heatmap = node.querySelector(".heatmap");

    nameEl.textContent = habit.name;

    const doneToday = habit.dates.includes(todayStr());
    toggleBtn.classList.toggle("done", doneToday);
    toggleBtn.addEventListener("click", () => toggleToday(habit.id));

    const streak = calcStreak(habit.dates);
    streakBadge.textContent = streak > 0 ? `🔥 ${streak} día${streak === 1 ? "" : "s"}` : "Sin racha";
    streakBadge.classList.toggle("active", streak > 0);

    deleteBtn.addEventListener("click", () => deleteHabit(habit.id));

    const doneSet = new Set(habit.dates);
    const todayKey = todayStr();
    buildHeatmapDays().forEach((d) => {
      const cell = document.createElement("div");
      cell.className = "heatmap-day";
      const key = fmtDate(d);
      const isFuture = key > todayKey;
      cell.dataset.future = isFuture ? "1" : "0";
      cell.dataset.level = !isFuture && doneSet.has(key) ? "4" : "0";
      cell.title = `${key}${!isFuture && doneSet.has(key) ? " ✓" : ""}`;
      heatmap.appendChild(cell);
    });

    habitList.appendChild(node);
  });
}

function toggleToday(id) {
  const habit = habits.find((h) => h.id === id);
  if (!habit) return;
  const key = todayStr();
  const idx = habit.dates.indexOf(key);
  if (idx === -1) {
    habit.dates.push(key);
  } else {
    habit.dates.splice(idx, 1);
  }
  saveHabits(habits);
  render();
}

function deleteHabit(id) {
  habits = habits.filter((h) => h.id !== id);
  saveHabits(habits);
  render();
}

addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = habitInput.value.trim();
  if (!name) return;
  habits.push({ id: crypto.randomUUID(), name, dates: [] });
  saveHabits(habits);
  habitInput.value = "";
  render();
});

render();
