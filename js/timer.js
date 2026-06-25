let timerId = null;
let seconds = 0;

function formatTime(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}
function updateDisplay() {
  document.getElementById("timer").textContent = formatTime(seconds);
}
export function startTimer() {
  if (timerId) return;
  timerId = setInterval(() => {
    seconds++;
    updateDisplay();
  }, 1000);
}
export function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}
export function resetTimer() {
  stopTimer();
  seconds = 0;
  updateDisplay();
}
export function getTime() {
  return seconds;
}
