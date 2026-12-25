const STORAGE_KEY = "track_the_day_habits_v1";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function loadHabits() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveHabits(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function calcStreak(dates) {
  if (!dates || dates.length === 0) return 0;
  const set = new Set(dates);
  const d = new Date();
  let iso = d.toISOString().slice(0, 10);
  if (!set.has(iso)) {
    d.setDate(d.getDate() - 1);
    iso = d.toISOString().slice(0, 10);
  }
  let streak = 0;
  while (set.has(iso)) {
    streak += 1;
    d.setDate(d.getDate() - 1);
    iso = d.toISOString().slice(0, 10);
  }
  return streak;
}

function render() {
  const data = loadHabits();
  const list = document.getElementById("habit-list");
  list.innerHTML = "";

  const names = Object.keys(data).sort();
  for (let i = 0; i < names.length; i += 1) {
    const name = names[i];
    const dates = data[name];
    const streak = calcStreak(dates);
    const doneToday = dates.includes(todayISO());

    const li = document.createElement("li");
    li.className = "item";
    li.innerHTML = `
      <div>
        <strong>${name}</strong>
        <div class="meta">${streak}-day streak · ${dates.length} total</div>
      </div>
      <button type="button">${doneToday ? "Done today" : "Mark done"}</button>
    `;
    li.querySelector("button").addEventListener("click", () => {
      const today = todayISO();
      if (!data[name].includes(today)) {
        data[name].push(today);
        data[name].sort();
        saveHabits(data);
        render();
      }
    });
    list.appendChild(li);
  }
}

document.getElementById("habit-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("habit-input");
  const name = input.value.trim();
  if (!name) return;
  const data = loadHabits();
  if (!data[name]) data[name] = [];
  saveHabits(data);
  input.value = "";
  render();
});

render();