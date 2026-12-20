export default {
  async fetch(request) {
    const headers = {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
    };

    // Answer the browser's CORS "preflight" check, if one is sent
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: { ...headers, "Access-Control-Allow-Methods": "GET, OPTIONS" },
      });
    }

    const url = new URL(request.url);
    const raw = url.searchParams.get("nums") || "";
    const nums = raw
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s !== "")
      .map(Number)
      .filter((n) => Number.isFinite(n));

    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = nums.length ? Math.floor(sum / nums.length) : 0;

    return new Response(JSON.stringify({ code: "TDS-C787C5", mean }), {
      status: 200,
      headers,
    });
  },
};
