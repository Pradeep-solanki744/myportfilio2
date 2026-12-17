const GITHUB_USERNAME = "Pradeep-solanki744";
const CACHE_DURATION = 60 * 60 * 1000;
const RESPONSE_CACHE_CONTROL =
  "public, s-maxage=3600, stale-while-revalidate=86400";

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

const readGitHubJson = async (response, hasToken) => {
  if (!response.ok) {
    const message =
      response.status === 403
        ? hasToken
          ? "GitHub rejected the request. Check GITHUB_TOKEN permissions or API rate limits."
          : "GitHub's unauthenticated API quota is exhausted. Set GITHUB_TOKEN in the server environment for a higher limit."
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

  if (cachedGithubData && Date.now() < cachedUntil) {
    return sendJson(res, 200, cachedGithubData, {
      "Cache-Control": RESPONSE_CACHE_CONTROL,
    });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  const headers = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-github-activity",
  };
  if (token) headers.Authorization = `Bearer ${token}`;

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
        readGitHubJson(profileResponse, Boolean(token)),
        readGitHubJson(repositoriesResponse, Boolean(token)),
        readGitHubJson(activityResponse, Boolean(token)),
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
