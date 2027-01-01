export function handleTilt(event) {
  if (event.pointerType !== "mouse" || !window.matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches) return;
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1));
  const y = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1));
  card.style.setProperty("--tilt-x", `${-y * 6}deg`);
  card.style.setProperty("--tilt-y", `${x * 6}deg`);
  card.style.setProperty("--glow-x", `${(x + 1) * 50}%`);
  card.style.setProperty("--glow-y", `${(y + 1) * 50}%`);
}
export function resetTilt(event) {
  const card = event.currentTarget;
  card.style.removeProperty("--tilt-x");
  card.style.removeProperty("--tilt-y");
  card.style.removeProperty("--glow-x");
  card.style.removeProperty("--glow-y");
}
