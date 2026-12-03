import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * Carte interactive des projets : thèmes = régions, projets = villes,
 * outils = villages, routes = « outil utilisé dans le projet ».
 *
 * Principe de construction (régions = cellules de Voronoï découpées dans un
 * continent bruité, villes/villages posés à la main) inspiré de la figure du
 * portfolio de Sathya Gnanou (github.com/sathyagnanou/portfolio).
 * Composant réécrit pour React / TypeScript, avec les données de Djaga.
 */

type Lang = "fr" | "en";
type L10n = { fr: string; en: string };
type Side = "l" | "r";

const THEMES: Record<string, L10n> = {
  grc: { fr: "Sécurité et normes", en: "Security and standards" },
  dev: { fr: "DevSecOps et CI/CD", en: "DevSecOps and CI/CD" },
  cloud: { fr: "Cloud et automatisation", en: "Cloud and automation" },
  mgmt: { fr: "Pilotage et Agile", en: "Leadership and Agile" },
  ia: { fr: "IA et recherche", en: "AI and research" },
  biz: { fr: "Stratégie et business", en: "Strategy and business" },
};

const PROJECTS: Record<string, { name: L10n; themes: string[]; match?: RegExp }> = {
  tok: { name: { fr: "Tokens GitLab", en: "GitLab tokens" }, themes: ["dev", "grc"] },
  gap: { name: { fr: "Gap analysis ISO 27001", en: "ISO 27001 gap analysis" }, themes: ["grc"] },
  audit: { name: { fr: "Audit Portfolia.fr", en: "Portfolia.fr audit" }, themes: ["grc", "mgmt"], match: /portfolia/i },
  faulty: { name: { fr: "Faulty Projects", en: "Faulty Projects" }, themes: ["dev", "cloud"], match: /faulty/i },
  dojo: { name: { fr: "Déploiement DefectDojo", en: "DefectDojo rollout" }, themes: ["dev"] },
  azure: { name: { fr: "Inventaire Azure", en: "Azure inventory" }, themes: ["cloud", "grc"] },
  warisan: { name: { fr: "IA « Al Warisan »", en: "AI “Al Warisan”" }, themes: ["ia", "grc"], match: /warisan/i },
  mimirian: { name: { fr: "Plateforme Mimirian", en: "Mimirian platform" }, themes: ["biz", "mgmt"], match: /mimirian/i },
  vel: { name: { fr: "Vel Express", en: "Vel Express" }, themes: ["biz"], match: /entrepreneur/i },
};

type Tool = { id: string; n: string | L10n; p: string[] };
const TOOLS: Tool[] = [
  { id: "gitlab", n: "GitLab CI/CD", p: ["faulty", "dojo", "azure", "tok"] },
  { id: "k8s", n: "Kubernetes", p: ["faulty"] },
  { id: "semgrep", n: "Semgrep", p: ["faulty"] },
  { id: "sonar", n: "SonarQube", p: ["faulty"] },
  { id: "grype", n: "Grype", p: ["faulty"] },
  { id: "clam", n: "ClamAV", p: ["faulty"] },
  { id: "dd", n: "DefectDojo", p: ["faulty", "dojo"] },
  { id: "arm", n: "Azure ARM", p: ["azure"] },
  { id: "graph", n: "MS Graph", p: ["azure"] },
  { id: "py", n: "Python", p: ["azure", "tok"] },
  { id: "finops", n: "FinOps", p: ["azure"] },
  { id: "iso", n: "ISO 27001", p: ["gap", "audit"] },
  { id: "ebios", n: "EBIOS RM", p: ["gap"] },
  { id: "mitre", n: "MITRE ATT&CK", p: ["gap"] },
  { id: "oscap", n: "OpenSCAP", p: ["gap"] },
  { id: "ansible", n: "Ansible", p: ["gap"] },
  { id: "asvs", n: "OWASP ASVS", p: ["audit"] },
  { id: "terraform", n: "Terraform", p: ["faulty", "azure"] },
  { id: "jfrog", n: "Artifactory", p: ["faulty", "azure"] },
  { id: "jira", n: "Jira", p: ["faulty", "azure"] },
  { id: "scrum", n: "Scrum", p: ["faulty", "azure"] },
  { id: "confluence", n: "Confluence", p: ["faulty", "azure"] },
  { id: "iso42", n: "ISO 42001", p: ["warisan"] },
  { id: "nist", n: "NIST AI RMF", p: ["warisan"] },
  { id: "red", n: "Red Teaming LLM", p: ["warisan"] },
  { id: "sov", n: { fr: "Souveraineté numérique", en: "Digital sovereignty" }, p: ["mimirian"] },
  { id: "mkt", n: "Marketing", p: ["vel"] },
  { id: "log", n: { fr: "Logistique", en: "Logistics" }, p: ["vel"] },
];

