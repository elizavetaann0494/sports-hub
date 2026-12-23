export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // API: Arsenal fixtures and results
    if (url.pathname === "/api/arsenal/matches") {
      if (!env.FOOTBALL_DATA_TOKEN) {
        return Response.json(
          { error: "Football API token is not configured" },
          { status: 500 }
        );
      }

      const season = url.searchParams.get("season") || "2026";

      const apiUrl = new URL(
        "https://api.football-data.org/v4/teams/57/matches"
      );

      apiUrl.searchParams.set("season", season);
      apiUrl.searchParams.set("limit", "100");

      const response = await fetch(apiUrl, {
        headers: {
          "X-Auth-Token": env.FOOTBALL_DATA_TOKEN
        }
      });

      const data = await response.json();

      return Response.json(data, {
        status: response.status
      });
    }

    // API: UEFA Champions League matches
    if (url.pathname === "/api/champions-league/matches") {
      if (!env.FOOTBALL_DATA_TOKEN) {
        return Response.json(
          { error: "Football API token is not configured" },
          { status: 500 }
        );
      }

      const season = url.searchParams.get("season") || "2026";

      const apiUrl = new URL(
        "https://api.football-data.org/v4/competitions/CL/matches"
      );

      apiUrl.searchParams.set("season", season);
      apiUrl.searchParams.set("limit", "100");

      const response = await fetch(apiUrl, {
        headers: {
          "X-Auth-Token": env.FOOTBALL_DATA_TOKEN
        }
      });

      const data = await response.json();

      return Response.json(data, {
        status: response.status
      });
    }

    // API: Premier League standings
    if (url.pathname === "/api/arsenal/standings") {
      if (!env.FOOTBALL_DATA_TOKEN) {
        return Response.json(
          { error: "Football API token is not configured" },
          { status: 500 }
        );
      }

      const season = url.searchParams.get("season") || "2026";

      const apiUrl = new URL(
        "https://api.football-data.org/v4/competitions/PL/standings"
      );

      apiUrl.searchParams.set("season", season);

      const response = await fetch(apiUrl, {
        headers: {
          "X-Auth-Token": env.FOOTBALL_DATA_TOKEN
        }
      });

      const data = await response.json();

      return Response.json(data, {
        status: response.status
      });
    }

    // API-Football connection test
    if (url.pathname === "/api/apifootball/status") {
      if (!env.API_FOOTBALL_KEY) {
        return Response.json(
          { error: "API_FOOTBALL_KEY is not configured" },
          { status: 500 }
        );
      }

      const response = await fetch(
        "https://v3.football.api-sports.io/status",
        {
          headers: {
            "x-apisports-key": env.API_FOOTBALL_KEY
          }
        }
      );

      const data = await response.json();

      return Response.json(data, {
        status: response.status
      });
    }

    // API-Football: English competitions
    if (url.pathname === "/api/apifootball/leagues") {
      if (!env.API_FOOTBALL_KEY) {
        return Response.json(
          { error: "API_FOOTBALL_KEY is not configured" },
          { status: 500 }
        );
      }

      const response = await fetch(
        "https://v3.football.api-sports.io/leagues?country=England&season=2024",
        {
          headers: {
            "x-apisports-key": env.API_FOOTBALL_KEY
          }
        }
      );

      const data = await response.json();

      return Response.json(data, {
        status: response.status
      });
    }

    // API: Arsenal player statistics
    if (url.pathname === "/api/arsenal/scorers") {
      if (!env.FOOTBALL_DATA_TOKEN) {
        return Response.json(
          { error: "Football API token is not configured" },
          { status: 500 }
        );
      }

      const competition = url.searchParams.get("competition") || "PL";

      if (!["PL", "CL"].includes(competition)) {
        return Response.json(
          { error: "Unsupported competition" },
          { status: 400 }
        );
      }

      const apiUrl = new URL(
        `https://api.football-data.org/v4/competitions/${competition}/scorers`
      );

      apiUrl.searchParams.set("season", "2026");
      apiUrl.searchParams.set("limit", "100");

      const response = await fetch(apiUrl, {
        headers: {
          "X-Auth-Token": env.FOOTBALL_DATA_TOKEN
        }
      });

      const data = await response.json();

      return Response.json(data, {
        status: response.status
      });
    }

    // TEST: Inspect Arsenal news page structure
    if (url.pathname === "/api/arsenal/news-test") {
      const response = await fetch(
        "https://www.arsenal.com/news/men/1",
        {
          headers: {
            "User-Agent": "Mozilla/5.0"
          }
        }
      );

      const html = await response.text();

      const terms = [
        "application/ld+json",
        "application/json",
        "__NEXT_DATA__",
        "article",
        "news-card",
        "news-item",
        "data-title"
      ];

      const results = {};

      for (const term of terms) {
        const index = html.toLowerCase().indexOf(term.toLowerCase());

        results[term] = index >= 0
          ? html.slice(Math.max(0, index - 150), index + 500)
          : "Not found";
      }

      return Response.json({
        status: response.status,
        htmlLength: html.length,
        structure: results
      });
    }
    // Serve the website
    return env.ASSETS.fetch(request);
  }
};
