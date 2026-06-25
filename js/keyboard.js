export function registerKeyboard(moveCallback) {
  document.addEventListener("keydown", (event) => {
    moveCallback(event.key);
  });
}