// Local-only study timer and checklist for the Pixel Connect dashboard prototype.
document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("pixelConnectUser") || "null");
  const name = document.getElementById("dashboard-name");
  if (name && user?.fullName) name.textContent = "Welcome back, " + user.fullName.split(" ")[0] + ".";
  const greeting = document.getElementById("dashboard-greeting");
  if (greeting && user?.studyArea) greeting.textContent = user.studyArea + " · " + (user.campus || "Pixel Connect") + " · Your learning space.";
  const boxes = [...document.querySelectorAll("#dashboard-goals input[type='checkbox']")];
  const storageKey = "pixelConnectDashboardGoals";
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    boxes.forEach((box) => { box.checked = saved.includes(box.value); });
  } catch (_) {}
  const updateProgress = () => {
    const completed = boxes.filter((box) => box.checked).length;
    const percent = Math.round((completed / boxes.length) * 100);
    document.getElementById("goal-progress-number").textContent = percent + "%";
    document.getElementById("goal-progress-fill").style.width = percent + "%";
    try { localStorage.setItem(storageKey, JSON.stringify(boxes.filter((box) => box.checked).map((box) => box.value))); } catch (_) {}
  };
  boxes.forEach((box) => box.addEventListener("change", updateProgress));
  updateProgress();
  let remaining = 25 * 60;
  let interval = null;
  const render = () => {
    document.getElementById("timer-minutes").textContent = String(Math.floor(remaining / 60)).padStart(2,"0");
    document.getElementById("timer-seconds").textContent = String(remaining % 60).padStart(2,"0");
  };
  document.getElementById("timer-start").addEventListener("click", () => {
    if (interval || remaining <= 0) return;
    document.getElementById("timer-status").textContent = "Focus session in progress.";
    interval = window.setInterval(() => {
      remaining--;
      render();
      if (remaining <= 0) {
        window.clearInterval(interval); interval = null;
        document.getElementById("timer-status").textContent = "Session complete. Take a short break.";
      }
    }, 1000);
  });
  document.getElementById("timer-pause").addEventListener("click", () => {
    if (interval) window.clearInterval(interval);
    interval = null;
    document.getElementById("timer-status").textContent = "Timer paused.";
  });
  document.getElementById("timer-reset").addEventListener("click", () => {
    if (interval) window.clearInterval(interval);
    interval = null; remaining = 25 * 60; render();
    document.getElementById("timer-status").textContent = "Ready when you are.";
  });
  render();
});