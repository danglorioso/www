import commitsByDay from "./parkquest-commits.json";

/** The 64 National Parks, in the order their stamps sit on the wall. */
export const PARKS: [code: string, name: string][] = [
  ["acad", "Acadia"], ["npsa", "American Samoa"], ["arch", "Arches"], ["badl", "Badlands"],
  ["bibe", "Big Bend"], ["bisc", "Biscayne"], ["blca", "Black Canyon of the Gunnison"], ["brca", "Bryce Canyon"],
  ["cany", "Canyonlands"], ["care", "Capitol Reef"], ["cave", "Carlsbad Caverns"], ["chis", "Channel Islands"],
  ["chir", "Chiricahua"], ["cong", "Congaree"], ["crla", "Crater Lake"], ["cuva", "Cuyahoga Valley"],
  ["deva", "Death Valley"], ["dena", "Denali"], ["drto", "Dry Tortugas"], ["ever", "Everglades"],
  ["gaar", "Gates of the Arctic"], ["jeff", "Gateway Arch"], ["glac", "Glacier"], ["glba", "Glacier Bay"],
  ["grca", "Grand Canyon"], ["grte", "Grand Teton"], ["grba", "Great Basin"], ["grsa", "Great Sand Dunes"],
  ["grsm", "Great Smoky Mountains"], ["gumo", "Guadalupe Mountains"], ["hale", "Haleakalā"], ["havo", "Hawaiʻi Volcanoes"],
  ["hosp", "Hot Springs"], ["indu", "Indiana Dunes"], ["isro", "Isle Royale"], ["jotr", "Joshua Tree"],
  ["katm", "Katmai"], ["kefj", "Kenai Fjords"], ["king", "Kings Canyon"], ["kova", "Kobuk Valley"],
  ["lacl", "Lake Clark"], ["lavo", "Lassen Volcanic"], ["maca", "Mammoth Cave"], ["meve", "Mesa Verde"],
  ["mora", "Mount Rainier"], ["neri", "New River Gorge"], ["noca", "North Cascades"], ["olym", "Olympic"],
  ["pefo", "Petrified Forest"], ["pinn", "Pinnacles"], ["redw", "Redwood"], ["romo", "Rocky Mountain"],
  ["sagu", "Saguaro"], ["sequ", "Sequoia"], ["shen", "Shenandoah"], ["thro", "Theodore Roosevelt"],
  ["viis", "Virgin Islands"], ["voya", "Voyageurs"], ["whsa", "White Sands"], ["wica", "Wind Cave"],
  ["wrst", "Wrangell–St. Elias"], ["yell", "Yellowstone"], ["yose", "Yosemite"], ["zion", "Zion"],
];

