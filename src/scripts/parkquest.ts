import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Scroll choreography for the ParkQuest page. CSS pins each .stage; here every
// act gets one timeline, scrubbed by how far its section has scrolled. Times
// inside a timeline are fractions of the act, from 0 to 1.

const one = <T extends Element = HTMLElement>(q: string, el: ParentNode = document) => el.querySelector<T>(q)!;
const all = <T extends Element = HTMLElement>(q: string, el: ParentNode = document) => [...el.querySelectorAll<T>(q)];
const vw = () => document.documentElement.clientWidth;
const vh = () => one(".pq .stage").clientHeight;

type Build = (tl: gsap.core.Timeline, stage: HTMLElement) => void;

/** `start` is when a scene begins to move. Scenes that open empty begin before they reach the top, so nobody scrolls through a blank screen. */
function act(sel: string, build: Build, start = "top top") {
  const section = one(sel);
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: section, start, end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true },
  });
  build(tl, one(".stage", section));
  // Pads the timeline to exactly 1, so fractions mean what they say.
  tl.set({}, {}, 1);
}

/** In at `a`, out at `b`. Leave `b` off to stay. */
function show(tl: gsap.core.Timeline, el: gsap.TweenTarget, a: number, b?: number, d = 0.05, y = 50) {
  tl.fromTo(el, { autoAlpha: 0, y }, { autoAlpha: 1, y: 0, duration: d, ease: "power2.out" }, a);
  if (b !== undefined) tl.to(el, { autoAlpha: 0, y: -y, duration: d, ease: "power2.in" }, b - d);
}

// Both rest sizes also leave room for the text under the ring.
const ringStart = () => Math.min(vw() * 0.8, vh() * 0.56, 2 * (one(".title").offsetTop - vh() * 0.42 - 10));
/** Wide enough for the ring's opening to clear the farthest corner. */
const ringEnd = () => (Math.hypot(vw() / 2, vh() * 0.58) / 0.346) * 1.04;

const ringClosed = () => Math.max(110, Math.min(vw() * 0.62, vh() * 0.44, 2 * (one(".bye").offsetTop - vh() * 0.3 - 16), 2 * (vh() * 0.3 - 76)));

/** Zooms the ring, and keeps the landscape just large enough to fill it. */
function zoom(tl: gsap.core.Timeline, stage: HTMLElement, from: () => number, to: () => number, vars: gsap.TweenVars, at: number) {
  const scene = one(".scene", stage);
  scene.style.transformOrigin = "50% 42%";
  const set = (ring: number) => {
    const r = ring * 0.352;
    stage.style.setProperty("--ring", `${ring}px`);
    scene.style.transform = `scale(${Math.min(1, Math.max(r / (vh() * 0.42), r / (vw() * 0.5)))})`;
  };
  const ring = { v: from() };
  set(from());
  tl.fromTo(ring, { v: from }, { v: to, ...vars, onUpdate: () => set(ring.v) }, at);
}

function open(tl: gsap.core.Timeline, stage: HTMLElement) {
  const q = gsap.utils.selector(stage);
  zoom(tl, stage, ringStart, ringEnd, { duration: 0.42, ease: "power2.in" }, 0);
  tl.to(q(".title"), { autoAlpha: 0, y: -60, scale: 1.12, duration: 0.14, ease: "power1.in" }, 0.04);
  tl.set(q(".seal"), { autoAlpha: 0 }, 0.43);
  // Sunrise
  tl.fromTo(q(".sun"), { y: "14vh" }, { y: "-20vh", duration: 0.6, ease: "power1.inOut" }, 0.15);
  tl.to(q(".dawn"), { opacity: 1, duration: 0.35 }, 0.36);
  tl.to(q(".stars"), { opacity: 0, duration: 0.2 }, 0.32);
  show(tl, q(".over"), 0.4, 0.86);
  // Then fly down into the trees, each ridge faster than the one behind it. The trees stop partway:
  // scrolling on carries them off the top as the next scene comes up out of the same dark ground.
  [0, 4, 14, 34].forEach((n, i) => tl.to(q(`.r${i}`), { y: `${n + 6}vh`, scale: 1 + 0.1 * i, duration: 0.34, ease: "power1.in" }, 0.66));
  tl.to(q(".shore"), { y: () => (vw() <= 900 ? "-14vh" : "-40vh"), duration: 0.34, ease: "power1.in" }, 0.66);
}

