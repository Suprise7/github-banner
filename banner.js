// api/banner.js
// Vercel Serverless Function: holt GitHub-Stats und rendert das animierte Mahoraga-Banner als SVG.

const GITHUB_GRAPHQL = "https://api.github.com/graphql";

// ---- GitHub-Daten holen ----
async function fetchStats(username, token) {
  const query = `
    query ($login: String!) {
      user(login: $login) {
        contributionsCollection {
          totalCommitContributions
          totalPullRequestContributions
          totalIssueContributions
          totalRepositoriesWithContributedCommits
        }
        pullRequests(states: MERGED) {
          totalCount
        }
        repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
          nodes { stargazerCount }
        }
      }
    }
  `;

  const res = await fetch(GITHUB_GRAPHQL, {
    method: "POST",
    headers: {
      "Authorization": `bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables: { login: username } }),
  });

  const json = await res.json();
  if (json.errors) {
    throw new Error(JSON.stringify(json.errors));
  }

  const u = json.data.user;
  const c = u.contributionsCollection;
  const stars = u.repositories.nodes.reduce((sum, r) => sum + r.stargazerCount, 0);

  return {
    stars,
    commits: c.totalCommitContributions,
    prs: c.totalPullRequestContributions,
    issues: c.totalIssueContributions,
    contributedTo: c.totalRepositoriesWithContributedCommits,
    mergedPRs: u.pullRequests.totalCount,
  };
}

// ---- SVG bauen (SMIL-Animation, damit es auf GitHub läuft) ----
function buildSVG(name, s) {
  const year = new Date().getFullYear();
  return `<svg viewBox="0 0 860 170" xmlns="http://www.w3.org/2000/svg" width="860" height="170">
  <rect width="860" height="170" fill="#080808" rx="10"/>
  <line x1="0" y1="30" x2="860" y2="30" stroke="#151515" stroke-width="0.5"/>
  <line x1="0" y1="60" x2="860" y2="60" stroke="#151515" stroke-width="0.5"/>
  <line x1="0" y1="90" x2="860" y2="90" stroke="#151515" stroke-width="0.5"/>
  <line x1="0" y1="120" x2="860" y2="120" stroke="#151515" stroke-width="0.5"/>

  <rect x="0" y="132" width="32" height="38" fill="#111" rx="1"/>
  <rect x="30" y="120" width="22" height="50" fill="#111" rx="1"/>
  <rect x="50" y="128" width="26" height="42" fill="#0e0e0e" rx="1"/>
  <rect x="74" y="112" width="20" height="58" fill="#141414" rx="1"/>
  <rect x="92" y="124" width="24" height="46" fill="#111" rx="1"/>
  <rect x="114" y="116" width="30" height="54" fill="#141414" rx="1"/>
  <rect x="142" y="130" width="18" height="40" fill="#0e0e0e" rx="1"/>
  <rect x="158" y="118" width="22" height="52" fill="#111" rx="1"/>
  <rect x="680" y="122" width="30" height="48" fill="#111" rx="1"/>
  <rect x="708" y="114" width="22" height="56" fill="#141414" rx="1"/>
  <rect x="728" y="126" width="26" height="44" fill="#0e0e0e" rx="1"/>
  <rect x="752" y="110" width="20" height="60" fill="#111" rx="1"/>
  <rect x="770" y="120" width="24" height="50" fill="#141414" rx="1"/>
  <rect x="792" y="115" width="30" height="55" fill="#111" rx="1"/>
  <rect x="820" y="128" width="20" height="42" fill="#0e0e0e" rx="1"/>
  <rect x="838" y="118" width="22" height="52" fill="#111" rx="1"/>

  ${stars(14)}

  <g>
    <animateTransform attributeName="transform" type="rotate" from="0 430 133" to="360 430 133" dur="10s" repeatCount="indefinite"/>
    <circle cx="430" cy="133" r="9" fill="none" stroke="#bbb" stroke-width="1.1"/>
    <circle cx="430" cy="133" r="2.8" fill="white"/>
    <line x1="430" y1="133" x2="430" y2="109" stroke="#aaa" stroke-width="1.1"/>
    <line x1="430" y1="133" x2="446.97" y2="116.03" stroke="#aaa" stroke-width="1.1"/>
    <line x1="430" y1="133" x2="454" y2="133" stroke="#aaa" stroke-width="1.1"/>
    <line x1="430" y1="133" x2="446.97" y2="149.97" stroke="#aaa" stroke-width="1.1"/>
    <line x1="430" y1="133" x2="430" y2="157" stroke="#aaa" stroke-width="1.1"/>
    <line x1="430" y1="133" x2="413.03" y2="149.97" stroke="#aaa" stroke-width="1.1"/>
    <line x1="430" y1="133" x2="406" y2="133" stroke="#aaa" stroke-width="1.1"/>
    <line x1="430" y1="133" x2="413.03" y2="116.03" stroke="#aaa" stroke-width="1.1"/>
    <circle cx="430" cy="109" r="4.5" fill="white" stroke="#ccc" stroke-width="0.8"/>
    <circle cx="446.97" cy="116.03" r="4.5" fill="white" stroke="#ccc" stroke-width="0.8"/>
    <circle cx="454" cy="133" r="4.5" fill="white" stroke="#ccc" stroke-width="0.8"/>
    <circle cx="446.97" cy="149.97" r="4.5" fill="white" stroke="#ccc" stroke-width="0.8"/>
    <circle cx="430" cy="157" r="4.5" fill="white" stroke="#ccc" stroke-width="0.8"/>
    <circle cx="413.03" cy="149.97" r="4.5" fill="white" stroke="#ccc" stroke-width="0.8"/>
    <circle cx="406" cy="133" r="4.5" fill="white" stroke="#ccc" stroke-width="0.8"/>
    <circle cx="413.03" cy="116.03" r="4.5" fill="white" stroke="#ccc" stroke-width="0.8"/>
  </g>

  <line x1="200" y1="25" x2="200" y2="100" stroke="#222" stroke-width="0.8"/>
  <line x1="660" y1="25" x2="660" y2="100" stroke="#222" stroke-width="0.8"/>

  <g opacity="0">
    <animate attributeName="opacity" from="0" to="1" dur="0.8s" begin="0.2s" fill="freeze"/>
    <text x="22" y="44" font-family="monospace" font-size="11.5" fill="#555">&#9734;  Total Stars Earned:</text>
    <text x="178" y="44" font-family="monospace" font-size="11.5" font-weight="bold" fill="white">${s.stars}</text>
  </g>
  <g opacity="0">
    <animate attributeName="opacity" from="0" to="1" dur="0.8s" begin="0.4s" fill="freeze"/>
    <text x="22" y="64" font-family="monospace" font-size="11.5" fill="#555">&#9201;  Total Commits (${year}):</text>
    <text x="200" y="64" font-family="monospace" font-size="11.5" font-weight="bold" fill="white">${s.commits}</text>
  </g>
  <g opacity="0">
    <animate attributeName="opacity" from="0" to="1" dur="0.8s" begin="0.6s" fill="freeze"/>
    <text x="22" y="84" font-family="monospace" font-size="11.5" fill="#555">&#9095;  Total PRs:</text>
    <text x="178" y="84" font-family="monospace" font-size="11.5" font-weight="bold" fill="white">${s.prs}</text>
  </g>

  <g opacity="0">
    <animate attributeName="opacity" from="0" to="1" dur="1.4s" fill="freeze"/>
    <text x="350" y="46" font-family="sans-serif" font-size="22" font-weight="bold" fill="white">Hi, I'm ${name}</text>
    <g transform="translate(518, 28)">
      <line x1="0" y1="16" x2="14" y2="2" stroke="white" stroke-width="2" stroke-linecap="round"/>
      <line x1="11" y1="5" x2="15" y2="1" stroke="#ccc" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="-2" y1="12" x2="4" y2="18" stroke="white" stroke-width="2" stroke-linecap="round"/>
      <line x1="0" y1="16" x2="-4" y2="20" stroke="#999" stroke-width="2" stroke-linecap="round"/>
      <circle cx="-5" cy="21" r="1.6" fill="white"/>
    </g>
    <text x="350" y="64" font-family="monospace" font-size="11" fill="#444">Developer from Switzerland</text>
  </g>

  <g opacity="0">
    <animate attributeName="opacity" from="0" to="1" dur="0.8s" begin="0.3s" fill="freeze"/>
    <text x="672" y="44" font-family="monospace" font-size="11.5" fill="#555">&#9888;  Total Issues:</text>
    <text x="810" y="44" font-family="monospace" font-size="11.5" font-weight="bold" fill="white">${s.issues}</text>
  </g>
  <g opacity="0">
    <animate attributeName="opacity" from="0" to="1" dur="0.8s" begin="0.5s" fill="freeze"/>
    <text x="672" y="64" font-family="monospace" font-size="11.5" fill="#555">&#8863;  Contributed to (${year}):</text>
    <text x="830" y="64" font-family="monospace" font-size="11.5" font-weight="bold" fill="white">${s.contributedTo}</text>
  </g>
  <g opacity="0">
    <animate attributeName="opacity" from="0" to="1" dur="0.8s" begin="0.7s" fill="freeze"/>
    <text x="672" y="84" font-family="monospace" font-size="11.5" fill="#555">&#9095;  Total Merged PRs:</text>
    <text x="810" y="84" font-family="monospace" font-size="11.5" font-weight="bold" fill="white">${s.mergedPRs}</text>
  </g>

  <line x1="0" y1="1" x2="860" y2="1" stroke="#222" stroke-width="1"/>
  <line x1="0" y1="169" x2="860" y2="169" stroke="#222" stroke-width="1"/>
</svg>`;
}

// Sterne mit SMIL-Twinkle
function stars(n) {
  const positions = [
    [170,18,1.0],[210,42,0.8],[250,12,1.2],[290,55,0.7],[330,28,1.0],
    [370,48,0.8],[490,22,0.9],[530,50,1.1],[570,14,0.8],[610,38,1.0],
    [650,55,0.7],[430,10,0.9],[190,75,0.6],[670,20,0.8],
  ];
  return positions.map(([cx, cy, r], i) => {
    const delay = (i % 4) * 0.7;
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="white">
      <animate attributeName="opacity" values="0.1;0.7;0.1" dur="3s" begin="${delay}s" repeatCount="indefinite"/>
    </circle>`;
  }).join("\n  ");
}

// ---- Vercel Handler ----
export default async function handler(req, res) {
  const username = (req.query.user || "Suprise7").replace(/[^a-zA-Z0-9-]/g, "");
  const name = (req.query.name || username).replace(/[<>&"]/g, "");
  const token = process.env.GITHUB_TOKEN;

  res.setHeader("Content-Type", "image/svg+xml");
  res.setHeader("Cache-Control", "public, max-age=1800, s-maxage=1800");

  try {
    if (!token) throw new Error("GITHUB_TOKEN fehlt");
    const stats = await fetchStats(username, token);
    res.status(200).send(buildSVG(name, stats));
  } catch (err) {
    // Fallback: Banner mit Nullen + Fehlerhinweis im Server-Log
    console.error(err);
    const fallback = buildSVG(name, { stars: 0, commits: 0, prs: 0, issues: 0, contributedTo: 0, mergedPRs: 0 });
    res.status(200).send(fallback);
  }
}
