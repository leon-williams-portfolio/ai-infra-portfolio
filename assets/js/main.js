/* Update project titles, descriptions, statuses and URLs here. */
const projects = [
  { id: "p1", title: "Power-Ready Site Diligence Framework", description: "A repeatable first-pass checklist for screening land against power realities.", tags: ["Diligence", "Power", "Framework"], status: "Planned", caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "p2", title: "Time-to-Power Atlas", description: "Interconnection queues and large-load rules by region.", tags: ["Power", "Research", "Atlas"], status: "Planned", caseStudy: "/projects/time-to-power-atlas.html", github: "#", video: "#" },
  { id: "p3", title: "PowerParcel", description: "A Central Washington data center site screener.", tags: ["Site selection", "Washington", "Tool"], status: "Planned", caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "p4", title: "Quincy Powered-Land Investment Memo", description: "An investor’s view of powered-land potential near Quincy.", tags: ["Investment memo", "Quincy", "Land"], status: "Planned", caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "p5", title: "Data Center Capital Stack Modeler", description: "Compare capital structures for data center development.", tags: ["Finance", "Model", "Development"], status: "Planned", caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "p6", title: "Large-Load Rules Agent", description: "A human-verified guide to large-load rules and requirements.", tags: ["AI agent", "Policy", "Verification"], status: "Planned", caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "p7", title: "Community Acceptance Risk Monitor", description: "Track local signals that shape project acceptance.", tags: ["Community", "Risk", "Monitoring"], status: "Planned", caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "p8", title: "Flexible-Load Value Calculator", description: "Estimate the value of shifting compute around grid constraints.", tags: ["Energy", "Compute", "Calculator"], status: "Planned", caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "p9", title: "Ground vs. Orbit Compute Cost Brief", description: "Compare cost drivers for terrestrial and orbital compute.", tags: ["Research", "Compute", "Cost"], status: "Planned", caseStudy: "/projects/project-template.html", github: "#", video: "#" },
  { id: "capstone", title: "Powered Land Thesis: Central Washington 2027–2030", description: "A thesis on where powered land could create durable value.", tags: ["Capstone", "Strategy", "Washington"], status: "Planned", caseStudy: "/projects/project-template.html", github: "#", video: "#" }
];

function safeUrl(value) {
  if (!value || value === "#") return "#";
  try { const url = new URL(value, window.location.href); return ["http:", "https:"].includes(url.protocol) ? url.href : "#"; }
  catch { return "#"; }
}

function renderProjects() {
  const grid = document.querySelector("#project-grid");
  if (!grid) return;
  grid.replaceChildren(...projects.map((project) => {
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
  }));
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
