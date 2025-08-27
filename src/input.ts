export const keys = new Set<string>();

function handleKeyDown(event: KeyboardEvent): void {
  const key = event.key.toLowerCase();
  keys.add(key);
  if (event.key === " ") {
    event.preventDefault();
  }
}

function handleKeyUp(event: KeyboardEvent): void {
  const key = event.key.toLowerCase();
  keys.delete(key);
}

// Initialize listeners once at module load
window.addEventListener("keydown", handleKeyDown);
window.addEventListener("keyup", handleKeyUp);



