import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const projectDataPath = join(projectRoot, "src", "data", "projectsdata.json");
const outputPath = join(projectRoot, "public", "og-image.svg");
const projects = JSON.parse(await readFile(projectDataPath, "utf8"));

function escapeXml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&apos;");
}

const visibleProjects = projects.slice(0, 5);
const projectRows = visibleProjects.map((project, index) => {
    const baseline = 221 + index * 68;
    const technologies = project.technologies.slice(0, 2).join(" · ");

    return [
        `<path d="M486 ${baseline - 30}h640" stroke="#353535" />`,
        `<text x="486" y="${baseline}" class="index">${escapeXml(String(project.id).padStart(2, "0"))}</text>`,
        `<text x="548" y="${baseline}" class="project">${escapeXml(project.title)}</text>`,
        `<text x="951" y="${baseline}" class="stack">${escapeXml(technologies)}</text>`,
        `<path d="m1107 ${baseline - 8} 8-8 8 8m-8-8v16" fill="none" stroke="#b8f56a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />`,
    ].join("\n  ");
}).join("\n  ");

const remainingCount = Math.max(projects.length - visibleProjects.length, 0);
const registerFooter = remainingCount > 0
    ? `${String(visibleProjects.length).padStart(2, "0")} SHOWN · ${String(projects.length).padStart(2, "0")} TOTAL`
    : `${String(projects.length).padStart(2, "0")} PROJECT RECORDS`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-labelledby="title description">
  <title id="title">Divine Afolayan | Backend Engineer</title>
  <desc id="description">Divine Afolayan's profile and selected project register, generated from the portfolio project data.</desc>
  <style>
    .mono { font-family: 'DM Mono', 'Courier New', monospace; }
    .sans { font-family: Manrope, Arial, sans-serif; }
    .quiet { fill: #858585; font-size: 12px; letter-spacing: 1px; }
    .ink { fill: #ededed; }
    .muted { fill: #a0a0a0; }
    .action { fill: #d7d7d7; }
    .accent { fill: #b8f56a; }
    .index { fill: #a0a0a0; font: 13px 'DM Mono', 'Courier New', monospace; }
    .project { fill: #ededed; font: 15px 'DM Mono', 'Courier New', monospace; }
    .stack { fill: #a0a0a0; font: 11px 'DM Mono', 'Courier New', monospace; }
  </style>
  <rect width="1200" height="630" fill="#090909" />
  <path d="M32 31h1136v568H32z" fill="#141414" stroke="#353535" />
  <path d="M32 89h1136M450 89v510" stroke="#353535" />

  <rect x="54" y="45" width="30" height="30" fill="#141414" stroke="#8ebd4d" />
  <text x="69" y="65" class="mono accent" font-size="11" text-anchor="middle">DA</text>
  <text x="97" y="64" class="mono ink" font-size="13">Divine Afolayan</text>
  <text x="235" y="64" class="mono quiet">/portfolio</text>
  <text x="664" y="64" class="mono muted" font-size="11">Profile</text>
  <text x="744" y="64" class="mono muted" font-size="11">Toolkit</text>
  <text x="824" y="64" class="mono muted" font-size="11">Projects</text>
  <text x="1078" y="64" class="mono accent" font-size="11">Contact ↗</text>

  <path d="M54 117h374M474 117h652" stroke="#353535" />
  <text x="54" y="141" class="mono quiet">PROFILE</text>
  <text x="342" y="141" class="mono quiet" text-anchor="end">DIVINE / NG</text>
  <text x="54" y="211" class="mono ink" font-size="46" letter-spacing="-2">Divine</text>
  <text x="54" y="264" class="mono ink" font-size="46" letter-spacing="-2">Afolayan<tspan class="accent">.</tspan></text>
  <text x="54" y="295" class="mono accent" font-size="13">Backend engineer / Nigeria</text>
  <text x="54" y="341" class="sans" fill="#c9c9c9" font-size="15">I build reliable APIs, developer tools, and</text>
  <text x="54" y="364" class="sans" fill="#c9c9c9" font-size="15">intelligent systems that make complex things</text>
  <text x="54" y="387" class="sans" fill="#c9c9c9" font-size="15">feel simple.</text>
  <circle cx="61" cy="420" r="4" fill="#b8f56a" />
  <text x="74" y="424" class="mono muted" font-size="11">Available for opportunities</text>
  <rect x="54" y="464" width="168" height="42" fill="#b8f56a" />
  <text x="68" y="490" class="mono" fill="#090909" font-size="11">Explore projects ↗</text>
  <text x="242" y="490" class="mono muted" font-size="11">GitHub ↗</text>
  <path d="M54 548h374" stroke="#353535" />
  <text x="54" y="573" class="mono quiet" font-size="10">BASE / NIGERIA</text>
  <text x="428" y="573" class="mono quiet" font-size="10" text-anchor="end">BACKEND · SYSTEMS · PRODUCT</text>

  <text x="486" y="139" class="mono ink" font-size="16">Project register</text>
  <text x="1126" y="139" class="mono quiet" text-anchor="end">${String(projects.length).padStart(2, "0")} / RECORDS</text>
  <text x="486" y="175" class="mono quiet" font-size="10">ENTRY</text>
  <text x="548" y="175" class="mono quiet" font-size="10">PROJECT</text>
  <text x="951" y="175" class="mono quiet" font-size="10">STACK</text>
  <text x="1126" y="175" class="mono quiet" font-size="10" text-anchor="end">OPEN</text>
  ${projectRows}
  <path d="M486 532h640" stroke="#353535" />
  <text x="486" y="561" class="mono quiet" font-size="10">${registerFooter}</text>
  <text x="1126" y="561" class="mono quiet" font-size="10" text-anchor="end">PORTFOLIO / INDEX</text>
</svg>
`;

await writeFile(outputPath, svg);
