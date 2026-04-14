(() => {
  const pages = [
    { title: "Portal Overview", url: "/index.html", tags: "home portal overview" },
    { title: "CIF Migrated Website", url: "/cif/index.html", tags: "cif migrated website drupal wordpress migration content types newsletters publications media centre theme preprocess hooks deployment troubleshooting security" },
    { title: "CIF Theme System", url: "/cif/theme-system/index.html", tags: "theme system regions hooks" },
    { title: "CIF Theme System - CSS Architecture", url: "/cif/theme-system/css-architecture.html", tags: "css architecture tokens style" },
    { title: "CIF Theme System - Asset Libraries", url: "/cif/theme-system/asset-libraries.html", tags: "asset libraries css js dependencies" },
    { title: "CIF Theme System - JavaScript Behaviours", url: "/cif/theme-system/javascript-behaviours.html", tags: "javascript behaviours drupal" },
    { title: "OLM Overview", url: "/olm/index.html", tags: "olm online learning module drupal course catalog views paragraphs dompdf authentication roles installation admin guide troubleshooting maintenance" },
    { title: "OLM Content Architecture", url: "/olm/content-architecture.html", tags: "course fields paragraphs views" },
    { title: "OLM Authentication and Roles", url: "/olm/authentication-roles.html", tags: "authentication roles rbac users" },
    { title: "OLM Installation Guide", url: "/olm/installation-guide.html", tags: "installation setup drupal" },
    { title: "PMT Overview", url: "/pmt/index.html", tags: "project management tool overview drupal collaboration routing permissions workflows project roles member access dashboards dual login testing deployment user guide" },
    { title: "PMT Custom Modules", url: "/pmt/custom-modules.html", tags: "project_management project_collaboration project_documents" },
    { title: "PMT Role and Permission Model", url: "/pmt/role-permission-model.html", tags: "roles permissions inheritance access control" },
    { title: "PMT Routing Reference", url: "/pmt/routing-reference.html", tags: "routes endpoints api dual login" },
    { title: "PMT User Guide", url: "/pmt/user-guide.html", tags: "user guide workflows tasks documents" }
  ];

  const currentPath = window.location.pathname.replace(/\\/g, "/");
  const links = document.querySelectorAll(".sidebar a");
  links.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;
    if (href.startsWith("http") || href.startsWith("file:///")) return;
    const normalized = new URL(href, window.location.href).pathname;
    if (normalized === currentPath) link.classList.add("active");
  });

  const main = document.querySelector(".content");
  if (!main) return;

  const panel = document.createElement("section");
  panel.className = "search-panel";
  panel.innerHTML = `
    <input type="search" id="doc-search" placeholder="Search pages (e.g. CSS Architecture, routing, OLM)">
    <div class="search-help">Search across all documentation pages.</div>
    <div class="search-results" id="doc-search-results"></div>
  `;
  main.insertBefore(panel, main.firstChild);

  const input = panel.querySelector("#doc-search");
  const results = panel.querySelector("#doc-search-results");

  const toRelative = (url) => {
    if (url.startsWith("file:///")) return url;
    return new URL(url, window.location.origin).pathname;
  };

  const renderResults = (query) => {
    results.innerHTML = "";
    if (!query.trim()) return;
    const q = query.toLowerCase();
    const matched = pages.filter((p) => `${p.title} ${p.tags}`.toLowerCase().includes(q)).slice(0, 10);
    if (!matched.length) {
      results.innerHTML = `<div class="search-help">No matches found.</div>`;
      return;
    }
    matched.forEach((item) => {
      const a = document.createElement("a");
      a.href = item.url.startsWith("file:///") ? item.url : toRelative(item.url);
      a.textContent = item.title;
      if (item.url.startsWith("file:///")) a.target = "_blank";
      results.appendChild(a);
    });
  };

  input.addEventListener("input", (e) => renderResults(e.target.value));
})();
