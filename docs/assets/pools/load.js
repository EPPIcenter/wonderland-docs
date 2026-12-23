// Reads targets.csv, the master list of targets. Used by targets.js and gene-coverage/coverage.js.
window.loadTargets = (() => {
  const url = new URL("targets.csv", document.currentScript.src);
  return async () => {
    const response = await fetch(url);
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