function trip(tl: gsap.core.Timeline, stage: HTMLElement) {
  const q = gsap.utils.selector(stage);
  const pts: [number, number][] = JSON.parse(stage.dataset.stops!);
  const n = pts.length;
  const svg = one<SVGSVGElement>(".ca", stage);
  const world = one<SVGGElement>("g", svg);
  const car = one<SVGCircleElement>(".car", svg);
  const legs = all<SVGPathElement>(".leg", svg);
  const labels = all<SVGTextElement>("text", svg);
  const lengths = legs.map((l) => l.getTotalLength());
  svg.removeAttribute("viewBox");
  gsap.set([q(".intro"), q(".outro"), q(".prints li")], { yPercent: -50 });

  // `leg` is how far along the loop we are, in stops. `near` is 0 for the whole
  // state and 1 for close up on the car.
  const s = { leg: 0, near: 0, labels: 0 };
  const render = () => {
    const W = vw();
    const H = vh();
    const small = W <= 900;
    const i = Math.min(n - 1, Math.floor(s.leg));
    const f = s.leg - i;
    const at = legs[i].getPointAtLength(lengths[i] * f);
    const far = Math.min((H * (small ? 0.56 : 0.8)) / 345, (W * (small ? 0.86 : 0.42)) / 300);
    const k = far * (1 + s.near * (small ? 1.1 : 1.5));
    const x = 150 + (at.x - 150) * s.near;
    const y = 172 + (at.y - 172) * s.near;
    const cx = W * (small ? 0.5 : 0.28);
    const cy = H * (small ? 0.4 - 0.14 * s.near : 0.53);
    world.setAttribute("transform", `translate(${cx - x * k} ${cy - y * k}) scale(${k})`);
    svg.style.setProperty("--s", String(k));
    car.setAttribute("cx", String(at.x));
    car.setAttribute("cy", String(at.y));
    legs.forEach((l, j) => {
      const done = gsap.utils.clamp(0, 1, s.leg - j);
      l.style.strokeDasharray = `${done} 2`;
      l.style.visibility = done > 0 ? "visible" : "hidden";
    });
    labels.forEach((t) => (t.style.opacity = String(s.labels)));
  };
  tl.eventCallback("onUpdate", render);
  ScrollTrigger.addEventListener("refresh", render);
  render();

  tl.fromTo(svg, { opacity: 0.22 }, { opacity: 1, duration: 0.05 }, 0.12);
  tl.to(q(".intro"), { autoAlpha: 0, y: -60, duration: 0.05, ease: "power2.in" }, 0.1);
  tl.to(s, { near: 1, duration: 0.08, ease: "power2.inOut" }, 0.11);

  // Park, then drive. Each print lands on the pile as the car pulls in.
  const from = 0.18;
  const step = (0.82 - from) / n;
  q(".prints li").forEach((li, i) => {
    const a = from + i * step;
    const lean = getComputedStyle(li).getPropertyValue("--tilt");
    tl.fromTo(li, { opacity: 0, y: () => vh() * 0.7, rotation: i % 2 ? 16 : -16 }, { opacity: 1, y: 0, rotation: lean, duration: step * 0.42, ease: "power3.out" }, a);
    if (i < n - 1) tl.to(s, { leg: i + 1, duration: step * 0.5, ease: "sine.inOut" }, a + step * 0.62);
  });
  tl.to(q(".prints li"), { x: () => vw() * 0.8, rotation: 24, opacity: 0, duration: 0.05, ease: "power2.in", stagger: { each: 0.003, from: "end" } }, 0.82);
  tl.to(s, { leg: n - 0.0001, duration: 0.08, ease: "sine.inOut" }, 0.83);
  tl.to(s, { near: 0, duration: 0.09, ease: "power2.inOut" }, 0.83);
  tl.to(s, { labels: 1, duration: 0.03 }, 0.9);
  show(tl, q(".outro"), 0.89);
}

