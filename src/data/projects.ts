// What each project says about itself. Keyed by the file name in src/content/projects.
// Every fact here should be checkable in the code, the live site, or a store page.

export interface Project {
  name: string;
  line: string;
  about: string;
  points: { title: string; text: string }[];
  shot?: string;
  shotAlt?: string;
  /** The live site is only for the client, so don't link to it. */
  signIn?: boolean;
  /** A number worth showing on the project's page. */
  fact?: [string, string, string?];
  /** Its page on the App Store. */
  appStore?: string;
  /** A longer page about it, on this site. */
  showcase?: string;
}

/** The big ones, in the order they appear. Everything else goes in the list. */
export const featured = ["parkquest", "contrails", "metar-decoder", "planes", "under-30", "fantasy-scoreboard"];

/** The groups on the projects page. Each project is in one. */
export const kinds: Record<string, string[]> = {
  Planes: ["contrails", "metar-decoder", "planes", "logbook", "departure-board"],
  Apps: ["parkquest", "fantasy-scoreboard", "mhd", "somerville-museum", "theatre-at-first"],
  Tools: ["under-30", "header-hero", "lyrics", "colors", "track-record-upload", "ta", "status"],
  Websites: ["comedy-on-the-loose", "scott-glorioso", "pics", "portfolio"],
};

