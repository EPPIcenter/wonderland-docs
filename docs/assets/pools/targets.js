// Searchable table of all targets on panel-design/pools-and-targets.md, from targets.csv.
(async () => {
  const src = document.currentScript.src;
  const root = document.getElementById("pool-targets");
  const response = await fetch(new URL("targets.csv", src));
  if (!response.ok) return; // leaves the link to the file

  // Handles quoted fields, which can hold commas
  const [head, ...lines] = (await response.text()).trim().split("\n").map((line) =>
    [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] ?? m[2]).replace(/""/g, '"')));
  const rows = lines.map((l) => Object.fromEntries(head.map((h, i) => [h, l[i]])));
  rows.forEach((r) => {
    r.poolList = r.pools.split(";");
    r.text = Object.values(r).join(" ").toLowerCase();
  });

  const POOLS = ["D1.1", "R1.1", "R1.2", "R2.1", "M1.1", "M2.1", "M1.addon"];
  const CATEGORIES = [...new Set(rows.map((r) => r.category))].sort();
  const COLUMNS = [["target", "Target"], ["pools", "Pools"], ["category", "Category"], ["gene", "Gene"], ["reason", "Codons of interest or reason"], ["codons_covered", "Codons covered"]];
  const DETAILS = [["insert_start", "Insert start"], ["insert_end", "Insert end"], ["amplicon_start", "Amplicon start"], ["amplicon_end", "Amplicon end"], ["insert_length", "Insert length"], ["amplicon_length", "Amplicon length"], ["fwd_primer", "Forward primer"], ["rev_primer", "Reverse primer"], ["gene_id", "Gene ID"], ["old_name", "Old name"]];
  const options = (list) => list.map((x) => `<option>${x}</option>`).join("");

  root.innerHTML = `<div class="pt-controls">
    <label>Search<input id="pt-search" type="search" placeholder="Target, gene, codon or primer"></label>
    <label>Pool<select id="pt-pool"><option value="">All pools</option>${options(POOLS)}</select></label>
    <label>Category<select id="pt-category"><option value="">All categories</option>${options(CATEGORIES)}</select></label>
    <label class="pt-check"><input id="pt-details" type="checkbox"> Show primers and coordinates</label>
  </div>
  <p id="pt-count" role="status"></p>
  <div class="pt-scroll" tabindex="0" role="region" aria-label="Targets"><table class="pt-table"><thead></thead><tbody></tbody></table></div>`;
  const el = (id) => document.getElementById(id);
  const table = root.querySelector("table");

  function draw() {
    const words = el("pt-search").value.toLowerCase().split(/\s+/).filter(Boolean);
    const pool = el("pt-pool").value, category = el("pt-category").value;
    const columns = el("pt-details").checked ? [...COLUMNS, ...DETAILS] : COLUMNS;
    const shown = rows.filter((r) => (!pool || r.poolList.includes(pool)) && (!category || r.category === category) && words.every((w) => r.text.includes(w)));
    el("pt-count").textContent = shown.length === rows.length ? `${rows.length} targets` : `${shown.length} of ${rows.length} targets`;
    table.tHead.innerHTML = `<tr>${columns.map((c) => `<th>${c[1]}</th>`).join("")}</tr>`;
    table.tBodies[0].replaceChildren(...shown.map((r) => {
      const tr = document.createElement("tr");
      columns.forEach(([key]) => {
        const td = tr.insertCell();
        td.className = `pt-${key}`;
        td.textContent = (key === "pools" ? r.poolList.join(", ") : r[key]) || "–";
      });
      return tr;
    }));
  }
  root.addEventListener("input", draw);
  draw();
})();
