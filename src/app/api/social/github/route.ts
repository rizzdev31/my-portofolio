import { NextResponse } from "next/server";

export interface ContributionDay {
  date: string;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GithubProfilePayload {
  maskedHandle: string;
  followers: number;
  publicRepos: number;
  totalContributions: number;
  contributionsLabel: string;
  days: ContributionDay[];
  source: "live" | "fallback";
}

function parseContributionCells(html: string): {
  total: number;
  days: ContributionDay[];
} {
  const headingMatch = html.match(
    /([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i
  );
  const total = headingMatch
    ? parseInt(headingMatch[1].replace(/,/g, ""), 10) || 404
    : 404;

  const daysMap = new Map<string, 0 | 1 | 2 | 3 | 4>();

  // Handle attribute order either data-date...data-level or data-level...data-date
  const reA = /data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"/g;
  const reB = /data-level="([0-4])"[^>]*data-date="(\d{4}-\d{2}-\d{2})"/g;

  let m: RegExpExecArray | null;
  while ((m = reA.exec(html)) !== null) {
    daysMap.set(m[1], Number(m[2]) as 0 | 1 | 2 | 3 | 4);
  }
  while ((m = reB.exec(html)) !== null) {
    if (!daysMap.has(m[2])) {
      daysMap.set(m[2], Number(m[1]) as 0 | 1 | 2 | 3 | 4);
    }
  }

  const days = Array.from(daysMap.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, level]) => ({ date, level }));

  return { total, days };
}

export async function GET() {
  const username = "rizzdev31";

  try {
    const [userRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers: {
          "User-Agent": "rizz-portfolio-app",
          Accept: "application/vnd.github+json",
        },
        next: { revalidate: 3600 },
      }),
      fetch(`https://github.com/users/${username}/contributions`, {
        headers: { "User-Agent": "Mozilla/5.0" },
        next: { revalidate: 3600 },
      }),
    ]);

    const userJson = userRes.ok ? await userRes.json() : null;
    const contribHtml = contribRes.ok ? await contribRes.text() : "";

    const parsed = contribHtml
      ? parseContributionCells(contribHtml)
      : { total: 404, days: [] };

    const payload: GithubProfilePayload = {
      maskedHandle: "r*******1",
      followers: Number(userJson?.followers ?? 4),
      publicRepos: Number(userJson?.public_repos ?? 17),
      totalContributions: parsed.total || 404,
      contributionsLabel: `${parsed.total || 404} contributions in the last year`,
      days: parsed.days,
      source: contribRes.ok ? "live" : "fallback",
    };

    return NextResponse.json(payload);
  } catch {
    const fallback: GithubProfilePayload = {
      maskedHandle: "r*******1",
      followers: 4,
      publicRepos: 17,
      totalContributions: 404,
      contributionsLabel: "404 contributions in the last year",
      days: [],
      source: "fallback",
    };
    return NextResponse.json(fallback);
  }
}
