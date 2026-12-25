// Each project's title and picture act out the project, tied to scroll: `p` runs
// from 0, as its panel comes in, to 1, partway through the panel's lock.

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const ease = (t: number) => 1 - (1 - t) ** 3;

type Play = (p: number) => void;

const plays: Record<string, (act: HTMLElement, letters: HTMLElement[]) => Play> = {
  // Stamps land under the words, one after another.
  parkquest(act) {
    const stamps = [...act.querySelectorAll<HTMLElement>(".stamps img")];
    return (p) =>
      stamps.forEach((s, i) => {
        const t = clamp((p - 0.25 - i * 0.13) / 0.13);
        s.style.opacity = String(clamp(t * 2.5));
        s.style.transform = `scale(${1 + (1 - ease(t)) * 1.6}) rotate(calc(var(--turn) + ${(1 - t) * 25}deg))`;
      });
  },

  // Climb, cruise, descend, above a copy that stays flat.
  contrails(_, letters) {
    const height = [0, 0.3, 0.68, 0.94, 1, 1, 0.86, 0.45, 0];
    const slope = [-9, -13, -10, -4, 0, 2, 9, 14, 8];
    return (p) => {
      const t = ease(clamp((p - 0.3) / 0.7));
      letters.forEach((l, i) => (l.style.transform = `translateY(${-height[i] * t * 0.5}em) rotate(${slope[i] * t}deg)`));
    };
  },

  // Each code gets its English, one row at a time.
  "metar-decoder"(act) {
    const rows = [...act.querySelectorAll<HTMLElement>(".report dd")];
    return (p) =>
      rows.forEach((says, i) => {
        const t = ease(clamp((p - 0.25 - i * 0.12) / 0.13));
        says.style.clipPath = `inset(-10% ${100 - t * 110}% -10% 0)`;
      });
  },

  // Raw hex from the radio resolves into the title and the flight number.
  planes(_, letters) {
    const real = letters.map((l) => l.textContent!);
    // Hold each letter's width, so nothing shifts as it changes.
    const width: number[] = [];
    const hold = () => {
      letters.forEach((l, i) => ((l.style.width = ""), (l.textContent = real[i])));
      const w = letters.map((l) => l.getBoundingClientRect().width / parseFloat(getComputedStyle(l).fontSize));
      letters.forEach((l, i) => ((l.style.width = `${w[i]}em`), (width[i] = w[i])));
    };
    hold();
    document.fonts.ready.then(hold);
    const hex = "8D4840D6202CC371C32CE0576098";
    // Leave out what wouldn't fit in the letter's place.
    const code = (i: number, p: number) => {
      if (width[i] < 0.42) return "";
      const c = hex[(i * 5 + Math.floor(p * 40)) % hex.length];
      return width[i] < 0.68 && c > "9" ? "7" : c;
    };
    return (p) =>
      letters.forEach((l, i) => {
        const raw = p < 0.4 + (i / letters.length) * 0.55;
        l.classList.toggle("raw", raw);
        l.textContent = raw ? code(i, p) : real[i];
      });
  },

  // Counts up, goes one over, and gets told.
  "under-30"(act) {
    const word = act.querySelector<HTMLElement>(".name .word:last-child")!;
    const code = [...act.querySelectorAll<HTMLElement>(".code i")];
    return (p) => {
      const n = p >= 0.97 ? 30 : Math.round(clamp((p - 0.15) / 0.65) * 34);
      word.textContent = String(n);
      word.classList.toggle("over", n > 30);
      code.forEach((line, i) => (line.style.visibility = i < n ? "visible" : "hidden"));
    };
  },

  // The letters grow like bars in a chart.
  mhd(_, letters) {
    const bar = [0.62, 0.9, 0.74, 1, 0.68, 0.84, 1, 0.58, 0.92, 0.7, 1, 0.8, 0.95, 0.66, 1, 0.78, 0.9, 0.6, 0.86, 1, 0.72, 0.94, 0.8];
    return (p) =>
      letters.forEach((l, i) => {
        const t = ease(clamp((p - 0.15 - i * 0.018) / 0.4));
        l.style.transform = `scaleY(${0.06 + (bar[i % bar.length] - 0.06) * t})`;
      });
  },
};

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const panels = document.querySelector<HTMLElement>(".panels")!;
  const linger = panels.querySelector<HTMLElement>(".linger")!;
  const acts = [...panels.querySelectorAll<HTMLElement>("[data-act]")].map((panel) => ({
    panel,
    mark: panel.previousElementSibling!,
    name: panel.querySelector<HTMLElement>(".name")!,
    play: plays[panel.dataset.act!](panel, [...panel.querySelectorAll<HTMLElement>(".name i, .flight i")]),
  }));
  let queued = false;
  const draw = () => {
    queued = false;
    const hold = linger.offsetHeight;
    for (const { panel, mark, name, play } of acts) {
      if (panel.offsetHeight <= innerHeight + 2) {
        // Starts as the panel nears the top, ends halfway through its lock.
        const lead = innerHeight * 0.3;
        play(clamp((lead - mark.getBoundingClientRect().top) / (lead + hold / 2)));
      } else {
        const box = name.getBoundingClientRect();
        const seen = (innerHeight * 0.95 - box.top - box.height / 2) / (innerHeight * 0.6);
        // A title low on the panel stops short of the top, so the lock finishes it.
        const locked = (innerHeight - panel.offsetHeight - mark.getBoundingClientRect().top) / (hold / 2);
        play(clamp(Math.max(seen, locked)));
      }
    }
  };
  const queue = () => {
    if (!queued) requestAnimationFrame(draw);
    queued = true;
  };
  const measure = () => {
    for (const { panel } of acts) panel.style.setProperty("--pin", `${Math.min(0, innerHeight - panel.offsetHeight)}px`);
    queue();
  };
  panels.classList.add("pins");
  measure();
  // Panels grow as fonts and pictures load.
  const sizes = new ResizeObserver(measure);
  for (const { panel } of acts) sizes.observe(panel);
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", measure);
}
