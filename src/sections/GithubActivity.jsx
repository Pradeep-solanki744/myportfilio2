import { useEffect, useState } from "react";
import {
  BookOpen,
  Code2,
  ExternalLink,
  GitBranch,
  GitCommitHorizontal,
  GitFork,
  GitPullRequest,
  Github,
  RefreshCw,
  Star,
  UsersRound,
} from "lucide-react";

const GITHUB_USERNAME = "Pradeep-solanki744";
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const CONTRIBUTION_API_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;
const GITHUB_CACHE_KEY = "portfolio-github-data";
const AUTO_REFRESH_INTERVAL = 60 * 60 * 1000;
const RESOURCE_KEYS = ["profile", "repos", "contributions", "activity"];
const initialResource = {
  status: "loading",
  data: null,
  error: "",
  isStale: false,
};

const readGithubCache = () => {
  try {
    const cache = JSON.parse(
      window.localStorage.getItem(GITHUB_CACHE_KEY) || "null",
    );
    if (
      Number.isFinite(cache?.updatedAt) &&
      RESOURCE_KEYS.every((key) => cache.data?.[key] != null)
    ) {
      return cache;
    }
  } catch (error) {
    console.warn("Could not read cached GitHub data.", error);
  }
  return null;
};

const writeGithubCache = (data) => {
  try {
    window.localStorage.setItem(
      GITHUB_CACHE_KEY,
      JSON.stringify({ updatedAt: Date.now(), data }),
    );
  } catch (error) {
    console.warn("Could not save GitHub data to local cache.", error);
  }
};

const createInitialGithubData = (cache) =>
  Object.fromEntries(
    RESOURCE_KEYS.map((key) => [
      key,
      cache
        ? {
            status: "success",
            data: cache.data[key],
            error: "",
            isStale: false,
          }
        : initialResource,
    ]),
  );

const eventIcons = {
  PushEvent: GitCommitHorizontal,
  CreateEvent: GitBranch,
  ForkEvent: GitFork,
  PullRequestEvent: GitPullRequest,
  WatchEvent: Star,
};

const describeEvent = (event) => {
  const { payload = {}, type } = event;

  switch (type) {
    case "PushEvent": {
      const commitCount = payload.size ?? payload.commits?.length ?? 0;
      return `Pushed ${commitCount} ${commitCount === 1 ? "commit" : "commits"}`;
    }
    case "CreateEvent":
      return `Created ${payload.ref_type || "repository content"}${
        payload.ref ? `: ${payload.ref}` : ""
      }`;
    case "ForkEvent":
      return "Forked a repository";
    case "PullRequestEvent":
      return `${payload.action || "Updated"} pull request${
        payload.pull_request?.title ? `: ${payload.pull_request.title}` : ""
      }`;
    case "WatchEvent":
      return "Starred a repository";
    case "IssuesEvent":
      return `${payload.action || "Updated"} issue${
        payload.issue?.title ? `: ${payload.issue.title}` : ""
      }`;
    case "IssueCommentEvent":
      return `Commented on an issue${
        payload.issue?.title ? `: ${payload.issue.title}` : ""
      }`;
    case "ReleaseEvent":
      return `${payload.action || "Published"} a release${
        payload.release?.tag_name ? `: ${payload.release.tag_name}` : ""
      }`;
    default:
      return (
        type?.replace(/Event$/, "").replace(/([a-z])([A-Z])/g, "$1 $2") ||
        "GitHub activity"
      );
  }
};

const formatDate = (date) =>
  new Date(date).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const getContributionWeeks = (contributions) => {
  if (!Array.isArray(contributions)) return [];

  const weeks = [];
  contributions.forEach((contribution) => {
    const weekday = new Date(`${contribution.date}T00:00:00`).getDay();
    if (weekday === 0 || weeks.length === 0) weeks.push([]);
    weeks[weeks.length - 1].push(contribution);
  });
  return weeks;
};

