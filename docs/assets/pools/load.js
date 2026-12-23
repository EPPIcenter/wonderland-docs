// Reads the CSV files in this folder. targets.csv is the master list of targets.
// Used by targets.js, diversity.js and gene-coverage/coverage.js.
window.loadCsv = (() => {
  const base = document.currentScript.src;
  return async (name) => {
    const url = new URL(name, base), response = await fetch(url);
    if (!response.ok) throw new Error(`Could not load ${url}`);
    // Handles quoted fields, which can hold commas
    const [head, ...lines] = (await response.text()).trim().split(/\r?\n/).map((line) =>
      [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] ?? m[2]).replace(/""/g, '"')));
    return lines.map((l) => {
      const row = Object.fromEntries(head.map((h, i) => [h, l[i]]));
      row.poolList = row.pools.split(";");
      return row;
    });
  };
})();
// Pools that are designed but not released yet. The table and the maps mark them.
window.IN_VALIDATION = ["M1.2", "M2.2"];
window.loadTargets = () => loadCsv("targets.csv");
