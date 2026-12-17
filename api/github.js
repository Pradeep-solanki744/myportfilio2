const GITHUB_USERNAME = "Pradeep-solanki744";
const CACHE_DURATION = 15 * 60 * 1000;
const RESPONSE_CACHE_CONTROL =
  "public, s-maxage=900, stale-while-revalidate=3600";

let cachedGithubData;
let cachedUntil = 0;

const sendJson = (res, statusCode, payload, headers = {}) => {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  Object.entries(headers).forEach(([name, value]) => {
    res.setHeader(name, value);
  });
  res.end(JSON.stringify(payload));
};

const readGitHubJson = async (response) => {
  if (!response.ok) {
    const message =
      response.status === 403
        ? "GitHub rejected the request. Check GITHUB_TOKEN permissions or API rate limits."
        : `GitHub API request failed with status ${response.status}.`;
    throw new Error(message);
  }

  return response.json();
};

export async function handleGithubRequest(
  req,
  res,
  token = globalThis.process?.env?.GITHUB_TOKEN,
) {
  if (req.method !== "GET") {
    return sendJson(
      res,
      405,
      { error: "Method not allowed." },
      { Allow: "GET", "Cache-Control": "no-store" },
    );
  }

  if (!token) {
    return sendJson(
      res,
      503,
      {
        error:
          "GitHub API token is not configured. Set GITHUB_TOKEN in the server environment.",
      },
      { "Cache-Control": "no-store" },
    );
  }

  if (cachedGithubData && Date.now() < cachedUntil) {
    return sendJson(res, 200, cachedGithubData, {
      "Cache-Control": RESPONSE_CACHE_CONTROL,
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  const headers = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${token}`,
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-github-activity",
  };

  try {
    const [profileResponse, repositoriesResponse, activityResponse] =
      await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
          headers,
          signal: controller.signal,
        }),
        fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&direction=desc&per_page=100&type=owner`,
          { headers, signal: controller.signal },
        ),
        fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=6`,
          { headers, signal: controller.signal },
        ),
      ]);

    const [profile, repositories, activity] = await Promise.all([
      readGitHubJson(profileResponse),
      readGitHubJson(repositoriesResponse),
      readGitHubJson(activityResponse),
    ]);

    if (!Array.isArray(repositories) || !Array.isArray(activity)) {
      throw new Error("GitHub returned an unexpected activity response.");
    }

    cachedGithubData = { profile, repositories, activity };
    cachedUntil = Date.now() + CACHE_DURATION;
    return sendJson(res, 200, cachedGithubData, {
      "Cache-Control": RESPONSE_CACHE_CONTROL,
    });
  } catch (error) {
    if (error.name === "AbortError") {
      return sendJson(
        res,
        504,
        { error: "GitHub API request timed out. Please try again." },
        { "Cache-Control": "no-store" },
      );
    }

    console.error("GitHub activity API failed:", error);
    return sendJson(
      res,
      502,
      { error: error.message || "Unable to load GitHub activity." },
      { "Cache-Control": "no-store" },
    );
  } finally {
    clearTimeout(timeout);
  }
}

export default function handler(req, res) {
  return handleGithubRequest(req, res);
}
