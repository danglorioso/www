// The working parts of the project cards on Home. Each plays once as it scrolls
// into view, then belongs to whoever touches it.

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = (t: number) => 1 - (1 - t) ** 3;

/** Runs `step` from 0 to 1 over `ms`. Returns a way to stop it. */
function play(ms: number, step: (t: number) => void) {
  let id = 0;
  const start = performance.now();
  const go = (now: number) => {
    const t = Math.min(1, Math.max(0, (now - start) / ms));
    step(t);
    if (t < 1) id = requestAnimationFrame(go);
  };
  id = requestAnimationFrame(go);
  return () => cancelAnimationFrame(id);
}

/** Picks one button of a row, on click, hover, or a timer until someone touches it. */
function row(card: HTMLElement, buttons: HTMLButtonElement[], pick: (i: number) => void, hover: boolean) {
  let i = 0;
  let timer = 0;
  const show = (n: number) => {
    i = n;
    buttons.forEach((b, k) => b.setAttribute("aria-pressed", String(k === n)));
    pick(n);
  };
  const stop = () => clearInterval(timer);
  buttons.forEach((b, n) => {
    for (const e of hover ? ["click", "pointerenter", "focus"] : ["click"]) b.addEventListener(e, () => (stop(), show(n)));
  });
  card.addEventListener("pointerenter", stop);
  card.addEventListener("focusin", stop);
  // Once around, then it rests.
  return () => {
    let left = buttons.length;
    timer = window.setInterval(() => (show((i + 1) % buttons.length), --left || stop()), 1500);
  };
}

/** The message a plane sends to say its name: 112 bits, ending in a checksum. */
export function identify(name: string) {
  const six = [...name.toUpperCase().replace(/[^A-Z0-9 ]/g, "").padEnd(8).slice(0, 8)].map((c) => (c.charCodeAt(0) & 63).toString(2).padStart(6, "0")).join("");
  const bits = [..."8D4840D620"].map((c) => parseInt(c, 16).toString(2).padStart(4, "0")).join("") + six;
  const sum = [...bits, ..."0".repeat(24)].map(Number);
  const poly = [..."1111111111111010000001001"].map(Number);
  for (let i = 0; i < 88; i++) if (sum[i]) poly.forEach((b, k) => (sum[i + k] ^= b));
  const all = bits + sum.slice(88).join("");
  return all.match(/.{4}/g)!.map((b) => parseInt(b, 2).toString(16).toUpperCase()).join("").replace(/(.{8})(?=.)/g, "$1 ");
}