export const projects: Record<string, Project> = {
  parkquest: {
    name: "ParkQuest",
    line: "A passport for all 65 national parks.",
    about: "Keep track of the parks you’ve been to, learn about new ones from people who have visited, and plan your next trip. Available on iPhone, iPad, and the web.",
    points: [
      { title: "On the App Store", text: "Written in React Native, with Swift modules where JavaScript wasn’t enough." },
      { title: "One server for everything", text: "The phone and the website talk to the same API and share the same types and rules." },
      { title: "65 stamps", text: "Each park has its own, and it lands on your passport page when you log a visit." },
    ],
    fact: ["139", "API endpoints and a 33-table relational database", "Backend"],
    appStore: "https://apps.apple.com/us/app/parkquest-national-park-log/id6778208311",
    showcase: "/showcase/parkquest",
  },
  contrails: {
    name: "Contrails",
    line: "My flights, in 3D.",
    about: "Maps flatten flights into lines. Contrails keeps the height, so you can see each climb, cruise, and descent from the side.",
    points: [
      { title: "Real tracks", text: "It reads the files FlightRadar24 exports for a flight, then rebuilds the path point by point." },
      { title: "Height you can turn up", text: "Planes fly far wider than they fly high, so a slider stretches altitude until the shape shows." },
      { title: "Drawn on the graphics card", text: "deck.gl draws the paths over a MapLibre map, so it stays smooth while you tilt and spin." },
    ],
    shot: "contrails",
    shotAlt: "Colored flight paths rising above a dark map of the United States",
  },
  "metar-decoder": {
    name: "METAR Decoder",
    line: "Airport weather, in plain English.",
    about: "Pilots get their weather in a code called METAR. Type an airport and this fetches the latest report, then explains every piece of it.",
    points: [
      { title: "Any airport", text: "Search by code, name, or city, or paste in a report of your own." },
      { title: "Hover to learn", text: "Each part is colored by what it describes. Point at one and it tells you what it means." },
      { title: "The whole report", text: "It also reads the remarks at the end, down to the tenth of a degree." },
    ],
    shot: "metar-decoder",
    shotAlt: "A weather report for Boston Logan, color coded, above its plain English translation",
  },
  planes: {
    name: "ADS-B Live Flight Map",
    line: "The planes overhead, straight from my antenna.",
    about: "Aircraft announce where they are over open radio. A Raspberry Pi with an antenna listens, and a map in your browser shows what it hears. No flight tracking service in between.",
    points: [
      { title: "Listen", text: "The antenna picks up signals at 1090 MHz, and dump1090 on the Pi turns them into aircraft." },
      { title: "Send", text: "A small Node.js server streams them out through a Cloudflare Tunnel, so no port on my network is open." },
      { title: "Draw", text: "The map can join several receivers at once and merges what they hear into one sky." },
    ],
  },
  "under-30": {
    name: "Under 30",
    line: "Keeps your functions short.",
    about: "Tufts computer science asks for functions of 30 lines or fewer. This does the counting for you, inside VS Code.",
    points: [
      { title: "Counts as you select", text: "Highlight some code and the status bar shows how many lines it is." },
      { title: "Checks the whole file", text: "One click finds every function over the limit, and points out braces that don’t match." },
      { title: "Your limit, not mine", text: "Thirty is only where it starts. Set it to whatever your class or team uses." },
    ],
    fact: ["999", "installs from the VS Code Marketplace, as of December 2026"],
  },
  "fantasy-scoreboard": {
    name: "Fantasy Scoreboard",
    line: "Your league’s scores, over the game.",
    about: "An Apple TV app that floats a small scoreboard over whatever you’re watching. When a starter in your league scores or a lead changes hands, it lights up and tells you who.",
    points: [
      { title: "No server", text: "The Apple TV checks ESPN itself every 10 seconds, then compares each player with the last check." },
      { title: "A video, really", text: "tvOS lets only video float over other apps. So the app draws its scoreboard as the frames of one." },
      { title: "Calm on a busy Sunday", text: "Points that land together share one card per team, so alerts don’t pile up." },
    ],
  },
  mhd: {
    name: "Massachusetts History Day",
    line: "Who takes part, and where.",
    about: "Students across Massachusetts enter History Day every year. This gives the people who run it charts and maps of who took part. I was the project manager for the JumboCode team that built it.",
    points: [
      { title: "See the years side by side", text: "Line charts, bar charts, and heatmaps of participation, drawn with D3." },
      { title: "See it on a map", text: "Schools plotted across the state with MapLibre." },
      { title: "Built to hand over", text: "It comes with a deploy guide that needs only a web browser and about 15 minutes." },
    ],
    fact: ["1,049", "commits from the team"],
    signIn: true,
  },
  logbook: {
    name: "Logbook",
    line: "A flight log for simulator pilots.",
    about: "Log the flights you fly in a simulator, see them on a map, and share them with other pilots.",
    points: [
      { title: "Public or private", text: "Share a flight with everyone or keep it to yourself." },
      { title: "Every route on a map", text: "Enter two airports and it draws the way between them." },
    ],
    shot: "logbook",
    shotAlt: "The Logbook home page",
  },
  lyrics: {
    name: "Hooked On",
    line: "Type a word. Find every lyric it lives in.",
    about: "Pick an artist and a word, and it searches their songs for every line that uses it. Search isn’t working on the live site right now.",
    points: [],
    shot: "lyrics",
    shotAlt: "Hooked On, asking for an artist and a keyword",
  },
  colors: {
    name: "Tailwind Color Match",
    line: "The closest Tailwind color to any color.",
    about: "Paste a color in nearly any format and get the nearest ones in Tailwind’s palette, measured by how different they look rather than how different their codes are.",
    points: [],
    shot: "colors",
    shotAlt: "A blue with its five closest Tailwind colors",
  },
  "header-hero": {
    name: "Header Hero",
    line: "Fills in the comment at the top of every file.",
    about: "A VS Code extension that adds a header to one file or a whole folder, with the filename and date filled in.",
    points: [],
    fact: ["145", "installs from the VS Code Marketplace, as of December 2026"],
  },
  "comedy-on-the-loose": {
    name: "Comedy on the Loose",
    line: "The home of a sketch comedy show.",
    about: "Episodes, sketches, and airing times for the TV show I co-created, in one place.",
    points: [],
  },
  "scott-glorioso": {
    name: "Scott Glorioso",
    line: "A website for a musician and producer.",
    about: "Albums, songs, and performances, built so a new release is easy to add.",
    points: [],
  },
  "track-record-upload": {
    name: "Track Records Upload",
    line: "Turns messy meet results into clean data.",
    about: "Track meets publish results in every format imaginable. This reads them and returns one tidy spreadsheet, ready for a database.",
    points: [],
    shot: "track-record-upload",
    shotAlt: "A form for uploading a track meet’s results",
  },
  "somerville-museum": {
    name: "Somerville Museum",
    line: "A catalog for historical clothing.",
    about: "Museum staff use it to record, search, and manage the collection. Built on a JumboCode team of 10 developers.",
    points: [],
  },
  "theatre-at-first": {
    name: "Theatre@First",
    line: "Where a community theatre keeps its costumes.",
    about: "Tracks costumes, props, and furniture, with a photo and tags for each. Built on a JumboCode team.",
    points: [],
  },
  status: {
    name: "Status",
    line: "Tells me when something breaks.",
    about: "It checks each of my projects every 5 minutes, and alerts me when one goes down.",
    points: [],
    shot: "status",
    shotAlt: "A list of projects with a colored dot for each one’s status",
  },
  ta: {
    name: "TA Grading",
    line: "Splits a pile of grading fairly.",
    about: "Enter the number of submissions and the names of the graders, and it shares out the work evenly.",
    points: [],
    shot: "ta",
    shotAlt: "A form asking for the number of submissions and the graders’ names",
  },
  "departure-board": {
    name: "Departure Board",
    line: "An airport departure board for your wall.",
    about: "The look is done, down to the glow of the letters. Next it needs real flights: the ones it shows today are samples.",
    points: [],
    shot: "departure-board",
    shotAlt: "A black airport departure board with glowing yellow letters",
  },
  pics: {
    name: "Dan’s Pictures",
    line: "My photos, with the camera settings.",
    about: "A small gallery of photos I’ve taken, sorted by subject and by camera.",
    points: [],
  },
  portfolio: {
    name: "danglorioso.com",
    line: "The site you’re on.",
    about: "Built with Astro and Tailwind CSS.",
    points: [],
  },
};