function sixty(tl: gsap.core.Timeline, stage: HTMLElement) {
  const q = gsap.utils.selector(stage);
  const cells = q("li");
  const rnd = gsap.utils.random;
  const small = 0.86;
  const [card, list, a, b] = [".card64", ".card64 ul", "h2.a", "h2.b"].map((s) => one(s, stage));
  gsap.set(card, { top: 0, transformPerspective: 1100 });
  // A heading and what's under it sit together in the middle of the space below the ParkQuest bar.
  // First that's the stamps, then the whole card once it has shrunk.
  const middle = (h2: HTMLElement, height: number) => {
    const bar = one(".bar");
    const top = bar.offsetTop + bar.offsetHeight;
    const spare = vh() - top - h2.offsetHeight - height;
    const gap = Math.max(12, Math.min(vh() * 0.08, spare / 3));
    const start = top + Math.max(12, (spare - gap) / 2);
    return { h2: start, below: start + h2.offsetHeight + gap };
  };
  const stamps = () => middle(a, list.offsetHeight);
  const whole = () => middle(b, card.offsetHeight * small);
  tl.set(a, { top: () => stamps().h2 }, 0);
  tl.set(b, { top: () => whole().h2 }, 0);
  cells.forEach((li, i) => {
    tl.fromTo(
      li,
      { x: () => rnd(-0.75, 0.75) * vw(), y: () => rnd(-0.8, 0.8) * vh(), scale: () => rnd(2.5, 7), rotation: () => rnd(-80, 80), autoAlpha: 0 },
      { x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 1, duration: 0.24, ease: "power3.out" },
      0.01 + ((i * 37) % 64) * 0.0021,
    );
  });
  show(tl, q("h2.a"), 0.2, 0.52);
  // Stamps shrink into dots as the card arrives around them.
  tl.fromTo([stage, stage.parentElement], { backgroundColor: "#0C1912" }, { backgroundColor: "#F2EBDB", duration: 0.12 }, 0.54);
  tl.fromTo(q(".card64"), { y: () => stamps().below - list.offsetTop }, { y: () => whole().below - (card.offsetHeight * (1 - small)) / 2, duration: 0.14, ease: "power2.inOut" }, 0.54);
  tl.to(q(".plate"), { opacity: 1, duration: 0.08 }, 0.56);
  tl.to(q("li img"), { scale: 0, rotation: 40, duration: 0.07, ease: "power2.in", stagger: { amount: 0.08, from: "center" } }, 0.53);
  tl.to(q("li i"), { scale: 1, duration: 0.07, ease: "back.out(2)", stagger: { amount: 0.08, from: "center" } }, 0.58);
  tl.to(q(".chrome"), { opacity: 1, duration: 0.06 }, 0.62);
  tl.to(q(".card64"), { scale: small, duration: 0.14, ease: "power2.inOut" }, 0.54);
  tl.set(q("h2.b"), { color: "#1B1A16" }, 0);
  show(tl, q("h2.b"), 0.64);
}

