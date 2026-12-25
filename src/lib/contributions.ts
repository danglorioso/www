export interface ContributionDay {
  contributionCount: number;
  date: string;
}

export interface ContributionWeek {
  contributionDays: ContributionDay[];
}

export interface Contributions {
  totalContributions: number;
  weeks: ContributionWeek[];
}

const TTL_MS = 60 * 60 * 1000; // 1 hour
const TIMEOUT_MS = 4000;

const QUERY = `
  query {
    user(login: "danglorioso") {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
      }
    }
  }
`;

// Per warm function instance; the CDN cache on the pages does most of the work.
let cached: { data: Contributions; time: number } | null = null;
let inflight: Promise<Contributions> | null = null;

/** Last year of GitHub contributions. Throws on failure. */
export function fetchContributions(): Promise<Contributions> {
  if (cached && Date.now() - cached.time < TTL_MS) return Promise.resolve(cached.data);
  inflight ??= load().finally(() => {
    inflight = null;
  });
  return inflight;
}

async function load(): Promise<Contributions> {
  const token = import.meta.env.GITHUB_TOKEN;
  if (!token) throw new Error("GitHub token not configured");

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: QUERY }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  const result = await res.json();
  if (result.errors) throw new Error(result.errors[0].message);

  const data = result.data?.user?.contributionsCollection?.contributionCalendar;
  if (!res.ok || !data?.weeks) throw new Error(result.message || `GitHub API ${res.status}`);

  cached = { data, time: Date.now() };
  return data;
}

/**
 * Cache-Control for pages that render contributions on demand. Vercel's CDN
 * serves the rendered HTML for an hour, then serves it stale while it
 * re-renders in the background, so visitors never wait on GitHub. Failed
 * renders (client-side fallback) are only cached briefly.
 */
export function pageCacheControl(ok: boolean): string {
  return ok
    ? "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400"
    : "public, max-age=0, s-maxage=60";
}
