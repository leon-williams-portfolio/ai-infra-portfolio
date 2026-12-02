/* Update project titles, descriptions, statuses and URLs here. */
const projects = [
  { id: "f1", title: "Approval Risk & Entitlement Engine", description: "Estimates approval odds and timelines by jurisdiction, and ranks the levers that accelerate board and permit approvals.", tags: ["Entitlements", "Community", "Policy"], status: "Planned", featured: true, order: 1, caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "f2", title: "Power-Adjusted Land Value Pricer", description: "Prices land and option terms based on when a site will actually get power, approval timing, and tariff obligations.", tags: ["Underwriting", "Power", "Real Options"], status: "Planned", featured: true, order: 2, caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "f3", title: "Tariff-to-Pro-Forma Engine", description: "Converts large-load utility tariff terms into dollar obligations and collateral requirements inside a project model.", tags: ["Utilities", "Finance", "AI + Verification"], status: "Planned", featured: true, order: 3, caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "f4", title: "Quincy Powered-Land Memo", description: "Investment-committee case study: what the model recommends for a Grant County, WA site, and why.", tags: ["Case Study", "Central Washington", "Deal Structure"], status: "Planned", featured: true, order: 4, caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "s1", title: "Time-to-Power Atlas", description: "Interconnection queues and large-load rules by region; feeds the pricer's power-timing assumptions.", tags: ["Power", "Research", "Atlas"], status: "Planned", featured: false, order: 5, caseStudy: "/projects/time-to-power-atlas.html", github: "#", video: "#" },
  { id: "s2", title: "PowerParcel", description: "Central Washington site screener: transmission, substations, flood, wetlands, zoning.", tags: ["Site selection", "Washington", "Tool"], status: "Planned", featured: false, order: 6, caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "s3", title: "Capital Stack Modeler", description: "Phased data center development financing; the pricer's finance module.", tags: ["Finance", "Model", "Development"], status: "Planned", featured: false, order: 7, caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "s4", title: "Flex Value Split", description: "Who captures the value of flexible load: landlord, tenant, or ratepayers.", tags: ["Energy", "Compute", "Value"], status: "Planned", featured: false, order: 8, caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "s5", title: "Ground vs. Orbit", description: "Terrestrial vs. orbital compute economics through a time-to-power lens.", tags: ["Research", "Compute", "Cost"], status: "Planned", featured: false, order: 9, caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "s6", title: "Capstone: Powered Land Thesis", description: "Central Washington 2027–2030, tying the projects into one investment view.", tags: ["Capstone", "Strategy", "Washington"], status: "Planned", featured: false, order: 10, caseStudy: "/projects/project-template.html", github: "#", video: "#" }
];

function safeUrl(value) {
  if (!value || value === "#") return "#";
  try { const url = new URL(value, window.location.href); return ["http:", "https:"].includes(url.protocol) ? url.href : "#"; }
  catch { return "#"; }
}

function createProjectCard(project) {
    const card = document.createElement("article"); card.className = "project-card";
    const top = document.createElement("div"); top.className = "project-card-top";
    const id = document.createElement("span"); id.className = "project-id"; id.textContent = project.id.toUpperCase();
    const status = document.createElement("span"); status.className = `status-badge status-${project.status.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`; status.textContent = project.status;
    top.append(id, status);
    const heading = document.createElement("h3"); heading.textContent = project.title;
    const description = document.createElement("p"); description.className = "project-description"; description.textContent = project.description;
    const tags = document.createElement("ul"); tags.className = "tag-list";
    project.tags.slice(0, 3).forEach((tag) => { const item = document.createElement("li"); item.textContent = tag; tags.append(item); });
    const links = document.createElement("div"); links.className = "project-links";
    [["Case study", project.caseStudy], ["GitHub", project.github], ["2-min video", project.video]].forEach(([label, href]) => {
      const a = document.createElement("a"); a.textContent = label; a.href = safeUrl(href);
      if (a.href === "#") { a.setAttribute("aria-disabled", "true"); a.title = `${label} link to be added`; }
      else if (/^https?:/.test(a.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      links.append(a);
    });
    card.append(top, heading, description, tags, links); return card;
}

function renderProjects() {
  const featuredGrid = document.querySelector("#featured-project-grid");
  const supportingGrid = document.querySelector("#supporting-project-grid");
  if (!featuredGrid || !supportingGrid) return;
  const orderedProjects = [...projects].sort((a, b) => a.order - b.order);
  const featured = orderedProjects.filter((project) => project.featured);
  const supporting = orderedProjects.filter((project) => !project.featured);
  featuredGrid.replaceChildren(...featured.map(createProjectCard));
  supportingGrid.replaceChildren(...supporting.map(createProjectCard));
}

function initTheme() {
  const button = document.querySelector(".theme-toggle"); if (!button) return;
  let preference = "light";
  try { preference = localStorage.getItem("lw-theme") || "light"; } catch { /* Storage can be unavailable in private contexts. */ }
  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    button.setAttribute("aria-pressed", String(theme === "dark"));
    button.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
    const label = button.querySelector(".theme-label"); if (label) label.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  };
  apply(preference === "dark" ? "dark" : "light");
  button.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; apply(next);
    try { localStorage.setItem("lw-theme", next); } catch { /* Theme still works for this visit. */ }
  });
}

renderProjects(); initTheme();
document.querySelectorAll("[data-current-year]").forEach((el) => { el.textContent = String(new Date().getFullYear()); });
