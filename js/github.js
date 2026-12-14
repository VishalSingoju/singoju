/*
 * GitHub REST API client for enriching featured projects.
 * Gracefully degrades to verified local metadata on network or rate-limit errors.
 */
(function (global) {
  "use strict";

  var API_URL = "https://api.github.com/users/VishalSingoju/repos?per_page=100&sort=updated";
  var CACHE_KEY = "vs_github_repos_v1";
  var CACHE_TTL_MS = 15 * 60 * 1000;
  var REQUEST_TIMEOUT_MS = 5000;

  function readCache() {
    try {
      var raw = global.sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.data)) return null;
      if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
      return parsed.data;
    } catch (err) {
      return null;
    }
  }

  function writeCache(data) {
    try {
      global.sessionStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ timestamp: Date.now(), data: data })
      );
    } catch (err) {
      // Ignore storage errors (private mode or restricted file:// origins)
    }
  }

  function indexReposByName(repos) {
    var map = Object.create(null);
    repos.forEach(function (repo) {
      if (repo && typeof repo.name === "string") {
        map[repo.name.toLowerCase()] = repo;
      }
    });
    return map;
  }

  function matchProjectRepo(project, repoIndex) {
    var direct = repoIndex[project.repoName.toLowerCase()];
    if (direct) return direct;

    if (Array.isArray(project.aliases)) {
      for (var i = 0; i < project.aliases.length; i += 1) {
        var aliasMatch = repoIndex[project.aliases[i].toLowerCase()];
        if (aliasMatch) return aliasMatch;
      }
    }
    return null;
  }

  async function fetchPublicRepos() {
    var cached = readCache();
    if (cached) {
      return { repos: cached, source: "cache" };
    }

    var controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timeoutId = controller
      ? global.setTimeout(function () {
          controller.abort();
        }, REQUEST_TIMEOUT_MS)
      : null;

    try {
      var response = await global.fetch(API_URL, {
        method: "GET",
        headers: { Accept: "application/vnd.github+json" },
        signal: controller ? controller.signal : undefined
      });

      if (!response.ok) {
        throw new Error("GitHub API responded with status " + response.status);
      }

      var data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("Unexpected GitHub API payload");
      }

      writeCache(data);
      return { repos: data, source: "network" };
    } finally {
      if (timeoutId !== null) {
        global.clearTimeout(timeoutId);
      }
    }
  }

  function formatYear(isoString, fallbackYear) {
    if (!isoString) return fallbackYear;
    var parsed = new Date(isoString);
    if (Number.isNaN(parsed.getTime())) return fallbackYear;
    return String(parsed.getUTCFullYear());
  }

  async function loadEnrichedProjects(baseProjects) {
    try {
      var result = await fetchPublicRepos();
      var repoIndex = indexReposByName(result.repos);

      var enriched = baseProjects.map(function (project) {
        var remote = matchProjectRepo(project, repoIndex);
        if (!remote) return project;

        return Object.assign({}, project, {
          repoUrl: remote.html_url || project.repoUrl,
          liveUrl: remote.homepage || project.liveUrl,
          primaryLanguage: remote.language || project.fallbackLanguage,
          stars:
            typeof remote.stargazers_count === "number"
              ? remote.stargazers_count
              : project.fallbackStars,
          updatedYear: formatYear(remote.updated_at, project.fallbackUpdated),
          isLiveSynced: true
        });
      });

      return {
        projects: enriched,
        statusText:
          result.source === "cache"
            ? "Synced with GitHub API (cached)"
            : "Synced with live GitHub repository metadata"
      };
    } catch (err) {
      var fallback = baseProjects.map(function (project) {
        return Object.assign({}, project, {
          primaryLanguage: project.fallbackLanguage,
          stars: project.fallbackStars,
          updatedYear: project.fallbackUpdated,
          isLiveSynced: false
        });
      });

      return {
        projects: fallback,
        statusText: "Showing verified local repository archive"
      };
    }
  }

  global.PortfolioGitHub = {
    loadEnrichedProjects: loadEnrichedProjects
  };
})(window);