/** What the stamp popup says about each park, from ParkQuest: its full name, its states, what kind of park it is, and its code in ParkQuest’s links. */
export const PARK_INFO: Record<string, [name: string, states: string, kind: string, link: string]> = {
  acad: ["Acadia National Park", "Maine", "National Park", "acad"],
  arch: ["Arches National Park", "Utah", "National Park", "arch"],
  badl: ["Badlands National Park", "South Dakota", "National Park", "badl"],
  bibe: ["Big Bend National Park", "Texas", "National Park", "bibe"],
  bisc: ["Biscayne National Park", "Florida", "National Park", "bisc"],
  blca: ["Black Canyon Of The Gunnison National Park", "Colorado", "National Park", "blca"],
  brca: ["Bryce Canyon National Park", "Utah", "National Park", "brca"],
  cany: ["Canyonlands National Park", "Utah", "National Park", "cany"],
  care: ["Capitol Reef National Park", "Utah", "National Park", "care"],
  cave: ["Carlsbad Caverns National Park", "New Mexico", "National Park", "cave"],
  chir: ["Chiricahua National Park", "Arizona", "National Park", "chir"],
  chis: ["Channel Islands National Park", "California", "National Park", "chis"],
  cong: ["Congaree National Park", "South Carolina", "National Park", "cong"],
  crla: ["Crater Lake National Park", "Oregon", "National Park", "crla"],
  cuva: ["Cuyahoga Valley National Park", "Ohio", "National Park", "cuva"],
  dena: ["Denali National Park & Preserve", "Alaska", "National Park & Preserve", "dena"],
  deva: ["Death Valley National Park", "California and Nevada", "National Park", "deva"],
  drto: ["Dry Tortugas National Park", "Florida", "National Park", "drto"],
  ever: ["Everglades National Park", "Florida", "National Park", "ever"],
  gaar: ["Gates of the Arctic National Park & Preserve", "Alaska", "National Park & Preserve", "gaar"],
  glac: ["Glacier National Park", "Montana", "National Park", "glac"],
  glba: ["Glacier Bay National Park & Preserve", "Alaska", "National Park & Preserve", "glba"],
  grba: ["Great Basin National Park", "Nevada", "National Park", "grba"],
  grca: ["Grand Canyon National Park", "Arizona", "National Park", "grca"],
  grsa: ["Great Sand Dunes National Park & Preserve", "Colorado", "National Park & Preserve", "grsa"],
  grsm: ["Great Smoky Mountains National Park", "North Carolina and Tennessee", "National Park", "grsm"],
  grte: ["Grand Teton National Park", "Wyoming", "National Park", "grte"],
  gumo: ["Guadalupe Mountains National Park", "Texas", "National Park", "gumo"],
  hale: ["Haleakalā National Park", "Hawaii", "National Park", "hale"],
  havo: ["Hawaiʻi Volcanoes National Park", "Hawaii", "National Park", "havo"],
  hosp: ["Hot Springs National Park", "Arkansas", "National Park", "hosp"],
  indu: ["Indiana Dunes National Park", "Indiana", "National Park", "indu"],
  isro: ["Isle Royale National Park", "Michigan", "National Park", "isro"],
  jeff: ["Gateway Arch National Park", "Missouri", "National Park", "jeff"],
  jotr: ["Joshua Tree National Park", "California", "National Park", "jotr"],
  katm: ["Katmai National Park & Preserve", "Alaska", "National Park & Preserve", "katm"],
  kefj: ["Kenai Fjords National Park", "Alaska", "National Park", "kefj"],
  king: ["Kings Canyon National Park", "California", "National Parks", "king"],
  kova: ["Kobuk Valley National Park", "Alaska", "National Park", "kova"],
  lacl: ["Lake Clark National Park & Preserve", "Alaska", "National Park & Preserve", "lacl"],
  lavo: ["Lassen Volcanic National Park", "California", "National Park", "lavo"],
  maca: ["Mammoth Cave National Park", "Kentucky", "National Park", "maca"],
  meve: ["Mesa Verde National Park", "Colorado", "National Park", "meve"],
  mora: ["Mount Rainier National Park", "Washington", "National Park", "mora"],
  neri: ["New River Gorge National Park & Preserve", "West Virginia", "National Park & Preserve", "neri"],
  noca: ["North Cascades National Park", "Washington", "National Park", "noca"],
  npsa: ["National Park of American Samoa", "American Samoa", "National Park", "npsa"],
  olym: ["Olympic National Park", "Washington", "National Park", "olym"],
  pefo: ["Petrified Forest National Park", "Arizona", "National Park", "pefo"],
  pinn: ["Pinnacles National Park", "California", "National Park", "pinn"],
  redw: ["Redwood National and State Parks", "California", "National and State Parks", "redw"],
  romo: ["Rocky Mountain National Park", "Colorado", "National Park", "romo"],
  sagu: ["Saguaro National Park", "Arizona", "National Park", "sagu"],
  sequ: ["Sequoia National Park", "California", "National Parks", "sequ"],
  shen: ["Shenandoah National Park", "Virginia", "National Park", "shen"],
  thro: ["Theodore Roosevelt National Park", "North Dakota", "National Park", "thro"],
  viis: ["Virgin Islands National Park", "Virgin Islands", "National Park", "viis"],
  voya: ["Voyageurs National Park", "Minnesota", "National Park", "voya"],
  whsa: ["White Sands National Park", "New Mexico", "National Park", "whsa"],
  wica: ["Wind Cave National Park", "South Dakota", "National Park", "wica"],
  wrst: ["Wrangell–St. Elias National Park & Preserve", "Alaska", "National Park & Preserve", "wrst"],
  yell: ["Yellowstone National Park", "Idaho, Montana, and Wyoming", "National Park", "yell"],
  yose: ["Yosemite National Park", "California", "National Park", "yose"],
  zion: ["Zion National Park", "Utah", "National Park", "zion"],
};

const DAY = 86_400_000;
const at = (iso: string) => Date.parse(`${iso}T00:00:00Z`);

/**
 * Every commit on main, as a running total per calendar day. The counts come
 * from `git log origin/main --format=%ad --date=short` in the ParkQuest repo.
 */
const counts = commitsByDay as Record<string, number>;
const keys = Object.keys(counts).sort();
export const FIRST_DAY = keys[0];
export const LAST_DAY = keys[keys.length - 1];
export const DAYS_WITH_COMMITS = keys.length;

export const climb: { date: string; total: number }[] = [];
let running = 0;
for (let t = at(FIRST_DAY); t <= at(LAST_DAY); t += DAY) {
  const date = new Date(t).toISOString().slice(0, 10);
  running += counts[date] ?? 0;
  climb.push({ date, total: running });
}
export const TOTAL_COMMITS = running;

export const dayIndex = (iso: string) => Math.round((at(iso) - at(FIRST_DAY)) / DAY);

/** Commits per month, for the table under the chart. */
export const months = Object.entries(
  climb.reduce<Record<string, number>>((m, { date }) => {
    const k = date.slice(0, 7);
    m[k] = (m[k] ?? 0) + (counts[date] ?? 0);
    return m;
  }, {}),
).map(([k, n]) => ({
  label: new Date(`${k}-15T00:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" }),
  n,
}));

export const waypoints = [
  { date: "2025-12-27", title: "First commit", text: "Just a bare-bones web app: Next.js, React, and Tailwind" },
  { date: "2026-05-20", title: "iPhone app begins", text: "My first native app" },
  { date: "2026-07-14", title: "On the App Store", text: "Eight weeks later" },
  { date: "2026-08-31", title: "Past the 64 national parks", text: "Added monuments, historic sites, and more" },
  { date: "2026-12-11", title: "The v2 redesign", text: "Rebuilt the look of the whole app, on iPhone, iPad, and the web" },
];
