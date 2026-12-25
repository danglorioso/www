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
  { date: "2025-12-27", title: "First commit", text: "An empty web app" },
  { date: "2026-05-20", title: "iPhone app begins", text: "My first native app" },
  { date: "2026-07-14", title: "On the App Store", text: "Eight weeks later" },
  { date: "2026-08-31", title: "Past the 64", text: "Monuments, historic sites, and more" },
];
