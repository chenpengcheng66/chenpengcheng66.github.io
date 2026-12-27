const publications = window.PUBLICATIONS_DATA || [];
const researchTopics = window.RESEARCH_DATA || [];

function getBadgeClass(tag) {
  const t = tag.toLowerCase();
  if (t.includes("journal") || t.includes("ieee")) return "badge-red";
  if (t.includes("conference") || t.includes("oral") || t.includes("workshop")) return "badge-teal";
  if (t.includes("preprint") || t.includes("award") || t.includes("chinese") || t.includes("first author")) return "badge-gold";
  return "badge-gray";
}

/* Mobile Follow Toggle */
const followToggle = document.getElementById("followToggle");
if (followToggle) {
  followToggle.addEventListener("click", () => {
    document.getElementById("authorLinks").classList.toggle("open");
  });
}

/* Publications 动态标签筛选 + 分页 */
let currentTag = "All";
let currentPage = 1;
const pageSize = 4;

function getAllTags() {
  const tagCounts = { All: publications.length };
  publications.forEach(p => {
    (p.tags || []).forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });
  return tagCounts;
}

function renderFilterBar() {
  const tagCounts = getAllTags();
  const bar = document.getElementById("pubFilterBar");
  if (!bar) return;
  bar.innerHTML = Object.entries(tagCounts).map(([tag, count]) => `
    <button type="button" class="filter-btn ${currentTag === tag ? "active" : ""}" data-tag="${tag}">
      ${tag} (${count})
    </button>
  `).join("");

  bar.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      currentTag = btn.dataset.tag;
      currentPage = 1;
      renderFilterBar();
      renderPublications();
    });
  });
}

function renderPublications() {
  const listEl = document.getElementById("pubList");
  const pagEl = document.getElementById("pubPagination");
  if (!listEl || !pagEl) return;

  const filtered = currentTag === "All"
    ? publications
    : publications.filter(p => (p.tags || []).includes(currentTag));

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * pageSize;
  const items = filtered.slice(start, start + pageSize);

  listEl.innerHTML = items.map(p => {
    const photoHref = p.photo
      ? encodeURI(/^(https?:\/\/|\.?\/)/.test(p.photo) ? p.photo : `./${p.photo}`)
      : "";

    return `
      <li class="pub-item">
        <div class="pub-meta-top">
          ${(p.tags || []).map(tag => `<span class="badge ${getBadgeClass(tag)}">${tag}</span>`).join("")}
          <span class="pub-year">${p.year}</span>
        </div>
        <div class="pub-title">${p.title}</div>
        <div class="pub-authors">${p.authors}</div>
        <div class="pub-venue">${p.venue}</div>
        ${(p.pdf || p.code || photoHref || p.doi) ? `
          <div class="pub-actions">
            ${p.pdf ? `<a class="pub-link" href="${encodeURI(p.pdf)}" target="_blank" rel="noopener">PDF</a>` : ""}
            ${p.code ? `<a class="pub-link" href="${encodeURI(p.code)}" target="_blank" rel="noopener">Code</a>` : ""}
            ${photoHref ? `<a class="pub-link" href="${photoHref}" target="_blank" rel="noopener">Photo</a>` : ""}
            ${photoHref && p.source ? `<span class="pub-source-inline">* ${p.source}</span>` : ""}
            ${p.doi ? `<a class="pub-link" href="${encodeURI(p.doi)}" target="_blank" rel="noopener">DOI</a>` : ""}
          </div>` : ""}
      </li>
    `;
  }).join("");

  if (totalPages <= 1) {
    pagEl.innerHTML = "";
    return;
  }
  let html = `<button type="button" class="page-btn" ${currentPage === 1 ? "disabled" : ""} data-page="${currentPage - 1}">Prev</button>`;
  for (let i = 1; i <= totalPages; i++) {
    html += `<button type="button" class="page-btn ${i === currentPage ? "active" : ""}" data-page="${i}">${i}</button>`;
  }
  html += `<button type="button" class="page-btn" ${currentPage === totalPages ? "disabled" : ""} data-page="${currentPage + 1}">Next</button>`;
  pagEl.innerHTML = html;

  pagEl.querySelectorAll(".page-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const p = Number(btn.dataset.page);
      if (p >= 1 && p <= totalPages) {
        currentPage = p;
        renderPublications();
      }
    });
  });
}

/* Research Grid & Detail Subpage */
function renderResearchGrid() {
  const grid = document.getElementById("researchGrid");
  if (!grid) return;
  grid.innerHTML = researchTopics.map(t => `
    <article class="research-card" onclick="location.hash='#research/${t.slug}'">
      <div>
        <h3>${t.title}</h3>
        <p>${t.summary}</p>
      </div>
      <span class="read-more">Read more &rarr;</span>
    </article>
  `).join("");
}


