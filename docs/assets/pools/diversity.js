// Map and sortable table on panels/diversity-targets.md, from diversity.csv.
(async () => {
  const rows = await loadCsv("diversity.csv"); // if this fails, the link to the file stays
  const LENGTHS = [640851, 947102, 1067971, 1200490, 1343557, 1418242, 1445207, 1472805, 1541735, 1687656, 2038340, 2271494, 2925236, 3291936];
  const COLUMNS = [["target", "Target"], ["poolList", "Pools"], ["name", "Gene"], ["product", "Product"], ["snps_indels", "SNPs and indels"], ["het_global", "Global"], ["het_africa", "Africa"], ["het_east_southern_africa", "East and Southern Africa"], ["het_central_africa", "Central Africa"], ["het_west_africa", "West Africa"], ["het_asia", "Asia"], ["het_south_america", "South America"], ["het_oceania", "Oceania"], ["pfphast_min_het", "PfPHAST minimum"]];
  const NUMERIC = COLUMNS.slice(4).map((c) => c[0]);
  rows.forEach((r) => {
    r.name = r.gene ? `${r.gene} (${r.gene_id})` : r.gene_id;
    r.pfphast = r.poolList.some((p) => p.startsWith("M"));
    r.text = [r.target, r.pools, r.name, r.product].join(" ").toLowerCase();
  });

  const map = document.getElementById("diversity-map");
  const W = 900, LEFT = 50, ROW = 30, X = (p) => LEFT + (p / LENGTHS[13]) * (W - LEFT - 10);
  const step = (h) => (h >= 0.75 ? 3 : h >= 0.5 ? 2 : 1);
  map.innerHTML = `<div class="dv-key"><span><i class="dv-1"></i>below 0.5</span><span><i class="dv-2"></i>0.5 to 0.75</span><span><i class="dv-3"></i>0.75 or more</span><span><b class="dv-dot"></b>also in PfPHAST</span></div>
    <div class="gs-scroll"><svg viewBox="0 0 ${W} ${ROW * 14 + 8}" role="img" aria-label="Position of the 165 diversity targets on the 14 chromosomes">${LENGTHS.map((length, i) => {
    const y = i * ROW + 20;
    return `<text x="4" y="${y + 4}">chr${i + 1}</text><rect class="dv-chr" x="${LEFT}" y="${y - 7}" width="${X(length) - LEFT}" height="14" rx="4"/>`
      + rows.filter((r) => +r.target.slice(6, 8) === i + 1).map((r) => {
        const x = X(+r.target.split("-")[1]);
        return `<g><title>${r.target}\n${r.name || "between genes"}${r.product ? "\n" + r.product : ""}\nAfrica ${r.het_africa}, global ${r.het_global}</title><rect class="dv-${step(+r.het_africa)}" x="${x - 1.5}" y="${y - 7}" width="3" height="14"/>${r.pfphast ? `<circle class="dv-dot" cx="${x}" cy="${y - 11}" r="2.5"/>` : ""}</g>`;
      }).join("");
  }).join("")}</svg></div>`;

  const root = document.getElementById("diversity-table");
  root.innerHTML = `<div class="pt-controls"><label>Search<input type="search" placeholder="Target, gene or product"></label>
    <label class="pt-check"><input type="checkbox"> Only targets in PfPHAST</label></div>
    <p role="status"></p><div class="pt-scroll" tabindex="0" role="region" aria-label="Diversity targets"><table class="pt-table"><thead><tr>${COLUMNS.map(([key, title]) => `<th data-key="${key}"><button type="button">${title}</button></th>`).join("")}</tr></thead><tbody></tbody></table></div>`;
  const [search, only] = root.querySelectorAll("input");
  let key = "target", down = false;

  function draw() {
    const words = search.value.toLowerCase().split(/\s+/).filter(Boolean);
    const shown = rows.filter((r) => (!only.checked || r.pfphast) && words.every((w) => r.text.includes(w)));
    // Empty cells go last, whichever way the column is sorted
    shown.sort((a, b) => {
      const [p, q] = [String(a[key]), String(b[key])];
      if (!p || !q) return !p - !q;
      return (NUMERIC.includes(key) ? p - q : p.localeCompare(q)) * (down ? -1 : 1);
    });
    root.querySelector("[role=status]").textContent = shown.length === rows.length ? `${rows.length} targets` : `${shown.length} of ${rows.length} targets`;
    root.querySelectorAll("th").forEach((th) => {
      if (th.dataset.key === key) th.setAttribute("aria-sort", down ? "descending" : "ascending");
      else th.removeAttribute("aria-sort");
    });
    root.querySelector("tbody").replaceChildren(...shown.map((r) => {
      const tr = document.createElement("tr");
      COLUMNS.forEach(([k]) => {
        const td = tr.insertCell();
        td.className = `pt-${k}`;
        td.textContent = (k === "poolList" ? r.poolList.map((p) => (IN_VALIDATION.includes(p) ? p + "*" : p)).join(", ") : r[k]) || "–";
      });
      return tr;
    }));
  }
  root.addEventListener("input", draw);
  root.querySelector("thead").addEventListener("click", (e) => {
    const th = e.target.closest("th");
    if (!th) return;
    down = th.dataset.key === key ? !down : NUMERIC.includes(th.dataset.key);
    key = th.dataset.key;
    draw();
  });
  draw();
})();