function tour(tl: gsap.core.Timeline, stage: HTMLElement) {
  const q = gsap.utils.selector(stage);
  const phone = one(".hero-phone", stage);
  const glass = one(".glass", phone);
  const scr = q(".scr:not(.done)");
  const done = q(".done");
  const caps = q(".caps li");
  const tap = q(".tap");
  const taps: ([number, number] | null)[] = JSON.parse(one(".caps", stage).dataset.taps!);
  const n = scr.length;
  const from = 0.16;
  // The passport gets extra time, for the tilt and the scroll.
  const step = (1 - from) / (n + 1);
  const at = (i: number) => from + (i + (i > 3 ? 1 : 0)) * step;
  const small = vw() <= 900;

  gsap.set([scr.slice(1), done], { autoAlpha: 0 });
  gsap.set(caps, { yPercent: small ? 0 : -50 });
  tl.fromTo(phone, { y: () => vh() * 0.12, rotationX: 48, scale: 1.1 }, { y: 0, rotationX: 0, scale: 1, duration: from, ease: "power2.out" }, 0);

  caps.forEach((c, i) => show(tl, c, at(i) - (i ? 0 : 0.08), i < n - 1 ? at(i + 1) : undefined, 0.022, 40));

  // A finger taps, then the next screen arrives the way it does in the app.
  taps.forEach((t, i) => {
    if (!t) return;
    const when = at(i + 1) - 0.03;
    tl.set(tap, { left: `${t[0]}%`, top: `${t[1]}%` }, when - 0.012);
    tl.fromTo(tap, { opacity: 0, scale: 1.8 }, { opacity: 1, scale: 1, duration: 0.012, immediateRender: false }, when - 0.01);
    tl.to(tap, { opacity: 0, scale: 0.7, duration: 0.01 }, when + 0.004);
  });
  const enter = (i: number, vars: gsap.TweenVars) =>
    tl.fromTo(scr[i], { autoAlpha: 1, ...vars }, { autoAlpha: 1, xPercent: 0, yPercent: 0, opacity: 1, duration: 0.026, ease: "power2.out", immediateRender: false }, at(i) - 0.02);
  enter(1, { yPercent: 100 });
  enter(2, { opacity: 0 });
  enter(3, { opacity: 0 });
  enter(4, { xPercent: 100 });
  enter(5, { opacity: 0 });

  // The stamp starts bigger than the screen and lands on the page, exactly over
  // the one in the real screenshot, which then takes its place.
  const land = at(2) + 0.055;
  const place = () => {
    // In the 1320 by 2868 screenshot the stamp is 510 wide, centered at 769.
    return { w: (glass.clientWidth * 510) / 1320, y: phone.offsetTop + glass.offsetTop + (glass.clientHeight * 769) / 2868 - vh() / 2 };
  };
  gsap.set(q(".press-stamp"), { xPercent: -50, yPercent: -50, width: () => place().w });
  tl.fromTo(
    q(".press-stamp"),
    { opacity: 0, scale: () => (vw() * 1.1) / place().w, x: () => vw() * 0.1, y: () => place().y, rotation: 24 },
    { opacity: 1, scale: 1, x: 0, rotation: 7, duration: 0.055, ease: "power3.in" },
    land - 0.055,
  );
  tl.to(phone, { scale: 0.965, duration: 0.005 }, land);
  tl.to(phone, { scale: 1, duration: 0.018, ease: "back.out(3)" }, land + 0.005);
  tl.set(done, { autoAlpha: 1 }, land + 0.001);
  tl.to(q(".press-stamp"), { opacity: 0, duration: 0.004 }, land + 0.002);
  tl.set(done, { autoAlpha: 0 }, at(3) + 0.007);

  // The passport tilts, like the phone in your hand, and its foil follows.
  const shine = foil(one(".foil", stage));
  const tilt = { deg: 0, lift: 0 };
  const lean = (deg: number, a: number, b: number) => {
    tl.to(tilt, { deg, duration: (b - a) * step, ease: "sine.inOut", onUpdate: () => shine(tilt.deg, tilt.lift) }, at(3) + a * step);
    tl.to(phone, { rotationY: deg, duration: (b - a) * step, ease: "sine.inOut" }, at(3) + a * step);
  };
  tl.to(tilt, { lift: 1, duration: step * 0.14 }, at(3) + step * 0.06);
  lean(-24, 0.06, 0.44);
  lean(18, 0.44, 0.84);
  lean(0, 0.84, 1.08);
  tl.to(tilt, { lift: 0, duration: step * 0.2 }, at(3) + step * 0.88);
  // Then the page scrolls back through the years.
  tl.to(q(".you-page"), { yPercent: (-508 / 1464) * 100, duration: step * 0.62, ease: "sine.inOut" }, at(3) + step * 1.12);
}