const parts: Record<string, (card: HTMLElement) => () => void> = {
  parkquest(card) {
    const stamps = [...card.querySelectorAll<HTMLElement>(".stamp")];
    const again = card.querySelector<HTMLButtonElement>("[data-again]")!;
    // Replay fades in once the last stamp is down, and out while they land.
    const land = () => {
      again.classList.remove("ready");
      const landing = stamps.map((s, i) => {
        s.getAnimations().forEach((a) => a.cancel());
        return s.animate([{ opacity: 0, scale: 2.1, rotate: "18deg" }, { opacity: 1, scale: 0.94, rotate: "0deg", offset: 0.7 }, { opacity: 1, scale: 1, rotate: "0deg" }], { duration: 380, delay: 120 + i * 260, easing: "cubic-bezier(0.5, 0, 0.8, 0.6)", fill: "backwards" }).finished;
      });
      Promise.all(landing).then(() => again.classList.add("ready"), () => {});
    };
    again.addEventListener("click", () => again.classList.contains("ready") && land());

    // Point at a stamp and it does what it does in the app when tapped: squishes, and splashes 12 specks of ink.
    const stage = card.querySelector<HTMLElement>(".stage")!;
    const splash = (stamp: HTMLElement) => {
      const size = stamp.offsetWidth;
      stamp.animate({ scale: ["1 1", "1.12 0.88", "0.94 1.06", "1.04 0.96", "0.98 1.02", "1 1"], offset: [0, 0.14, 0.36, 0.58, 0.79, 1] }, { duration: 640, easing: "ease-out" });
      for (let i = 0; i < 12; i++) {
        const angle = ((i + Math.random() * 0.7) / 12) * Math.PI * 2;
        const [x, y] = [Math.cos(angle) * size, Math.sin(angle) * size];
        const rim = 0.44 + Math.random() * 0.06;
        const far = 0.2 + Math.random() * 0.14;
        const wide = (0.02 + Math.random() * 0.028) * size;
        const speck = document.createElement("i");
        speck.className = "speck";
        speck.style.cssText = `left:${stamp.offsetLeft + size / 2 + x * rim - wide / 2}px;top:${stamp.offsetTop + stamp.offsetHeight / 2 + y * rim - wide / 2}px;width:${wide}px;height:${wide}px`;
        stage.prepend(speck);
        speck.animate([{ opacity: 1, translate: "0 0", scale: 1 }, { opacity: 0.85, offset: 0.7 }, { opacity: 0, translate: `${x * far}px ${y * far}px`, scale: 0.45 }], { duration: 640, delay: Math.random() * 70, easing: "cubic-bezier(0.2, 0.7, 0.3, 1)" }).finished.finally(() => speck.remove());
      }
    };
    // The card's link covers the stamps, so go by where the pointer is.
    let over: HTMLElement | undefined;
    const point = (e: PointerEvent) => {
      const now = stamps.find((s) => {
        const r = s.getBoundingClientRect();
        return e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
      });
      if (now && now !== over && !calm && again.classList.contains("ready")) splash(now);
      over = now;
    };
    stage.addEventListener("pointermove", point);
    stage.addEventListener("pointerdown", point);
    stage.addEventListener("pointerleave", () => (over = undefined));
    return land;
  },

  contrails(card) {
    const canvas = card.querySelector("canvas")!;
    const ctx = canvas.getContext("2d")!;
    const range = card.querySelector("input")!;
    // Start and end on the grid, cruise height, color.
    const flights: [number, number, number, number, number, string][] = [[-0.95, 0.3, 0.9, -0.35, 1, "#7db4ff"], [-0.8, -0.45, 0.95, 0.3, 0.85, "#ff8a7a"], [-0.5, 0.6, 0.35, -0.6, 0.6, "#ffd479"], [0.1, 0.6, 0.9, -0.35, 0.5, "#8be0b0"], [-0.95, 0.3, -0.1, -0.6, 0.55, "#c9a7ff"]];
    let spin = -0.35;
    let tilt = 0.42;
    let w = 0;
    let h = 0;
    let stop = () => {};
    const spot = (x: number, y: number, z: number): [number, number] => {
      const a = x * Math.cos(spin) - y * Math.sin(spin);
      const b = x * Math.sin(spin) + y * Math.cos(spin);
      const size = Math.min(w * 0.36, 400);
      const near = 1 / (1 - b * 0.22);
      return [w / 2 + a * size * near, h * 0.58 + b * size * Math.sin(tilt) * near - z * Math.min(h * 0.44, w * 0.26) * Math.cos(tilt) * near];
    };
    const line = (points: [number, number][]) => {
      ctx.beginPath();
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    };
    const draw = () => {
      const up = Number(range.value) / 100;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgb(148 180 240 / 0.2)";
      for (let i = -5; i <= 5; i++) {
        line([spot(i / 5, -0.8, 0), spot(i / 5, 0.8, 0)]);
        line([spot(-1, (i / 5) * 0.8, 0), spot(1, (i / 5) * 0.8, 0)]);
      }
      for (const [x1, y1, x2, y2, top, color] of flights) {
        const path = Array.from({ length: 61 }, (_, i) => {
          const t = i / 60;
          // Climb, cruise, descend.
          const s = Math.min(1, t / 0.26, (1 - t) / 0.32);
          return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 0.1, s * s * (3 - 2 * s) * top * up] as const;
        });
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 1;
        path.forEach(([x, y, z], i) => i % 3 === 0 && line([spot(x, y, 0), spot(x, y, z)]));
        ctx.globalAlpha = 1;
        ctx.lineWidth = 2.25;
        line(path.map(([x, y, z]) => spot(x, y, z)));
      }
    };
    new ResizeObserver(() => {
      const dpr = Math.min(2, devicePixelRatio);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }).observe(canvas);
    range.addEventListener("input", () => (stop(), draw()));
    canvas.addEventListener("pointerdown", (e) => (stop(), canvas.setPointerCapture(e.pointerId)));
    canvas.addEventListener("pointermove", (e) => {
      if (!canvas.hasPointerCapture(e.pointerId)) return;
      spin -= e.movementX * 0.006;
      tilt = Math.min(1.2, Math.max(0.12, tilt + e.movementY * 0.005));
      draw();
    });
    return () => {
      stop = play(2600, (t) => {
        range.value = String(ease(t) * 80);
        spin = -0.35 + ease(t) * 0.75;
        draw();
      });
    };
  },

  "metar-decoder"(card) {
    const says = card.querySelector<HTMLElement>(".says")!;
    const codes = [...card.querySelectorAll<HTMLButtonElement>(".codes button")];
    // Only read out what someone picked, not the tour.
    codes.forEach((c) => c.addEventListener("focus", () => says.setAttribute("aria-live", "polite")));
    return row(card, codes, (i) => {
      if (says.textContent === codes[i].dataset.says) return;
      says.textContent = codes[i].dataset.says!;
      if (!calm) says.animate([{ opacity: 0, translate: "0 6px" }, { opacity: 1, translate: "0 0" }], { duration: 220, easing: "ease-out" });
    }, true);
  },

  "under-30"(card) {
    const range = card.querySelector("input")!;
    const number = card.querySelector("output")!;
    const lines = [...card.querySelectorAll<HTMLElement>(".func i")];
    const set = (n: number) => {
      range.value = String(n);
      number.textContent = String(n);
      card.classList.toggle("over", n > 30);
      lines.forEach((l, i) => ((l.style.opacity = i < n ? "1" : "0"), l.classList.toggle("red", i > 29)));
    };
    set(30);
    let stop = () => {};
    range.addEventListener("input", () => (stop(), set(Number(range.value))));
    // Counts up, goes four over, and comes back to the limit.
    return () => {
      stop = play(3000, (t) => set(t < 0.6 ? Math.max(1, Math.round((t / 0.6) * 34)) : t < 0.82 ? 34 : Math.round(34 - ((t - 0.82) / 0.18) * 4)));
    };
  },

  planes(card) {
    const input = card.querySelector("input")!;
    const hex = card.querySelector<HTMLElement>(".hex")!;
    let stop = () => {};
    const send = () => {
      stop();
      const old = hex.textContent!;
      const real = identify(input.value);
      if (calm) return void (hex.textContent = real);
      // Only the characters that change flicker.
      stop = play(420, (t) => (hex.textContent = [...real].map((c, i) => (c === old[i] || i / real.length < t ? c : "0123456789ABCDEF"[Math.floor(Math.random() * 16)])).join("")));
    };
    input.addEventListener("input", send);
    return () => {
      const real = identify(input.value);
      stop = play(1100, (t) => (hex.textContent = [...real].map((c, i) => (c === " " || i / real.length < t ? c : "0123456789ABCDEF"[Math.floor(Math.random() * 16)])).join("")));
    };
  },

  "fantasy-scoreboard"(card) {
    const alerts = [...card.querySelectorAll<HTMLElement>(".alert img")];
    return row(card, [...card.querySelectorAll<HTMLButtonElement>(".plays button")], (i) => {
      alerts.forEach((a, k) => a.classList.toggle("up", k === i));
      if (!calm) alerts[i].animate([{ scale: 0.5, opacity: 0 }, { scale: 1.05, opacity: 1, offset: 0.65 }, { scale: 1, opacity: 1 }], { duration: 380, easing: "ease-out" });
    }, false);
  },
};

const watch = new IntersectionObserver(
  (seen) => {
    for (const e of seen) {
      if (!e.isIntersecting) continue;
      watch.unobserve(e.target);
      starts.get(e.target)!();
    }
  },
  { threshold: 0.6 },
);
const starts = new Map<Element, () => void>();
for (const card of document.querySelectorAll<HTMLElement>("[data-live]")) {
  const start = parts[card.dataset.live!](card);
  if (calm) {
    // Nothing moves by itself; Contrails starts with its height up so it isn't flat.
    if (card.dataset.live === "contrails") {
      const range = card.querySelector("input")!;
      range.value = "80";
      range.dispatchEvent(new Event("input"));
    }
    continue;
  }
  watch.observe(card.querySelector(".stage")!);
  starts.set(card.querySelector(".stage")!, start);
}
