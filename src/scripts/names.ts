// Each project's name acts out the project, tied to scroll: `p` runs from 0,
// as its panel comes in, to 1, shortly before the next panel starts to cover it.

const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const ease = (t: number) => 1 - (1 - t) ** 3;

type Play = (p: number) => void;

const plays: Record<string, (act: HTMLElement, letters: HTMLElement[]) => Play> = {
  // Stamps land above the words, one after another.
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

  // The report below the name turns from code into English, word by word.
  "metar-decoder"(act) {
    const parts = [...act.querySelectorAll(".report span")];
    return (p) => parts.forEach((s, i) => s.classList.toggle("coded", p < 0.45 + i * 0.08));
  },

  // Raw hex from the radio resolves into the name.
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
    const word = act.querySelector<HTMLElement>(".word:last-child")!;
    const code = [...act.querySelectorAll<HTMLElement>(".code i")];
    return (p) => {
      const n = p >= 0.97 ? 30 : Math.round(clamp((p - 0.15) / 0.65) * 34);
      word.textContent = String(n);
      act.classList.toggle("over", n > 30);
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
  const acts = [...document.querySelectorAll<HTMLElement>("[data-act]")].map((el) => ({
    panel: el,
    mark: el.previousElementSibling!,
    // Where panels don't pin, what has to be on screen for the act to make sense.
    watch: el.querySelector<HTMLElement>(".stamps, .report") ?? el.querySelector<HTMLElement>(".name")!,
    play: plays[el.dataset.act!](el, [...el.querySelectorAll<HTMLElement>(".name i")]),
  }));
  let queued = false;
  const draw = () => {
    queued = false;
    for (const { panel, mark, watch, play } of acts) {
      if (getComputedStyle(panel).position === "sticky") {
        play(clamp(0.6 - mark.getBoundingClientRect().top / (innerHeight * 0.9)));
        continue;
      }
      const box = watch.getBoundingClientRect();
      const middle = box.top + box.height / 2;
      play(clamp((innerHeight * 1.05 - middle) / (innerHeight * 0.6)));
    }
  };
  const queue = () => {
    if (!queued) requestAnimationFrame(draw);
    queued = true;
  };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  draw();
}
