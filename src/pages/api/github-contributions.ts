import { fetchContributions } from "../../lib/contributions";

export const prerender = false;

export async function GET() {
  try {
    const contributions = await fetchContributions();
    return new Response(JSON.stringify(contributions), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=3600, s-maxage=3600",
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to fetch contributions";
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