/**
 * The app's foil, from its HolographicShine: the angle picks which two rainbows
 * show, brightness comes up with movement, and the light slides across in a loop.
 */
function foil(el: HTMLElement) {
  const waves = all(".wave", el);
  const seal = one(".holo", el);
  const lights = all(".light", el);
  return (deg: number, lift: number) => {
    const angle = (deg * Math.PI) / 180;
    const phase = gsap.utils.wrap(0, 4, 1.5 + angle * 9);
    waves.forEach((w, i) => {
      const d = Math.abs(phase - i);
      w.style.opacity = String(Math.max(0, 1 - Math.min(d, 4 - d)) * 0.8 * lift);
    });
    seal.style.opacity = String(0.5 * lift);
    // In widths of the light itself: 2.4 cover widths a radian, looping every 1.7.
    const x = gsap.utils.wrap(0, 1.7, angle * 2.4);
    lights.forEach((l, i) => l.style.setProperty("--x", `${((x - i * 1.7) / 0.7) * 100}%`));
  };
}

function pad(tl: gsap.core.Timeline, stage: HTMLElement) {
  const q = gsap.utils.selector(stage);
  const ipad = one(".ipad", stage);
  // Big enough that the frame is off screen and only map shows.
  const full = () => Math.max(vw() / ipad.offsetWidth, vh() / ipad.offsetHeight) * 1.75;
  const [, explore, passport] = q(".ipad img");
  tl.fromTo(ipad, { scale: full, xPercent: -34, yPercent: 14, transformOrigin: "50% 50%" }, { scale: 1, xPercent: 0, yPercent: 0, duration: 0.5, ease: "power2.inOut" }, 0);
  tl.fromTo(q("h2.a"), { autoAlpha: 1, scale: 1 }, { autoAlpha: 0, scale: 0.8, duration: 0.14, ease: "power1.in" }, 0.12);
  show(tl, q(".b"), 0.44);
  tl.to(explore, { opacity: 1, duration: 0.06 }, 0.64);
  tl.to(passport, { opacity: 1, duration: 0.06 }, 0.82);
}

