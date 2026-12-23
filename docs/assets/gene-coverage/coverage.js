// Draws the maps on panels/gene-coverage.md. Amplicons come from pools/targets.csv, gene models and markers from genes.json.
(async () => {
  const src = document.currentScript.src;
  const [targets, D] = await Promise.all([loadTargets(), fetch(new URL("genes.json", src)).then((r) => r.json())]);

  const PANELS = [
    ["MAD4HatTeR", { R1: "reaction 1", R2: "reaction 2" }],
    ["PfPHAST", { M1: "reaction 1", M2: "reaction 2" }],
  ];
  const REACTIONS = PANELS.flatMap((p) => Object.keys(p[1]));
  const POOLS = ["R1.1", "R1.2", "R2.1", "M1.1", "M1.2", "M2.1", "M2.2"];
  const PAIRS = [["R1.2", "R2.1"], ["M1.1", "M2.1"], ["M1.2", "M2.2"]];
  const CLASS = { v: "WHO validated", c: "WHO candidate", o: "WHO potential", r: "codon of interest" };
  const LEFT = 104, RIGHT = 16, MIN_WIDTH = 900;

  const rx = (pool) => pool.slice(0, 2);
  const name = (pool) => `${rx(pool)}<span class="v">${pool.slice(2)}</span>`; // the version isn't bold
  const testing = (pool) => IN_VALIDATION.includes(pool);
  const color = (pool) => `var(--gs-${rx(pool).toLowerCase()})`;
  const reads = (a, m) => a.c[0] <= m.c && m.c <= a.c[1];
  const inPool = (list, pool) => list.filter((a) => a.p.includes(pool));
  const start = (a) => a.n.split("-")[1].replace(/^0+/, "");

  const text = (x, y, s, attrs = "") => `<text x="${x}" y="${y}" font-size="11" fill="var(--gs-mute)" ${attrs}>${s}</text>`;
  const halo = 'stroke="var(--md-default-bg-color)" stroke-width="4" paint-order="stroke"';
  const strong = 'style="font-weight:600;fill:var(--gs-ink)"';

  // Amplicons in the resistance and PfPHAST pools, with 1-based ends
  const amplicons = targets.filter((t) => t.poolList.some((p) => POOLS.includes(p))).map((t) => ({
    n: t.target, ch: t.chromosome, p: POOLS.filter((p) => t.poolList.includes(p)), f: t.fwd_primer, r: t.rev_primer,
    lo: +t.amplicon_start + 1, hi: +t.amplicon_end, il: +t.insert_start + 1, ih: +t.insert_end, gene: t.gene, reason: t.reason,
  }));

  // Whole codons between the primers, leaving out one base next to each
  function codons(d, a) {
    const pos = d.E.flatMap(([x, y]) => Array.from({ length: y - x + 1 }, (_, i) => x + i)).sort((x, y) => (d.st === "-" ? y - x : x - y));
    const full = [];
    for (let c = 1; c <= d.L; c++) if (pos.slice(3 * c - 3, 3 * c).every((x) => a.il < x && x < a.ih)) full.push(c);
    return full.length ? [full[0], full[full.length - 1]] : null;
  }
  for (const d of Object.values(D.genes))
    d.A = amplicons.filter((a) => a.ch === d.ch).map((a) => ({ ...a, c: codons(d, a) })).filter((a) => a.c);
  for (const d of Object.values(D.regions)) {
    const [, lo, hi] = d.windows[0];
    d.A = amplicons.filter((a) => a.ch === d.ch && a.hi > lo && a.lo < hi);
  }

  // Place labelled bars in lanes so that they don't overlap
  function lanes(items) {
    const end = [];
    items.sort((a, b) => a.x - b.x).forEach((o) => {
      let l = 0;
      while (end[l] > o.x - o.w) l++;
      end[l] = o.x + o.w;
      o.lane = l;
    });
    return Math.max(1, end.length) * 32 + 8;
  }

  // One block per panel, split by reaction, with one row per pool. Returns the rows and the bottom edge.
  function layout(top, W, amps, place) {
    let y = top, svg = "";
    const rows = [];
    PANELS.forEach(([panel, reactions], i) => {
      if (i) y += 22;
      const y0 = y, main = color(Object.keys(reactions)[0]);
      svg += `<rect x="0" y="${y}" width="${W}" height="24" rx="4" fill="var(--gs-${panel.toLowerCase()})"/>`
        + `<text x="14" y="${y + 17}" font-size="14" font-weight="700" fill="var(--gs-on-panel)">${panel}</text>`;
      y += 30;
      for (const [r, label] of Object.entries(reactions)) {
        const pools = POOLS.filter((p) => rx(p) === r);
        const any = pools.some((p) => inPool(amps, p).length);
        const y1 = y;
        y += 22;
        if (any) for (const pool of pools) {
          const items = inPool(amps, pool).map((a) => place(a));
          rows.push({ pool, items, y });
          y += lanes(items);
        }
        svg += `<rect x="0" y="${y1}" width="${W}" height="${y - y1}" rx="4" fill="${main}" fill-opacity=".1"/><rect x="0" y="${y1}" width="5" height="${y - y1}" fill="${color(r)}"/>`
          + text(14, y1 + 16, r, strong) + text(40, y1 + 16, label + (any ? "" : ": no amplicon here"));
        y += 5;
      }
      svg += `<rect x=".75" y="${y0 + 0.75}" width="${W - 1.5}" height="${y - y0 - 3}" rx="5" fill="none" stroke="var(--gs-${panel.toLowerCase()})" stroke-width="1.5"/>`;
    });
    rows.forEach((r) => {
      svg += `<line x1="14" x2="${W - RIGHT}" y1="${r.y}" y2="${r.y}" stroke="var(--gs-line)"/>` + text(14, r.y + 17, `${rx(r.pool)}<tspan font-weight="400">${r.pool.slice(2)}</tspan>`, strong);
      if (testing(r.pool)) svg += text(14, r.y + 30, "under validation", 'style="font-size:10px"');
      if (!r.items.length) svg += text(LEFT + 8, r.y + 17, "no amplicon");
    });
    return { rows, svg, bottom: y };
  }

  function bar(a, pool, y, X, title) {
    const [x0, x1] = [X(a.lo), X(a.hi)].sort((p, q) => p - q);
    const [i0, i1] = [X(a.il), X(a.ih)].sort((p, q) => p - q);
    const w = Math.max(3, i1 - i0);
    return `<g><title>${title}</title><rect x="${x0 - 3}" y="${y - 3}" width="${x1 - x0 + 6}" height="28" fill="transparent"/>`
      + `<line x1="${x0}" x2="${x1}" y1="${y + 6}" y2="${y + 6}" stroke="var(--gs-mute)" stroke-width="4"/>`
      + (testing(pool) ? `<rect x="${i0}" y="${y}" width="${w}" height="12" rx="2" fill="var(--md-default-bg-color)"/>` : "")
      + `<rect x="${i0}" y="${y}" width="${w}" height="12" rx="2" fill="${color(pool)}"${testing(pool) ? ` fill-opacity=".35" stroke="${color(pool)}" stroke-width="1.5"` : ""}/></g>`;
  }

  function finish(svg, W, bottom, body) {
    svg.setAttribute("viewBox", `0 0 ${W} ${bottom + 24}`);
    svg.setAttribute("height", bottom + 24);
    svg.innerHTML = body;
  }

  function grid(lo, hi, X, y0, bottom, chrom, minGap) {
    const step = [200, 500, 1000, 2000, 5000, 10000].find((s) => Math.abs(X(s) - X(0)) >= minGap) || 10000;
    let s = text(4, bottom + 16, "chr" + Number(chrom.slice(6, 8)));
    for (let p = Math.ceil(lo / step) * step; p < hi; p += step)
      s += `<line x1="${X(p)}" x2="${X(p)}" y1="${y0}" y2="${bottom}" stroke="var(--gs-line)"/>` + text(X(p), bottom + 16, p, 'text-anchor="middle"');
    return s;
  }

  const stroke = (k) => ({
    v: 'stroke="var(--gs-orange)" stroke-width="1.6"',
    c: 'stroke="var(--gs-orange)" stroke-width="1.3" stroke-dasharray="4 3"',
    o: 'stroke="var(--gs-violet)" stroke-width="1.2"',
    r: 'stroke="var(--gs-mute)" stroke-width="1.3" stroke-dasharray="1.5 3"',
  })[k];

  function drawGene(svg, name, d) {
    const W = Math.max(svg.clientWidth, MIN_WIDTH), rev = d.st === "-";
    let lo = Math.min(...d.E.map((e) => e[0]), ...d.A.map((a) => a.lo));
    let hi = Math.max(...d.E.map((e) => e[1]), ...d.A.map((a) => a.hi));
    const pad = (hi - lo) * 0.025;
    lo -= pad; hi += pad;
    const X = (p) => LEFT + (rev ? hi - p : p - lo) / (hi - lo) * (W - LEFT - RIGHT);

    // Spread marker labels at least 15 px apart, keeping their order
    const ms = d.M.map((m) => ({ ...m, x: X(m.g), t: X(m.g) })).sort((a, b) => a.x - b.x);
    for (let k = 0; k < 600; k++) {
      for (let i = 1; i < ms.length; i++) {
        const e = 15 - (ms[i].t - ms[i - 1].t);
        if (e > 0) { ms[i].t += e / 2; ms[i - 1].t -= e / 2; }
      }
      ms.forEach((m) => (m.t = Math.min(W - 8, Math.max(LEFT, m.t))));
    }
    const labelY = 66, geneY = (ms.length ? 96 : 14) + (d.spans ? 24 : 0), top = geneY + 52;
    const label = (a) => `${a.c[0]}–${a.c[1]}`;
    const L = layout(top, W, d.A, (a) => {
      const w = Math.max(label(a).length * 6.1, Math.abs(X(a.hi) - X(a.lo))) / 2 + 4;
      return { a, w, x: Math.min(W - w, Math.max(LEFT + w - 4, (X(a.il) + X(a.ih)) / 2)) };
    });
    let s = grid(lo, hi, X, geneY + 38, L.bottom, d.ch, 95) + L.svg;

    // Gene: exons, or landmarks on top of a pale exon
    const ends = [X(d.gs), X(d.ge)].map((x) => Math.min(W - RIGHT, Math.max(LEFT, x)));
    s += text(4, geneY + 13, name.replace("PF3D7_", ""), strong) + `<line x1="${ends[0]}" x2="${ends[1]}" y1="${geneY + 9}" y2="${geneY + 9}" stroke="var(--gs-mute)" stroke-width="1.5"/>`;
    const box = (p, q, fill, title) => {
      const x = Math.min(X(p), X(q)), w = Math.abs(X(p) - X(q));
      return { x: x + w / 2, w, svg: `<rect x="${x}" y="${geneY}" width="${w}" height="18" rx="2" fill="${fill}"><title>${title}</title></rect>` };
    };
    d.E.forEach((e, i) => {
      const b = box(e[0], e[1], d.D.length ? "var(--gs-line)" : "var(--gs-exon)", `exon ${i + 1}, codons ${e[2]}–${e[3]}`);
      s += b.svg;
      if (d.E.length > 1 && b.w > 12) s += text(b.x, geneY + 13, i + 1, `text-anchor="middle" ${strong}`);
    });
    d.D.forEach(([n, p, q, c0, c1]) => {
      const b = box(p, q, "var(--gs-exon)", `${n}, codons ${c0}–${c1}`);
      s += b.svg + text(b.x, geneY + 13, n + (b.w > 110 ? ` ${c0}–${c1}` : ""), `text-anchor="middle" ${strong}`);
    });
    (d.spans || []).forEach(([n, p, q, c0, c1]) => {
      const x = Math.min(X(p), X(q)), w = Math.abs(X(p) - X(q));
      s += `<rect x="${x}" y="${geneY}" width="${w}" height="${L.bottom - geneY}" fill="var(--gs-vaccine)" fill-opacity=".12"/>`
        + `<rect x="${x}" y="${geneY - 22}" width="${w}" height="18" rx="2" fill="var(--gs-vaccine)"/>`
        + `<text x="${x + w / 2}" y="${geneY - 9}" font-size="11" font-weight="600" text-anchor="middle" fill="var(--gs-on-panel)">${n}, codons ${c0}–${c1}</text>`;
    });
    s += text(4, geneY + 33, "codon");
    let last = -99;
    d.T.forEach(([c, p]) => {
      const x = X(p);
      if (Math.abs(x - last) < 30) return;
      last = x;
      s += `<line x1="${x}" x2="${x}" y1="${geneY + 18}" y2="${geneY + 22}" stroke="var(--gs-mute)"/>` + text(x, geneY + 33, c, 'text-anchor="middle"');
    });

    L.rows.forEach((r) => r.items.forEach(({ a, lane }) => {
      const mk = d.M.filter((m) => reads(a, m)).map((m) => m.l).join(", ");
      s += bar(a, r.pool, r.y + 5 + lane * 32, X, `${a.n}\n${r.pool}\ncodons ${label(a)}${mk ? "\nmarkers: " + mk : ""}`);
    }));
    ms.forEach((m) => {
      s += `<path d="M${m.t} ${labelY + 4} L${m.x} ${geneY - 2} M${m.x} ${top - 6} V${L.bottom}" fill="none" ${stroke(m.k)}><title>${m.l}, ${CLASS[m.k]}${m.n ? ", " + m.n : ""}</title></path>`
        + `<text transform="translate(${m.t + 4} ${labelY}) rotate(-90)" font-size="12" font-weight="600" fill="var(--gs-${{ o: "violet", r: "mute" }[m.k] || "orange"})">${m.l}</text>`;
    });
    L.rows.forEach((r) => r.items.forEach(({ a, lane, x }) => (s += text(x, r.y + 28 + lane * 32, label(a), `text-anchor="middle" style="fill:var(--gs-ink)" ${halo}`))));
    finish(svg, W, L.bottom, s);
  }

  function drawRegion(svg, name, d, k) {
    const [, lo, hi] = d.windows[k], W = Math.max(svg.clientWidth, MIN_WIDTH);
    const X = (p) => LEFT + (Math.min(hi, Math.max(lo, p)) - lo) / (hi - lo) * (W - LEFT - RIGHT);
    const Xgrid = (p) => LEFT + (p - lo) / (hi - lo) * (W - LEFT - RIGHT);
    const amps = d.A.filter((a) => a.hi > lo && a.lo < hi);
    const geneY = k ? 52 : 62;

    // Gene names go in as many lines as they need
    const end = [];
    const genes = d.genes.filter((q) => q[2] > lo && q[1] < hi).map((q) => {
      const x = (X(q[1]) + X(q[2])) / 2, w = (q[0].length + 3) * 3.3 + 3;
      let n = 0;
      while (end[n] > x - w) n++;
      end[n] = x + w;
      return { q, x, n };
    });
    const top = geneY + 34 + end.length * 13;
    const L = layout(top, W, amps, (a) => {
      const w = Math.max(start(a).length * 6.2, X(a.hi) - X(a.lo)) / 2 + 4;
      return { a, w, x: (X(a.lo) + X(a.hi)) / 2 };
    });
    let s = grid(lo, hi, Xgrid, geneY + 20, L.bottom, d.ch, 90) + L.svg;
    d.bands.filter((b) => b[2] > lo && b[1] < hi).forEach(([n, p, q, count]) => {
      const right = X(p) > W * 0.75;
      s += `<rect x="${X(p)}" y="${geneY - 26}" width="${Math.max(3, X(q) - X(p))}" height="${L.bottom - geneY + 26}" fill="var(--gs-violet)" fill-opacity=".25"/>`
        + text(X(p) - (right ? 6 : 0), geneY - 32, n + (count ? ` (${count})` : ""), `text-anchor="${right ? "end" : "start"}" style="font-weight:600;fill:var(--gs-violet)"`);
    });
    s += text(4, geneY + 13, "genes", strong) + `<line x1="${LEFT}" x2="${W - RIGHT}" y1="${geneY + 9}" y2="${geneY + 9}" stroke="var(--gs-mute)"/>`;
    genes.forEach(({ q: [n, p, q, strand, exons] }) => {
      const me = d.own.includes(n);
      s += `<g><title>${n} ${p}–${q}, ${strand === "+" ? "plus" : "minus"} strand</title><rect x="${X(p)}" y="${geneY + 4}" width="${X(q) - X(p)}" height="10" rx="2" fill="${me ? "var(--gs-mute)" : "var(--gs-line)"}" stroke="var(--gs-mute)" stroke-width=".6"/>`
        + exons.filter((e) => e[1] > lo && e[0] < hi).map((e) => `<rect x="${X(e[0])}" y="${geneY}" width="${Math.max(1.5, X(e[1]) - X(e[0]))}" height="18" rx="2" fill="${me ? "var(--gs-ink)" : "var(--gs-mute)"}"/>`).join("") + "</g>";
    });
    L.rows.forEach((r) => r.items.forEach(({ a, lane }) => (s += bar(a, r.pool, r.y + 5 + lane * 32, X, `${a.n}\n${r.pool}\n${a.reason}`))));
    const heal = d.heal.filter((b) => b > lo && b < hi);
    heal.forEach((b) => (s += `<path d="M${X(b)} ${geneY - 14} V${L.bottom}" stroke="var(--gs-orange)" stroke-width="1.4"><title>telomere healing breakpoint ${b}</title></path>`));
    if (heal.length && (k || !d.bands.length)) s += text(X(heal[0]) - 6, geneY - 8, `${heal.length} breakpoints`, 'text-anchor="end" style="font-weight:600;fill:var(--gs-orange)"');
    genes.forEach(({ q, x, n }) => (s += text(x, geneY + 32 + n * 13, `${q[0]} ${q[3] === "+" ? "→" : "←"}`, `text-anchor="middle" ${d.own.includes(q[0]) ? strong : ""} ${halo}`)));
    L.rows.forEach((r) => r.items.forEach(({ a, lane, x }) => (s += text(x, r.y + 28 + lane * 32, start(a), `text-anchor="middle" style="fill:var(--gs-ink)" ${halo}`))));
    finish(svg, W, L.bottom, s);
  }

  function legend(d) {
    const it = REACTIONS.filter((r) => d.A.some((a) => a.p.some((p) => rx(p) === r))).map((r) => `<i style="background:${color(r)}"></i>${r} amplicon`);
    if (d.A.some((a) => a.p.some(testing))) it.push(`<i style="background:color-mix(in srgb, ${color("M1")} 35%, transparent);outline:1.5px solid ${color("M1")}"></i>under validation`);
    it.push('<i style="background:var(--gs-mute);height:5px"></i>primer');
    const line = { v: "2px solid var(--gs-orange)", c: "2px dashed var(--gs-orange)", o: "2px solid var(--gs-violet)", r: "2px dotted var(--gs-mute)" };
    for (const k of "vcor") if ((d.M || []).some((m) => m.k === k)) it.push(`<u style="border-left:${line[k]}"></u>${CLASS[k]}`);
    if (d.heal?.length) it.push(`<u style="border-left:${line.v}"></u>deletion breakpoint healed by a telomere (Pf8)`);
    if (d.bands?.length) it.push(`<i style="background:var(--gs-violet);opacity:.35"></i>${d.heal.length ? "recombination with chr11 or chr5 (Pf8)" : "region usually duplicated"}`);
    return `<div class="gs-key">${it.map((x) => `<span>${x}</span>`).join("")}</div>`;
  }

  const table = (head, rows) => `<thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>`;
  const details = (title, html, cls = "") => `<details><summary>${title}</summary><div class="gs-scroll"><table class="gs-table ${cls}">${html}</table></div></details>`;
  const primers = (a) => [a.p.map((p) => (testing(p) ? p + "*" : p)).join(", "), `<code>${a.f}</code>`, `<code>${a.r}</code>`];
  const PRIMER_HEAD = ["Pools", "Left primer (+)", "Right primer (−)"];
  const svgBox = (label) => `<div class="gs-scroll"><svg role="img" aria-label="${label}"></svg></div>`;
  function draw(svg, fn) {
    let width = 0;
    new ResizeObserver(() => { if (svg.clientWidth !== width) { width = svg.clientWidth; fn(); } }).observe(svg);
    fn();
  }

  document.querySelectorAll(".gs-gene").forEach((el) => {
    const g = el.dataset.gene, d = D.genes[g];
    const yes = (p, m) => (inPool(d.A, p).some((a) => reads(a, m)) ? "yes" : "–");
    el.innerHTML = legend(d) + svgBox(`${g} gene with exons, marker codons and the amplicons of each pool`)
      + (d.M.length ? details(`${g} markers read by each pool`, table(["Marker", "Class", ...POOLS.map((p) => name(p) + (testing(p) ? "*" : ""))], d.M.map((m) => [`<b>${m.l}</b>`, CLASS[m.k] + (m.n ? `<br><small>${m.n}</small>` : ""), ...POOLS.map((p) => yes(p, m))]))) : "")
      + details(`${g} amplicons and primers`, table(["Amplicon", "Codons", ...PRIMER_HEAD], d.A.map((a) => [a.n, `${a.c[0]}–${a.c[1]}`, ...primers(a)])), "gs-wide");
    const svg = el.querySelector("svg");
    draw(svg, () => drawGene(svg, g, d));
  });

  document.querySelectorAll(".gs-region").forEach((el) => {
    const g = el.dataset.region, d = D.regions[g];
    const hit = (a) => d.bands.filter((b) => (d.heal.length ? a.il > b[1] : a.il <= b[2] && a.ih >= b[1])).map((b) => b[0]);
    // The telomere is to the right, so a breakpoint removes every amplicon after it
    const lost = (a) => {
      const healed = d.heal.filter((b) => b < a.il).length;
      return [...hit(a), ...(healed ? [`${healed} of ${d.heal.length} healed breakpoints`] : [])].join(", ") || "none (stays as control)";
    };
    const [head, value] = d.heal.length ? ["Lost in Pf8 deletions", lost] : ["In the duplicated region", (a) => (hit(a).length ? "yes" : "no")];
    el.innerHTML = legend(d) + d.windows.map(([label]) => (label ? `<p><strong>${label}</strong></p>` : "") + svgBox(`${d.title} ${label} with genes, breakpoints and the amplicons of each pool`)).join("")
      + details(`${d.title} amplicons and primers`, table(["Amplicon", "Gene", head, ...PRIMER_HEAD], d.A.map((a) => [a.n, a.gene || "–", value(a), ...primers(a)])), "gs-wide");
    el.querySelectorAll("svg").forEach((svg, k) => draw(svg, () => drawRegion(svg, g, d, k)));
  });

  document.getElementById("gs-chr11").innerHTML = table(["Amplicon", "Gene", ...PRIMER_HEAD], amplicons.filter((a) => a.reason.startsWith("ch11")).map((a) => [a.n, a.gene || "–", ...primers(a)]));

  const cover = (d, pair) => {
    const A = d.A.filter((a) => pair.some((p) => a.p.includes(p)));
    if (!A.length) return "no amplicon";
    if (!d.M?.length) return `${A.length} amplicon${A.length > 1 ? "s" : ""}`;
    const missed = d.M.filter((m) => !A.some((a) => reads(a, m))).map((m) => m.l);
    return !missed.length ? "<b>reads all</b>" : "misses " + (missed.length > 8 ? `${missed.length} of ${d.M.length}` : missed.join(", "));
  };
  const overview = [...document.querySelectorAll(".gs-gene, .gs-region")].map((el) => {
    const { gene, region } = el.dataset, d = gene ? D.genes[gene] : D.regions[region], name = gene || d.title;
    return [`<a href="#${name.toLowerCase()}">${name}</a>`, d.M?.length || "–", ...PAIRS.map((pair) => cover(d, pair))];
  });
  document.getElementById("gs-overview").innerHTML = table(["Gene", "Codons marked", `MAD4HatTeR (${PAIRS[0].map(name).join(" + ")})`, `PfPHAST (${PAIRS[1].map(name).join(" + ")})`, `PfPHAST version 2, under validation (${PAIRS[2].map(name).join(" + ")})`], overview);

  // The page grew after loading, so go back to the gene in the address
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