const tname = (t: Tool, lang: Lang) => (typeof t.n === "string" ? t.n : t.n[lang]);

const GEO = {
  // Une graine par thème : chaque région est la zone la plus proche de sa graine.
  site: {
    grc: [190, 235], dev: [470, 160], cloud: [750, 200],
    mgmt: [215, 440], ia: [490, 410], biz: [760, 440],
  } as Record<string, number[]>,
  lab: {
    grc: [195, 118], dev: [470, 96], cloud: [765, 125],
    mgmt: [215, 500], ia: [490, 555], biz: [790, 548],
  } as Record<string, number[]>,
  tint: { grc: 0, dev: 1, cloud: 2, mgmt: 2, ia: 3, biz: 0 } as Record<string, number>,
  city: {
    gap: [195, 205, "r"], tok: [350, 160, "r"], audit: [225, 322, "r"], faulty: [560, 262, "r"],
    dojo: [290, 238, "r"], azure: [690, 312, "r"], warisan: [480, 400, "r"],
    mimirian: [600, 470, "l"], vel: [790, 455, "l"],
  } as Record<string, [number, number, Side]>,
  vil: {
    gitlab: [470, 195, "r"], k8s: [655, 190, "r"], semgrep: [585, 222, "l"],
    sonar: [585, 243, "l"], grype: [590, 172, "l"], clam: [590, 148, "l"],
    dd: [440, 262, "l"], arm: [850, 232, "l"], graph: [850, 256, "l"],
    py: [740, 290, "r"], finops: [770, 350, "r"], iso: [300, 285, "l"],
    ebios: [130, 262, "r"], mitre: [130, 236, "r"],
    oscap: [140, 152, "r"], ansible: [230, 140, "r"], asvs: [120, 305, "r"],
    jira: [150, 440, "r"], scrum: [150, 465, "r"], confluence: [150, 415, "r"],
    iso42: [420, 448, "l"], nist: [445, 448, "r"], red: [540, 352, "l"],
    terraform: [815, 215, "l"], jfrog: [480, 128, "r"],
    sov: [700, 505, "l"],
    mkt: [800, 410, "l"], log: [800, 386, "l"],
  } as Record<string, [number, number, Side]>,
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const r1 = (v: number) => Math.round(v * 10) / 10;
const pathOf = (pts: number[][]) =>
  "M" + pts.map((p) => `${r1(p[0])} ${r1(p[1])}`).join("L") + "Z";

function buildSvg(lang: Lang): string {
  const fr = lang === "fr";
  const W = 960, H = 700;
  const themes = Object.keys(THEMES);
  const projs = Object.keys(PROJECTS);

  // Continent : ellipse bruitée, déterministe.
  const land: number[][] = [];
  const N = 200, cx = 480, cy = 318, rx = 400, ry = 262;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const r = 1 + 0.055 * Math.sin(3 * a + 1) + 0.04 * Math.sin(5 * a + 2) + 0.022 * Math.sin(9 * a + 0.5) + 0.01 * Math.sin(17 * a + 3);
    land.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]);
  }
  const landD = pathOf(land);
  const islet = (x: number, y: number, s: number, seed: number) => {
    const pts: number[][] = [];
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      const r = 1 + 0.18 * Math.sin(3 * a + seed) + 0.08 * Math.sin(7 * a + seed * 2);
      pts.push([x + Math.cos(a) * s * r * 1.4, y + Math.sin(a) * s * r]);
    }
    return pathOf(pts);
  };
  const isles = [islet(908, 190, 15, 1), islet(70, 120, 11, 2.5)];

  // Cellules : le continent est découpé par la médiatrice de chaque paire de graines.
  const clip = (poly: number[][], a: number[], b: number[]) => {
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1];
    const f = (p: number[]) => (p[0] - mx) * dx + (p[1] - my) * dy;
    const out: number[][] = [];
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length], fp = f(p), fq = f(q);
      if (fp <= 0) out.push(p);
      if ((fp < 0 && fq > 0) || (fp > 0 && fq < 0)) {
        const t = fp / (fp - fq);
        out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
      }
    }
    return out;
  };
  const cells: Record<string, string> = {};
  themes.forEach((hk) => {
    let poly = land;
    themes.forEach((ok) => { if (ok !== hk) poly = clip(poly, GEO.site[hk], GEO.site[ok]); });
    cells[hk] = pathOf(poly);
  });

  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${fr ? "Carte des projets, outils et thèmes" : "Map of projects, tools and themes"}"><defs>`;
  themes.forEach((hk, k) => { s += `<clipPath id="pmc${k}"><path d="${cells[hk]}"/></clipPath>`; });
  s += "</defs>";

  // Mer, graticule, vagues.
  s += `<rect class="sea" x="0" y="0" width="${W}" height="${H}"/>`;
  for (let gx = 80; gx < W; gx += 80) s += `<line class="grat" x1="${gx}" x2="${gx}" y1="0" y2="${H}"/>`;
  for (let gy = 80; gy < H; gy += 80) s += `<line class="grat" x1="0" x2="${W}" y1="${gy}" y2="${gy}"/>`;
  [46, 32, 18].forEach((w) => {
    [landD, ...isles].forEach((d) => {
      const k = d === landD ? 1 : 0.45;
      s += `<path class="ripple" d="${d}" stroke-width="${w * k}"/>`;
      s += `<path class="ripple-gap" d="${d}" stroke-width="${w * k - 2.2}"/>`;
    });
  });
  isles.forEach((d) => { s += `<path class="isle" d="${d}"/>`; });

  // Régions.
  themes.forEach((hk, k) => {
    s += `<g class="region" data-h="${hk}"><path class="cell rg${GEO.tint[hk]}" d="${cells[hk]}"/>`;
    s += `<path class="band" d="${cells[hk]}" clip-path="url(#pmc${k})"/></g>`;
  });
  themes.forEach((hk) => { s += `<path class="border" d="${cells[hk]}"/>`; });
  s += `<path class="coast" d="${landD}"/>`;
  for (let gx = 80; gx < W; gx += 80) s += `<line class="grat on-land" x1="${gx}" x2="${gx}" y1="0" y2="${H}"/>`;
  for (let gy = 80; gy < H; gy += 80) s += `<line class="grat on-land" x1="0" x2="${W}" y1="${gy}" y2="${gy}"/>`;

  // Noms de régions (coupés en deux lignes si longs).
  themes.forEach((hk) => {
    const name = THEMES[hk][lang].toUpperCase();
    const p = GEO.lab[hk];
    const words = name.split(" ");
    let lines = [name];
    if (name.length > 13 && words.length > 1) {
      let best = 1, bestLen = 1e9;
      for (let m = 1; m < words.length; m++) {
        const len = Math.max(words.slice(0, m).join(" ").length, words.slice(m).join(" ").length);
        if (len < bestLen) { bestLen = len; best = m; }
      }
      lines = [words.slice(0, best).join(" "), words.slice(best).join(" ")];
    }
    s += `<g class="node theme" tabindex="0" data-id="h-${hk}"><text class="rname halo" x="${p[0]}" y="${p[1] - (lines.length - 1) * 7}" text-anchor="middle">`;
    lines.forEach((ln, i) => { s += `<tspan x="${p[0]}" dy="${i ? 15 : 0}">${esc(ln)}</tspan>`; });
    s += "</text></g>";
  });

  // Routes villages → villes.
  TOOLS.forEach((t) => {
    const v = GEO.vil[t.id];
    t.p.forEach((pk) => {
      const c = GEO.city[pk];
      const mx = (v[0] + c[0]) / 2, my = (v[1] + c[1]) / 2, dx = c[0] - v[0], dy = c[1] - v[1];
      s += `<path class="road" data-t="${t.id}" data-p="${pk}" d="M${v[0]} ${v[1]} Q${r1(mx - dy * 0.18)} ${r1(my + dx * 0.18)} ${c[0]} ${c[1]}"/>`;
    });
  });

  // Villages (outils).
  TOOLS.forEach((t) => {
    const v = GEO.vil[t.id];
    const left = v[2] === "l";
    const name = tname(t, lang);
    const w = name.length * 7.3 + 14;
    s += `<g class="node tool" tabindex="0" data-id="t-${t.id}"><rect class="hit" x="${left ? (v[0] as number) - w + 4 : (v[0] as number) - 6}" y="${(v[1] as number) - 9}" width="${w + 2}" height="18"/>`;
    s += `<rect class="vil" x="${(v[0] as number) - 3.5}" y="${(v[1] as number) - 3.5}" width="7" height="7"/>`;
    s += `<text class="vname halo" x="${(v[0] as number) + (left ? -8 : 8)}" y="${(v[1] as number) + 4}" text-anchor="${left ? "end" : "start"}">${esc(name)}</text></g>`;
  });

  // Villes (projets).
  projs.forEach((pk) => {
    const c = GEO.city[pk];
    const left = c[2] === "l";
    const name = PROJECTS[pk].name[lang];
    const w = name.length * 8.4 + 20;
    s += `<g class="node proj" tabindex="0" data-id="p-${pk}"><rect class="hit" x="${left ? c[0] - w + 8 : c[0] - 9}" y="${c[1] - 11}" width="${w}" height="22"/>`;
    s += `<circle class="city" cx="${c[0]}" cy="${c[1]}" r="6.5"/><circle class="city-dot" cx="${c[0]}" cy="${c[1]}" r="2.6"/>`;
    s += `<text class="cname halo" x="${c[0] + (left ? -11 : 11)}" y="${c[1] + 5}" text-anchor="${left ? "end" : "start"}">${esc(name)}</text></g>`;
  });

  // Cartouche.
  s += `<g class="deco"><rect class="cart" x="22" y="22" width="262" height="62"/><rect class="cart-in" x="26" y="26" width="254" height="54"/>`;
  s += `<text class="cart-t" x="153" y="52" text-anchor="middle">${fr ? "Carte des projets" : "Map of my projects"}</text>`;
  s += `<text class="cart-s" x="153" y="70" text-anchor="middle">DJAGANADANE MOUROUGAYANE · MMXXVI</text></g>`;

  // Rose des vents.
  const ccx = 892, ccy = 92, star: number[][] = [];
  for (let k = 0; k < 16; k++) {
    const ang = (k / 16) * Math.PI * 2 - Math.PI / 2;
    const rr = k % 4 === 0 ? 36 : k % 2 === 0 ? 18 : 6;
    star.push([ccx + Math.cos(ang) * rr, ccy + Math.sin(ang) * rr]);
  }
  s += `<g class="deco"><circle class="rose-ring" cx="${ccx}" cy="${ccy}" r="26"/><circle class="rose-ring" cx="${ccx}" cy="${ccy}" r="22"/>`;
  s += `<path class="rose" d="${pathOf(star)}"/>`;
  s += `<path class="rose-n" d="M${ccx} ${ccy - 36}L${ccx + 6 * Math.cos(-Math.PI / 2 + Math.PI / 8)} ${ccy + 6 * Math.sin(-Math.PI / 2 + Math.PI / 8)}L${ccx} ${ccy}Z"/>`;
  s += `<text class="rose-l" x="${ccx}" y="${ccy - 42}" text-anchor="middle">N</text></g>`;

  // Nom de la mer et échelle.
  s += `<text class="sea-name" x="125" y="585" text-anchor="middle">${fr ? "Mer Cyber et Cloud" : "Cyber and Cloud Sea"}</text>`;
  s += `<g class="deco">`;
  for (let k = 0; k < 4; k++) s += `<rect class="${k % 2 ? "sb-b" : "sb-a"}" x="${40 + k * 30}" y="650" width="30" height="5"/>`;
  s += `<text class="scale-l" x="40" y="644">${fr ? "ÉCHELLE LIBRE" : "NOT TO SCALE"}</text></g>`;

  // Légende.
  const lx = 776, ly = 604;
  s += `<g class="deco"><rect class="cart" x="${lx}" y="${ly}" width="166" height="84"/>`;
  s += `<circle class="city" cx="${lx + 16}" cy="${ly + 16}" r="5"/><circle class="city-dot" cx="${lx + 16}" cy="${ly + 16}" r="2"/><text class="leg" x="${lx + 32}" y="${ly + 20}">${fr ? "Projet" : "Project"}</text>`;
  s += `<rect class="vil" x="${lx + 13}" y="${ly + 31}" width="6" height="6"/><text class="leg" x="${lx + 32}" y="${ly + 38}">${fr ? "Outil" : "Tool"}</text>`;
  s += `<line class="road" x1="${lx + 6}" x2="${lx + 26}" y1="${ly + 52}" y2="${ly + 52}"/><text class="leg" x="${lx + 32}" y="${ly + 56}">${fr ? "Utilisé dans" : "Used in"}</text>`;
  s += `<rect class="cell rg1" x="${lx + 8}" y="${ly + 64}" width="16" height="10"/><text class="leg" x="${lx + 32}" y="${ly + 74}">${fr ? "Thème" : "Theme"}</text></g>`;
  s += "</svg>";
  return s;
}

