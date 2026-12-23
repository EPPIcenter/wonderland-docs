"""Writes BED files for each pool and recommended combination, from targets.csv, every time the site is built."""
import csv
from pathlib import Path

COMBINATIONS = {
    "MAD4HatTeR_D1.1_R1.2_R2.1": ["D1.1", "R1.2", "R2.1"],
    "PfPHAST_M1.1_M2.1": ["M1.1", "M2.1"],
    "PfPHAST_M1.1_M2.1_M1.addon": ["M1.1", "M2.1", "M1.addon"],
    "PfPHAST_v2_under_validation_M1.2_M2.2": ["M1.2", "M2.2"],
}


def on_post_build(config, **kwargs):
    source = Path(config["docs_dir"], "assets/pools/targets.csv")
    out = Path(config["site_dir"], "assets/downloads/bed")
    out.mkdir(parents=True, exist_ok=True)
    with open(source, newline="") as f:
        targets = list(csv.DictReader(f))
    for t in targets:
        t["pools"] = t["pools"].split(";")
    sets = {p: [p] for p in sorted({p for t in targets for p in t["pools"]})} | COMBINATIONS

    # Start positions in targets.csv are already zero-based, as in BED
    for name, pools in sets.items():
        inserts, amplicons, primers = [], [], []
        for t in sorted(targets, key=lambda t: (t["chromosome"], int(t["amplicon_start"]))):
            if not set(pools) & set(t["pools"]):
                continue
            chrom, target = t["chromosome"], t["target"]
            a0, i0, i1, a1 = (t[k] for k in ("amplicon_start", "insert_start", "insert_end", "amplicon_end"))
            inserts.append((chrom, i0, i1, target))
            amplicons.append((chrom, a0, a1, target))
            primers += [(chrom, a0, i0, target + "_F", 0, "+"), (chrom, i1, a1, target + "_R", 0, "-")]
        for kind, rows in (("inserts", inserts), ("amplicons", amplicons), ("primers", primers)):
            text = "".join("\t".join(map(str, r)) + "\n" for r in rows)
            (out / f"{name}.{kind}.bed").write_text(text)
