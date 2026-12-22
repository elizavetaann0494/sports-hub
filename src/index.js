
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

    // Serve the website
    return env.ASSETS.fetch(request);
  }
};