const ContributionGraph = ({ resource }) => {
  const weeks = getContributionWeeks(resource.data?.contributions);
  const total = resource.data?.total?.lastYear;
  const levels = [
    "bg-muted/70",
    "bg-primary/25",
    "bg-primary/45",
    "bg-primary/70",
    "bg-primary",
  ];

  return (
    <div className="glass github-panel rounded-3xl border border-primary/15 p-5 sm:p-7 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <h3 className="text-lg md:text-xl font-bold text-foreground">
            Contribution activity
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Daily contributions over the last year
          </p>
        </div>
        {resource.status === "success" && (
          <p className="text-sm font-semibold text-primary">
            {total ?? 0} contributions
          </p>
        )}
      </div>

      {resource.status === "loading" && (
        <div className="flex items-center gap-3 py-10 text-sm text-muted-foreground">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
          Loading contribution graph…
        </div>
      )}

      {resource.status === "error" && (
        <p className="py-8 text-sm text-muted-foreground">
          Contribution data is temporarily unavailable. View the current graph
          on{" "}
          <a
            href={`${GITHUB_PROFILE_URL}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            GitHub
          </a>
          .
        </p>
      )}

      {resource.status === "success" && weeks.length > 0 && (
        <div
          className="mt-6 overflow-x-auto pb-2"
          role="img"
          aria-label={`Contribution graph showing ${total ?? 0} contributions over the last year`}
        >
          <div className="grid min-w-[720px] grid-flow-col grid-rows-7 gap-1">
            {weeks.flatMap((week, weekIndex) =>
              Array.from({ length: 7 }, (_, dayIndex) => {
                const contribution = week[dayIndex];
                const level = Math.min(contribution?.level ?? 0, 4);

                return (
                  <span
                    key={`${weekIndex}-${dayIndex}`}
                    title={
                      contribution
                        ? `${contribution.count} contributions on ${contribution.date}`
                        : "No contributions"
                    }
                    className={`h-3 w-3 rounded-[3px] ${levels[level]}`}
                  />
                );
              }),
            )}
          </div>
          <div className="mt-3 flex items-center justify-end gap-2 text-xs text-muted-foreground">
            <span>Less</span>
            {levels.map((level) => (
              <span
                key={level}
                aria-hidden="true"
                className={`h-3 w-3 rounded-[3px] ${level}`}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      )}

      {resource.status === "success" && weeks.length === 0 && (
        <p className="py-8 text-sm text-muted-foreground">
          No contribution data is available yet.
        </p>
      )}
    </div>
  );
};

const ResourceMessage = ({ resource, loadingText, errorText }) => {
  if (resource.status === "loading") {
    return (
      <p className="py-6 text-sm text-muted-foreground">{loadingText}</p>
    );
  }
  if (resource.status === "error") {
    return (
      <p className="py-6 text-sm text-muted-foreground">
        {errorText} {resource.error}
      </p>
    );
  }
  return null;
};

export const GithubActivity = () => {
  const [cacheSnapshot] = useState(readGithubCache);
  const [githubData, setGithubData] = useState({
    ...createInitialGithubData(cacheSnapshot),
  });
  const [retryCount, setRetryCount] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(
    cacheSnapshot ? new Date(cacheSnapshot.updatedAt) : null,
  );

  useEffect(() => {
    if (
      retryCount === 0 &&
      cacheSnapshot &&
      Date.now() - cacheSnapshot.updatedAt < AUTO_REFRESH_INTERVAL
    ) {
      return undefined;
    }

    const controller = new AbortController();
    const signal = controller.signal;
    const requests = [
      ["github", "/api/github"],
      ["contributions", CONTRIBUTION_API_URL],
    ];

    const fetchResource = async ([key, url]) => {
      try {
        const response = await fetch(url, { signal });
        const data = await response.json().catch(() => null);
        if (!response.ok) {
          const rateLimitExceeded =
            response.status === 403 &&
            response.headers.get("x-ratelimit-remaining") === "0";
          const resetTime = Number(
            response.headers.get("x-ratelimit-reset"),
          );
          const resetMessage =
            rateLimitExceeded && Number.isFinite(resetTime)
              ? ` Try again after ${new Date(resetTime * 1000).toLocaleTimeString()}.`
              : "";
          throw new Error(
            data?.error ||
              (rateLimitExceeded
                ? `GitHub's public API rate limit is exhausted.${resetMessage}`
                : `Request failed with status ${response.status}.`),
          );
        }

        if (
          key === "contributions" &&
          !Array.isArray(data?.contributions)
        ) {
          throw new Error("Contribution data had an unexpected format.");
        }

        if (key === "github") {
          if (
            !data?.profile ||
            !Array.isArray(data.repositories) ||
            !Array.isArray(data.activity)
          ) {
            throw new Error("GitHub returned an unexpected activity response.");
          }

          const ownRepos = data.repositories.filter((repo) => !repo.fork);
          const languageCounts = ownRepos.reduce((counts, repo) => {
            if (repo.language) {
              counts[repo.language] = (counts[repo.language] || 0) + 1;
            }
            return counts;
          }, {});

          const normalizedRepos = {
            latest: ownRepos.slice(0, 6),
            languages: Object.entries(languageCounts).sort(
              ([, countA], [, countB]) => countB - countA,
            ),
            languageRepoCount: Object.values(languageCounts).reduce(
              (total, count) => total + count,
              0,
            ),
          };

          const successResource = (resourceData) => ({
            status: "success",
            data: resourceData,
            error: "",
            isStale: false,
          });
          return {
            key,
            resources: {
              profile: successResource(data.profile),
              repos: successResource(normalizedRepos),
              activity: successResource(data.activity),
            },
          };
        }

        return {
          key,
          resource: {
            status: "success",
            data,
            error: "",
            isStale: false,
          },
        };
      } catch (error) {
        if (error.name === "AbortError") return null;
        const failedResource = {
          status: "error",
          data: null,
          error: error.message || "Unable to load GitHub data.",
          isStale: false,
        };
        if (key === "github") {
          return {
            key,
            resources: {
              profile: failedResource,
              repos: failedResource,
              activity: failedResource,
            },
          };
        }
        return {
          key,
          resource: failedResource,
        };
      }
    };

    Promise.all(requests.map(fetchResource)).then((results) => {
      if (signal.aborted) return;

      const resourceResults = results
        .filter(Boolean)
        .flatMap(({ key, resource, resources }) =>
          resources
            ? Object.entries(resources).map(([resourceKey, value]) => ({
                key: resourceKey,
                resource: value,
              }))
            : [{ key, resource }],
        );
      const savedCache = readGithubCache();
      const nextData = Object.fromEntries(
        resourceResults.map(({ key, resource }) => {
            if (resource.status === "success") return [key, resource];
            const cachedData = savedCache?.data?.[key];
            if (cachedData != null) {
              return [
                key,
                {
                  status: "success",
                  data: cachedData,
                  error: resource.error,
                  isStale: true,
                },
              ];
            }
            return [key, resource];
          }),
      );
      setGithubData(nextData);

      const allResourcesLoaded =
        resourceResults.length === RESOURCE_KEYS.length &&
        resourceResults.every(
          ({ resource }) => resource.status === "success",
      );
      if (allResourcesLoaded) {
        writeGithubCache(
          Object.fromEntries(
            Object.entries(nextData).map(([key, resource]) => [
              key,
              resource.data,
            ]),
          ),
        );
        setLastUpdated(new Date());
      } else if (savedCache) {
        setLastUpdated(new Date(savedCache.updatedAt));
      }
      setIsRefreshing(false);
    });

    return () => controller.abort();
  }, [retryCount, cacheSnapshot]);

  useEffect(() => {
    const refreshInterval = window.setInterval(() => {
      setIsRefreshing(true);
      setRetryCount((count) => count + 1);
    }, AUTO_REFRESH_INTERVAL);

    return () => window.clearInterval(refreshInterval);
  }, []);

  const { profile, repos, contributions, activity } = githubData;
  const latestRepos = repos.data?.latest || [];
  const languages = repos.data?.languages || [];
  const languageRepoCount = repos.data?.languageRepoCount || 0;
  const recentEvents = activity.data || [];
  const isInitialLoading = Object.values(githubData).some(
    (resource) => resource.status === "loading",
  );
  const hasStaleData = Object.values(githubData).some(
    (resource) => resource.isStale,
  );
  const staleDataError = Object.values(githubData).find(
    (resource) => resource.isStale,
  )?.error;
  const stats = [
    {
      label: "Repositories",
      value: profile.data?.public_repos,
      icon: BookOpen,
      href: `${GITHUB_PROFILE_URL}?tab=repositories`,
    },
    {
      label: "Followers",
      value: profile.data?.followers,
      icon: UsersRound,
      href: `${GITHUB_PROFILE_URL}?tab=followers`,
    },
    {
      label: "Following",
      value: profile.data?.following,
      icon: UsersRound,
      href: `${GITHUB_PROFILE_URL}?tab=following`,
    },
    {
      label: "Contributions",
      value: contributions.data?.total?.lastYear,
      icon: GitCommitHorizontal,
      href: `${GITHUB_PROFILE_URL}?tab=overview`,
    },
  ];

  return (
    <section
      id="github-activity"
      data-reveal
      className="py-20 md:py-28 relative overflow-hidden"
    >
      <div className="absolute -left-24 top-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto max-w-6xl px-4 md:px-6 relative z-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10 md:mb-14">
          <div className="max-w-3xl">
            <span className="text-secondary-foreground text-xs md:text-sm font-medium tracking-wider uppercase">
              Open-source activity
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              My GitHub{" "}
              <span className="font-serif italic font-normal text-primary">
                profile.
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm md:text-base text-muted-foreground">
              Contributions, recent repositories, and public development activity.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
            >
              <Github className="h-4 w-4" />
              Visit GitHub
              <ExternalLink className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => {
                setIsRefreshing(true);
                setRetryCount((count) => count + 1);
              }}
              disabled={isInitialLoading || isRefreshing}
              className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw
                className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`}
              />
              {isRefreshing ? "Refreshing" : "Refresh"}
            </button>
          </div>
        </div>

        {hasStaleData && (
          <p
            role="status"
            className="mb-6 rounded-xl border border-highlight/25 bg-highlight/10 px-4 py-3 text-sm text-muted-foreground"
          >
            Showing saved GitHub data because the latest refresh failed.
            {staleDataError ? ` ${staleDataError}` : ""}
          </p>
        )}

        <div className="space-y-6">
          <article className="glass github-panel flex flex-col gap-5 rounded-3xl border border-primary/15 p-5 sm:flex-row sm:items-center sm:p-7">
            <ResourceMessage
              resource={profile}
              loadingText="Loading GitHub profile…"
              errorText="Profile details couldn’t be loaded."
            />
            {profile.status === "success" && (
              <>
                <img
                  src={profile.data.avatar_url}
                  alt={`${profile.data.login} GitHub avatar`}
                  className="h-20 w-20 rounded-2xl border border-border object-cover"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-bold text-foreground">
                    {profile.data.name || profile.data.login}
                  </h3>
                  <a
                    href={profile.data.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    @{profile.data.login}
                  </a>
                  {profile.data.bio && (
                    <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                      {profile.data.bio}
                    </p>
                  )}
                </div>
              </>
            )}
          </article>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {stats.map((stat) => (
              <a
                key={stat.label}
                href={stat.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass github-panel interactive-card rounded-2xl border border-primary/15 p-4 sm:p-5 focus-visible:ring-2 focus-visible:ring-primary"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                    {stat.label}
                  </span>
                  <stat.icon className="h-4 w-4 shrink-0 text-primary" />
                </div>
                <p className="mt-3 text-2xl font-bold text-foreground">
                  {stat.value ?? "—"}
                </p>
              </a>
            ))}
          </div>

          <ContributionGraph resource={contributions} />

          <div>
            <div className="glass github-panel mb-6 rounded-3xl border border-primary/15 p-5 sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Code2 className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    Programming languages
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Primary languages across public repositories
                  </p>
                </div>
              </div>
              <ResourceMessage
                resource={repos}
                loadingText="Loading language data…"
                errorText="Language data couldn’t be loaded."
              />
              {repos.status === "success" && languages.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No language data available yet.
                </p>
              )}
              {repos.status === "success" && languages.length > 0 && (
                <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {languages.slice(0, 8).map(([language, count]) => (
                    <div key={language}>
                      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                        <span className="font-medium text-foreground">
                          {language}
                        </span>
                        <span className="text-muted-foreground">
                          {count} {count === 1 ? "repository" : "repositories"}
                        </span>
                      </div>
                      <div
                        className="h-1.5 overflow-hidden rounded-full bg-muted"
                        role="img"
                        aria-label={`${language}: ${count} of ${languageRepoCount} repositories`}
                      >
                        <div
                          className="h-full rounded-full bg-primary transition-[width] duration-700"
                          style={{
                            width: `${(count / languageRepoCount) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-foreground">
                  Latest repositories
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Recently updated public projects
                </p>
              </div>
              <a
                href={`${GITHUB_PROFILE_URL}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline sm:inline-flex"
              >
                All repositories
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <ResourceMessage
              resource={repos}
              loadingText="Loading repositories…"
              errorText="Repositories couldn’t be loaded."
            />
            {repos.status === "success" && latestRepos.length === 0 && (
              <p className="text-sm text-muted-foreground">
                No public repositories to display.
              </p>
            )}
            {repos.status === "success" && latestRepos.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {latestRepos.map((repo) => (
                  <article
                    key={repo.id}
                    className="glass interactive-card flex flex-col rounded-2xl border border-border p-5 hover:border-primary/35"
                  >
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start justify-between gap-3 font-semibold text-primary hover:underline"
                    >
                      <span className="break-all">{repo.name}</span>
                      <ExternalLink className="mt-0.5 h-4 w-4 shrink-0" />
                    </a>
                    <p className="mt-3 min-h-10 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {repo.description || "No description provided."}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                      {repo.language && <span>{repo.language}</span>}
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3.5 w-3.5" />
                        {repo.forks_count}
                      </span>
                      <span>
                        Updated {formatDate(repo.pushed_at || repo.updated_at)}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
            <a
              href={`${GITHUB_PROFILE_URL}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline sm:hidden"
            >
              All repositories
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="glass github-panel rounded-3xl border border-primary/15 p-5 sm:p-7 md:p-9">
            <div className="mb-2 flex items-center justify-between gap-4">
              <h3 className="text-lg md:text-xl font-bold text-foreground">
                Recent public activity
              </h3>
              {activity.status === "error" && (
                <button
                  type="button"
                  onClick={() => {
                    setIsRefreshing(true);
                    setRetryCount((count) => count + 1);
                  }}
                  className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:border-primary/40 hover:text-primary"
                >
                  Retry
                </button>
              )}
            </div>

            <ResourceMessage
              resource={activity}
              loadingText="Loading recent activity…"
              errorText="Recent activity couldn’t be loaded."
            />
            {activity.status === "success" && recentEvents.length === 0 && (
              <p className="py-6 text-sm text-muted-foreground">
                No recent public activity to show.
              </p>
            )}
            {activity.status === "success" && recentEvents.length > 0 && (
              <ul className="divide-y divide-border">
                {recentEvents.map((event) => {
                  const Icon = eventIcons[event.type] || Github;

                  return (
                    <li
                      key={event.id}
                      className="flex items-start gap-4 py-5 first:pt-3 last:pb-1"
                    >
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="break-words text-sm font-medium text-foreground md:text-base">
                          {describeEvent(event)}
                        </p>
                        <a
                          href={`${GITHUB_PROFILE_URL}/${event.repo.name}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex max-w-full items-center gap-1 truncate text-sm text-primary hover:underline"
                        >
                          <span className="truncate">{event.repo.name}</span>
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                        </a>
                      </div>
                      <time
                        dateTime={event.created_at}
                        className="shrink-0 pt-1 text-xs text-muted-foreground sm:text-sm"
                      >
                        {formatDate(event.created_at)}
                      </time>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
        <p className="mt-5 text-center text-xs text-muted-foreground">
          {lastUpdated
            ? `Updated ${lastUpdated.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })} · refreshes hourly`
            : "GitHub data refreshes automatically every hour"}
        </p>
      </div>
    </section>
  );
};