function renderResearchBlocks(topic) {
  if (Array.isArray(topic.blocks) && topic.blocks.length > 0) {
    return topic.blocks.map(block => {
      if (block.type === "image") {
        return `
          <figure class="research-figure">
            <img src="${encodeURI(block.src)}" alt="${block.caption || topic.title}" />
            ${block.caption ? `<figcaption>${block.caption}</figcaption>` : ""}
          </figure>
        `;
      }
      return `<p>${block.content || ""}</p>`;
    }).join("");
  }

  return `
    <p>${topic.overview || ""}</p>
    ${topic.image ? `
      <figure class="research-figure">
        <img src="${encodeURI(topic.image)}" alt="${topic.caption || topic.title}" />
        ${topic.caption ? `<figcaption>${topic.caption}</figcaption>` : ""}
      </figure>
    ` : ""}
  `;
}



function renderResearchDetail(slug) {
  const idx = researchTopics.findIndex(t => t.slug === slug);
  const overviewEl = document.getElementById("researchOverview");
  const detailEl = document.getElementById("researchDetail");
  if (!overviewEl || !detailEl) return;

  if (idx === -1) {
    overviewEl.style.display = "block";
    detailEl.style.display = "none";
    return;
  }

  const t = researchTopics[idx];
  const prev = idx > 0 ? researchTopics[idx - 1] : null;
  const next = idx < researchTopics.length - 1 ? researchTopics[idx + 1] : null;

  overviewEl.style.display = "none";
  detailEl.style.display = "block";
  detailEl.innerHTML = `
    <div class="breadcrumb"><a href="#research">&larr; Back to Research</a> / ${t.title}</div>
    <h1 class="page-title">${t.title}</h1>
    ${renderResearchBlocks(t)}

    <h2 class="section-heading">Key Methods &amp; Focus</h2>
    <ul style="padding-left:1.25rem; margin-bottom:1.25rem;">
      ${(t.methods || []).map(m => `<li style="margin-bottom:0.4rem;">${m}</li>`).join("")}
    </ul>

    <h2 class="section-heading">Related Publications</h2>
    <ul class="info-list">
      ${(t.relatedPubs || []).map(rp => `<li class="info-item">${rp}</li>`).join("")}
    </ul>

    <div class="subpage-nav">
      <div>${prev ? `<a href="#research/${prev.slug}">&larr; ${prev.title}</a>` : ""}</div>
      <div>${next ? `<a href="#research/${next.slug}">${next.title} &rarr;</a>` : ""}</div>
    </div>
  `;
}

/* Local PDF Upload for CV Viewer */
const localPdfInput = document.getElementById("localPdfInput");
if (localPdfInput) {
  localPdfInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const frame = document.getElementById("pdfFrame");
    document.getElementById("a4Fallback").style.display = "none";
    frame.style.display = "block";
    frame.src = url;
    document.getElementById("pdfFileName").textContent = file.name;
    document.getElementById("pdfDownloadBtn").href = url;
    document.getElementById("pdfDownloadBtn").download = file.name;
    document.getElementById("pdfOpenTabBtn").href = url;
  });
}

/* Auto-load ./assets/resume_chen.pdf when served over HTTP(S) */
function initDefaultCvPdf() {
  const cvPath = "./assets/resume_chen.pdf";
  const frame = document.getElementById("pdfFrame");
  const fallback = document.getElementById("a4Fallback");
  const nameEl = document.getElementById("pdfFileName");
  const dlBtn = document.getElementById("pdfDownloadBtn");
  const tabBtn = document.getElementById("pdfOpenTabBtn");

  if (!frame || !fallback || location.protocol === "file:") return;

  fetch(cvPath, { method: "HEAD" })
    .then((res) => {
      if (!res.ok) return;
      const ct = (res.headers.get("content-type") || "").toLowerCase();
      if (ct && !ct.includes("pdf") && !ct.includes("octet-stream")) return;

      frame.src = cvPath;
      frame.style.display = "block";
      fallback.style.display = "none";
      if (nameEl) nameEl.textContent = "resume_chen.pdf";
      if (dlBtn) dlBtn.href = cvPath;
      if (tabBtn) tabBtn.href = cvPath;
    })
    .catch(() => {
      // Keep A4 preview mode on network/404 failure
    });
}




/* SPA Hash Router */
//const validPages = ["home", "publications", "research", "cv", "contact"];
const validPages = ["home", "publications", "contact"];
function handleRoute() {
  const raw = (location.hash || "#home").slice(1);
  const [pagePart, subPart] = raw.split("/");
  const activePage = validPages.includes(pagePart) ? pagePart : "home";

  document.querySelectorAll(".page-section").forEach(sec => sec.classList.remove("active"));
  document.getElementById(`page-${activePage}`).classList.add("active");

  document.querySelectorAll("nav.nav-links a").forEach(link => {
    link.classList.toggle("active", link.dataset.route === activePage);
  });

  if (activePage === "research") {
    if (subPart) {
      renderResearchDetail(subPart);
    } else {
      document.getElementById("researchOverview").style.display = "block";
      document.getElementById("researchDetail").style.display = "none";
    }
  }
  window.scrollTo({ top: 0, behavior: "auto" });
}

window.addEventListener("hashchange", handleRoute);
renderFilterBar();
renderPublications();
renderResearchGrid();
initDefaultCvPdf();
handleRoute();