const CSS = `
.pmap{background:var(--pm-paper);border:1px solid var(--pm-line);border-radius:14px;padding:16px;overflow-x:auto}
.pmap-inner{min-width:760px}
.pmap svg{display:block;width:100%;height:auto}
.pmap .sea{fill:var(--pm-sea)}
.pmap .grat{stroke:var(--pm-soft);stroke-width:.7;stroke-dasharray:1 5;opacity:.9}
.pmap .grat.on-land{stroke:var(--pm-muted);opacity:.2;pointer-events:none}
.pmap .ripple{fill:none;stroke:var(--pm-soft);stroke-linejoin:round;opacity:.9}
.pmap .ripple-gap{fill:none;stroke:var(--pm-sea);stroke-linejoin:round}
.pmap .isle{fill:var(--pm-paper);stroke:var(--pm-ink);stroke-width:1}
.pmap .cell{stroke:none;transition:fill .25s}
.pmap .rg0{fill:color-mix(in srgb,var(--pm-soft) 18%,var(--pm-paper))}
.pmap .rg1{fill:color-mix(in srgb,var(--pm-soft) 36%,var(--pm-paper))}
.pmap .rg2{fill:color-mix(in srgb,#d9b45a 16%,var(--pm-paper))}
.pmap .rg3{fill:color-mix(in srgb,var(--pm-accent) 9%,var(--pm-paper))}
.pmap .band{fill:none;stroke:var(--pm-data);stroke-width:9;opacity:.16;transition:stroke .25s,opacity .25s}
.pmap .region.hot .cell{fill:color-mix(in srgb,var(--pm-accent) 22%,var(--pm-paper))}
.pmap .region.hot .band{stroke:var(--pm-accent);opacity:.45}
.pmap .border{fill:none;stroke:var(--pm-muted);stroke-width:.8;stroke-dasharray:6 3 1.5 3;opacity:.7;pointer-events:none}
.pmap .coast{fill:none;stroke:var(--pm-ink);stroke-width:1.4;stroke-linejoin:round;pointer-events:none}
.pmap .halo{paint-order:stroke;stroke:var(--pm-paper);stroke-width:3.5px;stroke-linejoin:round}
.pmap .rname{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:14.5px;letter-spacing:.14em;fill:var(--pm-muted);stroke-opacity:.7}
.pmap .road{fill:none;stroke:var(--pm-muted);stroke-width:1.1;stroke-dasharray:2 3;stroke-linecap:round;transition:stroke .2s,stroke-width .2s,opacity .2s}
.pmap .road.hot{stroke:var(--pm-accent);stroke-width:2.2;stroke-dasharray:none}
.pmap .hit{fill:transparent}
.pmap .vil{fill:var(--pm-data);stroke:var(--pm-paper);stroke-width:1}
.pmap .vname{font-family:'Space Mono',ui-monospace,monospace;font-size:12px;fill:var(--pm-ink)}
.pmap .city{fill:var(--pm-paper);stroke:var(--pm-ink);stroke-width:1.6}
.pmap .city-dot{fill:var(--pm-ink)}
.pmap .cname{font-family:'Playfair Display',Georgia,serif;font-weight:600;font-size:16.5px;fill:var(--pm-ink)}
.pmap .node{cursor:pointer;transition:opacity .2s}
.pmap .node:focus{outline:none}
.pmap .node:focus-visible .vil,.pmap .node:focus-visible .city{stroke:var(--pm-accent);stroke-width:2.4}
.pmap .node.hot .vname,.pmap .node.hot .cname,.pmap .node.hot .rname{fill:var(--pm-accent)}
.pmap .node.hot .vil{fill:var(--pm-accent)}
.pmap .node.hot .city{stroke:var(--pm-accent)}
.pmap .node.hot .city-dot{fill:var(--pm-accent)}
.pmap.focus .node:not(.hot){opacity:.3}
.pmap.focus .road:not(.hot){opacity:.15}
.pmap .cart{fill:var(--pm-paper);stroke:var(--pm-ink);stroke-width:.9}
.pmap .cart-in{fill:none;stroke:var(--pm-line);stroke-width:.8}
.pmap .cart-t{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:21px;fill:var(--pm-ink)}
.pmap .cart-s,.pmap .scale-l{font-family:'Space Mono',monospace;font-size:8.6px;letter-spacing:.12em;fill:var(--pm-muted)}
.pmap .leg{font-family:'Space Mono',monospace;font-size:10.5px;fill:var(--pm-ink)}
.pmap .rose{fill:var(--pm-paper);stroke:var(--pm-ink);stroke-width:.9;stroke-linejoin:round}
.pmap .rose-n{fill:var(--pm-accent)}
.pmap .rose-ring{fill:none;stroke:var(--pm-ink);stroke-width:.7;opacity:.6}
.pmap .rose-l{font-family:'Playfair Display',Georgia,serif;font-size:15px;font-weight:600;fill:var(--pm-ink)}
.pmap .sea-name{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-size:17px;letter-spacing:.12em;fill:var(--pm-data);opacity:.85}
.pmap .sb-a{fill:var(--pm-ink)}.pmap .sb-b{fill:var(--pm-paper);stroke:var(--pm-ink);stroke-width:.8}
.pmap .deco,.pmap .sea-name{pointer-events:none}
`;