function when(tl: gsap.core.Timeline, stage: HTMLElement) {
  const q = gsap.utils.selector(stage);
  const bars = one(".bars", stage);
  const phone = one(".chart-phone", stage);
  const glass = one(".glass", phone);
  const visits: number[] = JSON.parse(bars.dataset.visits!);
  gsap.set(q(".end"), { yPercent: vw() <= 900 ? 0 : -50 });
  const names: string[] = JSON.parse(bars.dataset.months!);
  const label = one(".read b", stage);
  const value = one(".read span", stage);

  tl.fromTo(q(".bars i"), { scaleY: 0 }, { scaleY: 1, duration: 0.16, ease: "power3.out", stagger: 0.012 }, 0.0);
  // A finger's worth of scrubbing across the year.
  const cursor = { m: 0 };
  let shown = -1;
  tl.fromTo(cursor, { m: 0 }, {
    m: 11.99,
    duration: 0.34,
    onUpdate() {
      const m = Math.floor(cursor.m);
      if (m === shown) return;
      shown = m;
      label.textContent = names[m];
      value.textContent = `${visits[m].toLocaleString("en-US")} visits`;
      [...bars.children].forEach((b, i) => ((b as HTMLElement).style.opacity = i === m ? "1" : "0.4"));
    },
  }, 0.2);
  tl.call(() => [...bars.children].forEach((b) => ((b as HTMLElement).style.opacity = tl.scrollTrigger!.direction > 0 ? "1" : "0.4")), [], 0.55);
  tl.to(q(".say"), { autoAlpha: 0, y: -50, duration: 0.06 }, 0.56);
  tl.to(q(".bars span"), { opacity: 0, duration: 0.05 }, 0.56);

  // Each bar flies to its own place in the phone's chart and takes its color, so
  // when it fades there's nothing to see change. Measured in the screenshot
  // (800 by 1738): each bar's left, right, and top, all standing on 709.
  const real = [
    [59, 109, 692], [117, 167, 692], [175, 225, 685], [232, 282, 685], [289, 339, 663], [346, 397, 623],
    [404, 455, 605], [461, 512, 618], [518, 569, 627], [576, 627, 654], [634, 684, 687], [690, 742, 688],
  ];
  // Computed styles keep the fractions of a pixel that offsetLeft rounds away.
  const css = (el: Element, ...names: ("left" | "top" | "bottom" | "width" | "height" | "marginLeft" | "marginTop" | "paddingLeft" | "paddingTop")[]) =>
    names.reduce((sum, n) => sum + parseFloat(getComputedStyle(el)[n]), 0);
  const px = () => css(glass, "width") / 800;
  const py = () => css(glass, "height") / 1738;
  const ink: Record<string, string> = { quiet: "#d1d5cb", mid: "#8e9c8e", busy: "#1f3d2e" };
  tl.fromTo(phone, { autoAlpha: 0, y: () => vh() * 0.5 }, { autoAlpha: 1, y: 0, duration: 0.2, ease: "power2.out" }, 0.56);
  ([...bars.children] as HTMLElement[]).forEach((cell, i) => {
    const bar = cell.firstElementChild as HTMLElement;
    const [left, right, top] = real[i];
    const round = Math.min(9, (709 - top) / 2);
    const sx = () => ((right - left) * px()) / css(cell, "width");
    const sy = () => ((709 - top) * py()) / css(bar, "height");
    const move = { duration: 0.22, ease: "power2.inOut" };
    tl.to(cell, {
      x: () => css(phone, "left", "marginLeft", "paddingLeft") + left * px() - css(bars, "left", "marginLeft") - (i * (css(bars, "width") - css(cell, "width"))) / 11,
      y: () => css(phone, "top", "marginTop", "paddingTop") + 709 * py() - vh() + css(bars, "bottom"),
      scaleX: sx,
      scaleY: sy,
      ...move,
    }, 0.58);
    // Undoes the squash, so the corners land round.
    const corner = () => `${Math.max(4, Math.min(12, vw() * 0.008))}px`;
    tl.fromTo(bar, { "--rx": corner, "--ry": corner }, { "--rx": () => `${(round * px()) / sx()}px`, "--ry": () => `${(round * py()) / sy()}px`, ...move }, 0.58);
    tl.to(bar, { backgroundColor: ink[cell.className], ...move }, 0.58);
  });
  tl.to(bars, { opacity: 0, duration: 0.03 }, 0.81);
  show(tl, q(".end"), 0.76);
}

function wall(tl: gsap.core.Timeline, stage: HTMLElement) {
  const q = gsap.utils.selector(stage);
  stage.classList.add("on");
  gsap.set(q("h2"), { yPercent: -50 });
  q(".col").forEach((c, i) => tl.fromTo(c, { yPercent: i % 2 ? -22 : 8 }, { yPercent: i % 2 ? 8 : -22, duration: 1 }, 0));
  tl.fromTo(q(".tilt"), { scale: 1.35 }, { scale: 1, duration: 1 }, 0);
  show(tl, q("h2"), 0.12, 0.92, 0.12);
}

