// The departure board on the projects page. Point at a row, or tab to it, and its
// project runs beside the board. Picking a kind flips the letters over to the new list.

const hub = document.querySelector<HTMLElement>("[data-hub]")!;
const rows = [...hub.querySelectorAll<HTMLElement>(".board li")];
const peeks = [...hub.querySelectorAll<HTMLElement>(".peek")];
const plane = hub.querySelector<SVGElement>(".taxi")!;
const buttons = [...document.querySelectorAll<HTMLButtonElement>(".kinds button")];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
let chosen = rows[0];
let wait = 0;
let flip = 0;

function taxi() {
  plane.style.translate = `0 ${chosen.offsetTop + chosen.offsetHeight / 2 - 9}px`;
}
function choose(row: HTMLElement) {
  chosen = row;
  const link = row.querySelector("a")!;
  rows.forEach((r) => r.querySelector("a")!.classList.toggle("on", r === row));
  peeks.forEach((p) => p.classList.toggle("on", p.dataset.peek === link.dataset.id));
  taxi();
}
for (const row of rows) {
  // A short wait, so crossing rows on the way to the preview doesn't change it.
  row.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(wait);
    wait = window.setTimeout(choose, 90, row);
  });
  row.addEventListener("focusin", () => choose(row));
}
hub.querySelector(".board")!.addEventListener("pointerleave", () => clearTimeout(wait));

const names = new Map(rows.map((r) => [r, r.querySelector("b")!.textContent!]));
function shuffle(shown: HTMLElement[]) {
  cancelAnimationFrame(flip);
  for (const [r, name] of names) r.querySelector("b")!.textContent = name;
  if (calm) return;
  const start = performance.now();
  const step = (now: number) => {
    let busy = false;
    shown.forEach((r, i) => {
      const name = names.get(r)!;
      const done = (now - start - i * 28) / 26;
      if (done < name.length) busy = true;
      r.querySelector("b")!.textContent = [...name].map((c, k) => (k < done || c === " " ? c : k < done + 7 ? letters[Math.floor(Math.random() * 36)] : "\u00a0")).join("");
    });
    if (busy) flip = requestAnimationFrame(step);
  };
  flip = requestAnimationFrame(step);
}
for (const b of buttons) {
  b.addEventListener("click", () => {
    const kind = b.dataset.kind!;
    buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    for (const el of [...rows, ...peeks]) el.classList.toggle("gone", kind !== "All" && el.dataset.kind !== kind);
    const shown = rows.filter((r) => !r.classList.contains("gone"));
    choose(shown[0]);
    shuffle(shown);
  });
}
new ResizeObserver(taxi).observe(hub);
taxi();
shuffle(rows);