export interface ProjectsMapProps {
  isDark: boolean;
  lang?: Lang;
  /** Appelé au clic sur un projet qui a une fiche : reçoit un motif à retrouver dans le titre. */
  onOpenProject?: (match: RegExp) => void;
}

export const ProjectsMap: React.FC<ProjectsMapProps> = ({ isDark, lang = "fr", onOpenProject }) => {
  const fr = lang === "fr";
  const boxRef = useRef<HTMLDivElement>(null);
  const svg = useMemo(() => buildSvg(lang), [lang]);
  const openRef = useRef(onOpenProject);
  openRef.current = onOpenProject;
  const [info, setInfo] = useState<{ name: string; parts: [string, string][] } | null>(null);

  const vars = (isDark
    ? { "--pm-paper": "#0f1729", "--pm-sea": "#0a1020", "--pm-ink": "#e2e8f0", "--pm-muted": "#94a3b8", "--pm-line": "#334155", "--pm-data": "#60a5fa", "--pm-soft": "#27407a", "--pm-accent": "#fbbf24" }
    : { "--pm-paper": "#fbf8f1", "--pm-sea": "#e7eef3", "--pm-ink": "#1e293b", "--pm-muted": "#64748b", "--pm-line": "#cbd5e1", "--pm-data": "#2563eb", "--pm-soft": "#bcd3ee", "--pm-accent": "#c2410c" }) as React.CSSProperties;

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const toolsOf = (pk: string) => TOOLS.filter((t) => t.p.includes(pk));

    const clear = () => {
      box.classList.remove("focus");
      box.querySelectorAll(".hot").forEach((n) => n.classList.remove("hot"));
      setInfo(null);
    };
    const focus = (id: string) => {
      const kind = id.charAt(0), key = id.slice(2);
      const hotT = new Set<string>(), hotP = new Set<string>(), hotH = new Set<string>();
      if (kind === "t") {
        hotT.add(key);
        TOOLS.find((t) => t.id === key)?.p.forEach((p) => hotP.add(p));
      } else if (kind === "p") {
        hotP.add(key);
        toolsOf(key).forEach((t) => hotT.add(t.id));
      } else {
        hotH.add(key);
        Object.keys(PROJECTS).forEach((p) => { if (PROJECTS[p].themes.includes(key)) hotP.add(p); });
        TOOLS.forEach((t) => { if (t.p.some((p) => hotP.has(p))) hotT.add(t.id); });
      }
      if (kind !== "h") hotP.forEach((p) => PROJECTS[p].themes.forEach((h) => hotH.add(h)));

      box.classList.add("focus");
      box.querySelectorAll(".road").forEach((e) =>
        e.classList.toggle("hot", hotT.has(e.getAttribute("data-t") || "") && hotP.has(e.getAttribute("data-p") || "")));
      box.querySelectorAll(".region").forEach((g) => g.classList.toggle("hot", hotH.has(g.getAttribute("data-h") || "")));
      box.querySelectorAll(".node").forEach((n) => {
        const nid = n.getAttribute("data-id") || "", c = nid.charAt(0), k = nid.slice(2);
        n.classList.toggle("hot", c === "t" ? hotT.has(k) : c === "p" ? hotP.has(k) : hotH.has(k));
      });

      const lT = TOOLS.filter((t) => hotT.has(t.id)).map((t) => tname(t, lang)).join(" · ");
      const lP = Object.keys(PROJECTS).filter((p) => hotP.has(p)).map((p) => PROJECTS[p].name[lang]).join(" · ");
      const lH = Object.keys(THEMES).filter((h) => hotH.has(h)).map((h) => THEMES[h][lang]).join(" · ");
      const name = kind === "t" ? tname(TOOLS.find((t) => t.id === key)!, lang) : kind === "p" ? PROJECTS[key].name[lang] : THEMES[key][lang];
      const parts: [string, string][] =
        kind === "t" ? [[fr ? "projets" : "projects", lP], [fr ? "thèmes" : "themes", lH]]
          : kind === "p" ? [[fr ? "outils" : "tools", lT], [fr ? "thèmes" : "themes", lH]]
            : [[fr ? "projets" : "projects", lP], [fr ? "outils" : "tools", lT]];
      setInfo({ name, parts: parts.filter((p) => p[1]) });
    };

    const nodes = Array.from(box.querySelectorAll(".node"));
    const cleanups = nodes.map((n) => {
      const id = n.getAttribute("data-id") || "";
      const on = () => { clear(); focus(id); };
      const key = (e: Event) => {
        const k = (e as KeyboardEvent).key;
        if (k === "Enter" || k === " ") { e.preventDefault(); click(); }
      };
      n.addEventListener("mouseenter", on);
      n.addEventListener("focus", on);
      const click = () => {
        on();
        const m = id.charAt(0) === "p" ? PROJECTS[id.slice(2)]?.match : undefined;
        if (m) openRef.current?.(m);
      };
      n.addEventListener("click", click);
      n.addEventListener("keydown", key);
      n.addEventListener("mouseleave", clear);
      n.addEventListener("blur", clear);
      return () => {
        n.removeEventListener("mouseenter", on);
        n.removeEventListener("focus", on);
        n.removeEventListener("click", click);
        n.removeEventListener("keydown", key);
        n.removeEventListener("mouseleave", clear);
        n.removeEventListener("blur", clear);
      };
    });
    return () => cleanups.forEach((c) => c());
  }, [svg, lang, fr]);

  const text = isDark ? "text-slate-300" : "text-slate-600";
  const strong = isDark ? "text-slate-100" : "text-slate-900";

  return (
    <div className="mb-12 sm:mb-20 flex flex-col">
      <style>{CSS}</style>
      <div className="text-center mb-8 sm:mb-10">
        <p className={`text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-2 ${isDark ? "text-blue-400" : "text-blue-600"}`}>
          {fr ? "Vue d'ensemble" : "Overview"}
        </p>
        <h3 className={`text-2xl sm:text-3xl md:text-4xl font-bold ${strong}`}>
          {fr ? "La carte de mes projets" : "The map of my projects"}
        </h3>
        <p className={`mt-3 max-w-2xl mx-auto text-sm sm:text-base ${text}`}>
          {fr
            ? "Chaque région est un domaine, chaque ville un projet, chaque village un outil ou une méthode. Les routes relient les outils aux projets où je les ai réellement utilisés."
            : "Each region is a domain, each city a project, each village a tool or method. Roads link tools to the projects where I actually used them."}
        </p>
      </div>

      {/* Mobile : liste de secours sous la carte */}
      <ul className="order-2 md:hidden space-y-3 mt-6">
        {Object.keys(PROJECTS).map((pk) => (
          <li key={pk} className={`rounded-xl border p-4 ${isDark ? "border-slate-700 bg-slate-800/40" : "border-slate-200 bg-white"}`}>
            <p className={`font-semibold ${strong}`}>{PROJECTS[pk].name[lang]}</p>
            <p className={`text-xs mt-1 ${isDark ? "text-blue-300" : "text-blue-700"}`}>
              {PROJECTS[pk].themes.map((h) => THEMES[h][lang]).join(" · ")}
            </p>
            <p className={`text-sm mt-2 ${text}`}>
              {TOOLS.filter((t) => t.p.includes(pk)).map((t) => tname(t, lang)).join(" · ")}
            </p>
          </li>
        ))}
      </ul>

      <div className="order-1">
        <p className={`md:hidden text-center text-xs mb-2 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
          {fr ? "Fais glisser la carte pour l'explorer, touche un projet pour voir ses outils." : "Drag the map to explore it, tap a project to see its tools."}
        </p>
        <div ref={boxRef} className="pmap" style={vars}>
          <div className="pmap-inner" dangerouslySetInnerHTML={{ __html: svg }} />
        </div>
        <p className={`mt-3 min-h-[26px] text-sm sm:text-base ${text}`} aria-live="polite">
          {info ? (
            <>
              <b className={strong}>{info.name}</b>
              {" — "}
              {info.parts.map((p) => `${p[0]}${fr ? " : " : ": "}${p[1]}`).join(" — ")}
            </>
          ) : fr ? "Survolez un lieu pour voir ses liens ; cliquez sur un projet pour ouvrir sa fiche." : "Hover a place to see its links; click a project to open its page."}
        </p>
      </div>
    </div>
  );
};