function climb(section: HTMLElement, still = false) {
  const stage = one(".stage", section);
  const totals: number[] = JSON.parse(stage.dataset.totals!);
  const stopDays: number[] = JSON.parse(stage.dataset.stops!);
  const start = Date.parse(`${stage.dataset.start}T00:00:00Z`);
  const last = totals.length - 1;
  const max = totals[last];
  const svg = one<SVGSVGElement>(".hill", stage);
  const world = one<SVGGElement>("g", svg);
  const [body, edge] = all<SVGPathElement>("path", world);
  const hiker = one(".hiker", stage);
  const sun = one(".sun", stage);
  const dawn = one(".dawn", stage);
  const stars = one(".stars", stage);
  const far = one<SVGSVGElement>(".far", stage);
  const big = one(".tally b", stage);
  const day = one(".day", stage);
  const tally = one(".tally", stage);
  const items = all(".stops li", stage);
  let W = 0, H = 0;
  let px: number[] = [], py: number[] = [];

  function layout() {
    W = stage.clientWidth;
    H = stage.clientHeight;
    const ground = H * 0.7;
    const summit = H * (W < 900 ? 0.42 : 0.24);
    px = totals.map((_, i) => W * (0.04 + (i / last) * 0.84));
    py = totals.map((t) => ground - (t / max) * (ground - summit));
    const line = px.map((x, i) => `${x.toFixed(1)},${py[i].toFixed(1)}`).join("L");
    const deep = H * 3;
    edge.setAttribute("d", `M${-W},${ground}L${line}L${W * 0.93},${H * 0.42}L${W * 1.1},${H * 0.62}L${W * 2},${ground}`);
    body.setAttribute("d", `M${-W},${ground}L${line}L${W * 0.93},${H * 0.42}L${W * 1.1},${H * 0.62}L${W * 2},${ground}V${deep}H${-W}Z`);
  }

  function render(p: number) {
    // The last stop is two weeks from the end, so the hiker slows down there.
    const lastStop = stopDays[stopDays.length - 1];
    const f = p < 0.56 ? (p / 0.56) * lastStop : lastStop + Math.min(1, (p - 0.56) / 0.18) * (last - lastStop);
    const walk = f / last;
    const back = gsap.parseEase("power2.inOut")(gsap.utils.clamp(0, 1, (p - 0.74) / 0.19));
    const i = Math.min(last - 1, Math.floor(f));
    const x = px[i] + (px[i + 1] - px[i]) * (f - i);
    const y = py[i] + (py[i + 1] - py[i]) * (f - i);
    const zoom = W < 900 ? 5 : 3.4;
    const s = zoom + (1 - zoom) * back;
    // Follow the hiker, easing to the whole mountain (no offset) at the end.
    const tx = (W * 0.62 - x * zoom) * (1 - back);
    const ty = (H * 0.6 - y * zoom) * (1 - back);
    world.setAttribute("transform", `translate(${tx} ${ty}) scale(${s})`);
    hiker.style.transform = `translate(${x * s + tx}px, ${y * s + ty}px)`;
    dawn.style.opacity = String(walk ** 2.2);
    stars.style.opacity = String(1 - walk);
    sun.style.transform = `translateY(${(0.42 - walk * 0.5) * H + back * 0.06 * H}px)`;
    far.style.transform = `translateX(${-walk * 30}%)`;
    const n = Math.round(f);
    big.textContent = totals[n].toLocaleString("en-US");
    day.textContent = new Date(start + n * 86_400_000).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
    tally.style.transform = `scale(${1 - 0.2 * back})`;
    tally.style.transformOrigin = "0 0";
    if (still) return;
    // The latest stop the hiker has passed, or the summary once at the top.
    const passed = back > 0.6 ? items.length - 1 : back > 0 ? -1 : stopDays.filter((d) => d <= n).length - 1;
    items.forEach((el, k) => {
      if (el.classList.contains("on") === (k === passed)) return;
      el.classList.toggle("on", k === passed);
      gsap.to(el, { opacity: k === passed ? 1 : 0, y: k === passed ? 0 : 24, duration: 0.35, overwrite: true });
    });
  }
  layout();
  render(still ? 1 : 0);
  return { layout, render };
}

function layers(tl: gsap.core.Timeline, stage: HTMLElement) {
  const q = gsap.utils.selector(stage);
  const stack = one(".stack", stage);
  const slabs = [".app", ".web", ".shared", ".api", ".db"].map((s) => one(`.slab${s}`, stage));
  const notes = q(".notes li");
  const small = vw() <= 900;
  gsap.set(notes, { yPercent: small ? 0 : -50 });
  const dim = "brightness(0.38)";
  const lit = "brightness(1)";
  const gap = () => vh() * (small ? 0.105 : 0.15);
  const z = (i: number) => (2 - i) * gap();

  // The title and the screen start as one group, centered below the bar.
  const h2 = one("h2", stage);
  const iso = one(".iso", stage);
  const first = () => {
    const bar = one(".bar");
    const top = bar.offsetTop + bar.offsetHeight;
    const card = stack.offsetHeight * 1.1;
    const between = vh() * 0.045;
    const start = top + (vh() - top - h2.offsetHeight - between - card) / 2;
    return { h2: start - h2.offsetTop, card: start + h2.offsetHeight + between + card / 2 - iso.offsetTop };
  };
  tl.fromTo(stack, { rotationX: 0, rotationZ: 0, scale: 1.1, x: () => vw() / 2 - iso.offsetLeft, y: () => first().card }, { rotationX: 58, rotationZ: -36, scale: small ? 0.9 : 1, x: 0, y: 0, duration: 0.2, ease: "power2.inOut" }, 0.06);
  slabs.forEach((s, i) => tl.fromTo(s, { z: (4 - i) * 2 }, { z: () => z(i), duration: 0.18, ease: "power2.inOut" }, 0.14));
  tl.fromTo(h2, { autoAlpha: 1, y: () => first().h2 }, { autoAlpha: 0, y: () => first().h2 - 60, duration: 0.06 }, 0.12);

  // Each layer lights up and slides out while its note shows.
  const from = 0.32;
  const step = (0.98 - from) / slabs.length;
  tl.fromTo(slabs, { filter: lit }, { filter: dim, duration: 0.03 }, from - 0.02);
  slabs.forEach((s, i) => {
    const a = from + i * step;
    tl.to(s, { filter: lit, x: () => vh() * 0.05, y: () => vh() * 0.05, duration: 0.03, ease: "power2.out" }, a);
    if (i < slabs.length - 1) tl.to(s, { filter: dim, x: 0, y: 0, duration: 0.03 }, a + step - 0.01);
    show(tl, notes[i], a, i < slabs.length - 1 ? a + step : undefined, 0.028, 40);
  });
}

function close(tl: gsap.core.Timeline, stage: HTMLElement) {
  const q = gsap.utils.selector(stage);
  zoom(tl, stage, ringEnd, ringClosed, { duration: 0.5, ease: "power2.out" }, 0.04);
  tl.fromTo([q(".world"), q(".seal")], { y: 0 }, { y: () => -vh() * 0.12, duration: 0.34, ease: "power2.inOut" }, 0.24);
  tl.fromTo(q(".sun"), { y: "-20vh" }, { y: "4vh", duration: 0.7 }, 0);
  tl.fromTo(q(".dawn"), { opacity: 1 }, { opacity: 0, duration: 0.5 }, 0.1);
  tl.fromTo(q(".stars"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.35);
  show(tl, q(".bye"), 0.46, undefined, 0.16);
}

function start() {
  const bar = one(".bar");
  const heroEnds = () => bar.classList.toggle("show", scrollY > innerHeight * 0.9);
  addEventListener("scroll", heroEnds, { passive: true });
  heroEnds();

  const section = one(".climb");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const c = climb(section, true);
    addEventListener("resize", () => (c.layout(), c.render(1)));
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add("motion");
  act(".open", open);
  act(".trip", trip);
  act(".sixty", sixty, "top 80%");
  act(".tour", tour, "top 80%");
  act(".pad", pad);
  act(".when", when);
  act(".wall", wall);

  const c = climb(section);
  const state = { p: 0 };
  gsap.to(state, {
    p: 1,
    ease: "none",
    onUpdate: () => c.render(state.p),
    scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: 0.5, onRefresh: () => (c.layout(), c.render(state.p)) },
  });

  act(".layers", layers);
  all(".lesson").forEach((el) =>
    gsap.fromTo(el, { opacity: 0.12, y: 70 }, { opacity: 1, y: 0, ease: "power1.out", scrollTrigger: { trigger: el, start: "top 92%", end: "top 55%", scrub: 0.5 } }),
  );
  act(".close", close);
}

start();
