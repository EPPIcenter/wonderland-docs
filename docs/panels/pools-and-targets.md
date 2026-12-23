---
description: The targets, primers and resistance codons in each MAD4HatTeR and PfPHAST primer pool.
---

# Pools and targets

## How pool names work

<div class="pool-name">
  <div class="pool-name__part"><b>R</b><strong>Main use</strong><span>D: diversity<br>R: resistance<br>M: PfPHAST, the minimal panel</span></div>
  <div class="pool-name__part"><b>1</b><strong>Reaction</strong><span>1: first reaction<br>2: second reaction, run separately</span></div>
  <div class="pool-name__part"><b>.2</b><strong>Version</strong><span>Higher is newer.<br>R1.2 replaces R1.1</span></div>
</div>

So **R1**.2 is the second version of the resistance pool for reaction 1. A name with no version, such as **R1**, means the latest released one.

??? question "What are v4.1A, v4.1B, v4.2 and v5.5?"
    Those are the legacy names of the same pools, from before we renamed them in January 2025. The primers didn't change. You may still see the old names in papers, on tubes and in older pipeline runs.

    | Legacy name | Also written | Name now |
    |:--|:--|:--|
    | v4.1A | 1A | **D1**.1 |
    | v4.1B | 1B | **R1**.1 |
    | v4.2 | 2 | **R2**.1 |
    | v5.5 | 5 | **R1**.2 |

    **M1**.1, **M2**.1 and **M1**.addon have no legacy name.

## Recommended combinations

Use the latest released version of each pool.

| Panel | Reaction 1 | Reaction 2 |
|:--|:--|:--|
| **MAD4HatTeR** | **D1** + **R1** (now **D1**.1 + **R1**.2) | **R2** (now **R2**.1) |
| **PfPHAST** | **M1** (now **M1**.1) | **M2** (now **M2**.1) |

For PfPHAST, adding M1.addon to M1.1 is recommended for more sensitive detection of species other than *P. falciparum*.

**M1**.2 and **M2**.2 are coming, but they are still [under validation](#pfphast-version-2-under-validation).

To buy the released pools, see [Ordering](../wet-lab/ordering.md).

To see what the amplicons cover in each gene, go to [Gene coverage](gene-coverage.md). For what changed in each version, see the [Release notes](release-notes.md).

## Pools

| Pool | Targets | Contents | Legacy name | Incompatible in one reaction with |
|:--|:--|:--|:--|:--|
| **D1**.1 | 170 | Targets with high heterozygosity and *Plasmodium* spp. identification | v4.1A | – |
| **R1**.1 | 82 | Drug and diagnostic resistance, *Plasmodium* spp. identification, immune-related targets | v4.1B | R2.1, R1.2 |
| **R2**.1 | 31 | Drug and diagnostic resistance, immune-related targets. Complements R1.1 for missing codons | v4.2 | R1.1, R1.2 |
| **R1**.2 | 47 | Drug and diagnostic resistance, *Plasmodium* spp. identification, immune-related targets. Subset of R1.1 to reduce [primer dimers](../wet-lab/primer-dimers.md) and increase sensitivity | v5.5 | R2.1, R1.1 |
| **M1**.1 | 41 | Drug and diagnostic resistance, *Plasmodium* spp. identification, csp, and 10 diversity targets. "Minimal" set for prioritary markers and TES classification | – | M2.1, D/R pools |
| **M2**.1 | 15 | Drug resistance, csp, and 10 diversity targets. "Minimal" set for prioritary markers and TES classification. Complements M1.1 for missing codons | – | M1.1, D/R pools |
| **M1**.addon | 4 | *P. vivax*, *P. malariae*, *P. ovale* and *P. knowlesi* mitochondrial cytb targets for increased sensitivity in non-Pf detection (recommended to add to M1.1) | – | – |

## PfPHAST version 2 (under validation)

!!! warning "Not ready to use yet"
    **M1**.2 and **M2**.2 are the next version of PfPHAST. The primers are designed, but the pools still have to be validated in the lab. Targets may still change. Until they are released, use **M1**.1 and **M2**.1.

The main reason for the new version is to cover more of the resistance markers in the WHO [compendium](https://www.who.int/tools/compendium-of-molecular-markers-for-antimalarial-drug-resistance).

| Pool | Targets | Replaces |
|:--|:--|:--|
| **M1**.2 | 50, including 6 in the [Ugandan add-on](#ugandan-add-on) | **M1**.1 (41 targets) |
| **M2**.2 | 21 | **M2**.1 (15 targets) |

**New codons compared with M1.1 and M2.1**

| Gene | M1<span class="v">.2</span> | M1<span class="v">.2</span>, Ugandan add-on | M2<span class="v">.2</span> |
|:--|:--|:--|:--|
| crt | 160, 326, 367, 371 | – | 144, 145, 218, 220, 271, 343, 350, 352, 353, 356 |
| k13 | – | – | 252, 413, 724 |
| mdr1 | 1034, 1042 | – | – |
| px1 | – | 1222, 1701, 1705 | – |

- **Removed:** one coronin target, `Pf3D7_12_v3-2092682-2092852`. M1.2 still covers codons 50, 100 and 107.
- **Not changed:** the 20 diversity targets, csp, hrp2 and hrp3, and the species targets. M1.addon also stays the same.
- **As with version 1,** M1 and M2 go in separate reactions.

### Ugandan add-on

Six targets of M1.2 come in a separate tube, called the Ugandan add-on. It was made at the request of the Infectious Diseases Research Collaboration (IDRC) in Uganda, to follow more markers there. They include px1 codons 1222, 1701 and 1705, a haplotype linked to lower susceptibility to lumefantrine and artemisinin in Uganda ([Niaré et al. 2026](https://doi.org/10.1038/s41591-026-04590-5)). It is added to reaction 1 with the rest of M1.2, and isn't a reaction of its own.

| Target | Gene | Codons covered |
|:--|:--|:--|
| `Pf3D7_05_v3-0959211-0959413` | mdr1 | 442–508\*, including 500. Already in M1.1 |
| `Pf3D7_07_v3-0403109-0403301` | crt | 1–27\* |
| `Pf3D7_07_v3-0893314-0893467` | px1 | 369\*–419 |
| `Pf3D7_07_v3-0895789-0895973` | px1 | 1194\*–1255\*, including 1222 |
| `Pf3D7_07_v3-0897158-0897345` | px1 | 1651–1712\*, including 1701 and 1705 |
| `Pf3D7_13_v3-1725915-1726094` | k13 | 302\*–361\*. Already in R2.1 |

\* Codon partly covered.

### Primers

??? note "Extra primers for two crt targets"
    These two targets have a second forward primer, for parasites with a SNP where the first one binds. The reverse primer is the same.

    | Target | SNP | Second forward primer |
    |:--|:--|:--|
    | `Pf3D7_07_v3-0404036-0404273` (M1.2) | Pf3D7_07_v3:404018 C/A | `CTTCATAGGTATTACAAGAACTACTGGA` |
    | `Pf3D7_07_v3-0405549-0405743` (M2.2) | Pf3D7_07_v3:405527 G/T | `TCATTTTCTATTCTTTTTATAGATTATCGACAA` |

To see the primers, choose M1.2 or M2.2 in [All targets](#all-targets), or get the [BED files](downloads.md#pfphast-version-2-under-validation). The maps in [Gene coverage](gene-coverage.md) show them too.

## Codons of interest by gene

Codons of interest that the recommended combinations cover. This isn't every codon they read: the [target table](#all-targets) has the full ranges. CNV means the amplicons measure copy number.

### Drug resistance

For what each mutation means and how strong the evidence is, see the WHO [compendium of molecular markers](https://www.who.int/tools/compendium-of-molecular-markers-for-antimalarial-drug-resistance).

| Gene | Gene ID | MAD4HatTeR (R1<span class="v">.2</span> + R2<span class="v">.1</span>) | PfPHAST (M1<span class="v">.1</span> + M2<span class="v">.1</span>) |
|:--|:--|:--|:--|
| ubp-1 | PF3D7_0104300 | 1525 | – |
| dhfr-ts | PF3D7_0417200 | 16, 51, 59, 108, 164, 185 | 16, 51, 59, 108, 164 |
| mdr1 | PF3D7_0523000 | 86, 184, 186, 371, 1034, 1042, 1246 (and CNV) | 86, 184, 186, 500, 1246 (and CNV) |
| aat1 | PF3D7_0629500 | – | – |
| crt | PF3D7_0709000 | 72, 73, 74, 75, 76, 93, 97, 145, 218, 220, 343, 350, 353, 356 | 72–76, 93, 97 |
| px1 | PF3D7_0720700 | 1484 | – |
| dhps | PF3D7_0810800 | 431, 436, 437, 540, 581, 613 | 431, 436, 437, 540, 581, 613 |
| pph | PF3D7_1012700 | – | – |
| coronin | PF3D7_1251200 | 50, 100, 107 | 50, 100, 107 |
| fd | PF3D7_1318100 | 193 | – |
| PF3D7_1322700 | PF3D7_1322700 | 236 | – |
| k13\* | PF3D7_1343700 | 441, 446, 449, 458, 469, 476, 481, 493, 515, 527, 537, 538, 539, 543, 553, 561, 568, 574, 580, 622, 675 | 441, 446, 449, 458, 469, 476, 481, 493, 515, 527, 537, 538, 539, 543, 553, 561, 568, 574, 580, 622, 675 |
| exo | PF3D7_1362500 | 415 | – |
| mdr2 | PF3D7_1447900 | 463, 484, 515 | – |
| arps10 | PF3D7_1460900 | 127, 128 | – |
| plasmepsin II | PF3D7_1408000 | CNV | CNV |
| plasmepsin III | PF3D7_1408100 | CNV | CNV |

\* k13 codons classified as validated or candidate by the WHO as of February 2025.

### Immune

| Gene | Gene ID | MAD4HatTeR (R1<span class="v">.2</span> + R2<span class="v">.1</span>) | PfPHAST (M1<span class="v">.1</span> + M2<span class="v">.1</span>) |
|:--|:--|:--|:--|
| CSP | PF3D7_0304600 | 281–397 | 281–396 |
| Ripr | PF3D7_0323400 | 985 | – |
| CyRPA | PF3D7_0423800 | – | – |
| Rh5 | PF3D7_0424100 | 147, 170, 197, 203 | – |
| P113 | PF3D7_1420700 | – | – |

??? note "Codons of interest in each pool"

    | Gene | Gene ID | R1<span class="v">.1</span> | R1<span class="v">.2</span> | R2<span class="v">.1</span> | M1<span class="v">.1</span> | M2<span class="v">.1</span> |
    |:--|:--|:--|:--|:--|:--|:--|
    | ubp-1 | PF3D7_0104300 | 1525 | 1525 | – | – | – |
    | dhfr-ts | PF3D7_0417200 | 16, 51, 59, 108, 164 | 16, 51, 59, 108, 164 | 185 | 16, 51, 59, 108, 164 | – |
    | mdr1 | PF3D7_0523000 | 86, 184, 186, 371, 1034, 1042, 1246 | 86, 184, 186, 371, 1034, 1042, 1246 | – | 86, 184, 186, 500, 1246 | – |
    | aat1 | PF3D7_0629500 | 135, 162, 185, 230, 238, 380 | – | – | – | – |
    | crt | PF3D7_0709000 | 72, 73, 74, 75, 76, 93, 145, 218, 220, 271, 326, 356 | 72, 73, 74, 75, 76, 93, 145, 218, 220, 356 | 72–76, 93, 97, 343, 350, 353 | 72–76, 93, 97 | – |
    | px1 | PF3D7_0720700 | 1484 | 1484 | – | – | – |
    | dhps | PF3D7_0810800 | 431, 436, 437, 540, 581 | 431, 436, 437, 540, 581 | 581, 613 | 431, 436, 437, 540, 581 | 581, 613 |
    | pph | PF3D7_1012700 | 1157 | – | – | – | – |
    | coronin | PF3D7_1251200 | 50, 100, 107 | 50, 100, 107 | 100, 107 | 50, 100, 107 | 100, 107 |
    | fd | PF3D7_1318100 | 193 | 193 | – | – | – |
    | PF3D7_1322700 | PF3D7_1322700 | 236 | 236 | – | – | – |
    | k13\* | PF3D7_1343700 | 441, 446, 449, 458, 469, 476, 481, 493, 527, 537, 538, 539, 543, 553, 561, 568, 574, 580, 622, 675 | 441, 446, 449, 458, 469, 476, 481, 493, 527, 537, 538, 539, 543, 553, 561, 568, 574, 580, 622, 675 | 469, 476, 481, 493, 515, 527, 561, 568, 574, 580 | 441, 446, 449, 458, 469, 476, 481, 493, 527, 537, 538, 539, 543, 553, 561, 568, 574, 580, 675 | 458, 469, 476, 481, 493, 515, 622 |
    | exo | PF3D7_1362500 | 415 | 415 | – | – | – |
    | mdr2 | PF3D7_1447900 | 463, 484, 515 | 463, 484, 515 | – | – | – |
    | arps10 | PF3D7_1460900 | 127, 128 | 127, 128 | – | – | – |
    | plasmepsin II | PF3D7_1408000 | CNV | CNV | – | CNV | – |
    | plasmepsin III | PF3D7_1408100 | CNV | CNV | – | CNV | – |
    | CSP | PF3D7_0304600 | 281–343, 378–397 | 281–343, 378–397 | 337–396 | 281–343 | 337–396 |
    | Ripr | PF3D7_0323400 | 511, 673, 755, 1039 | – | 985 | – | – |
    | CyRPA | PF3D7_0423800 | 339 | – | – | – | – |
    | Rh5 | PF3D7_0424100 | 147, 221, 269, 350, 354, 357, 362 | – | 147, 170, 197, 203 | – | – |
    | P113 | PF3D7_1420700 | 106, 107, 234 | – | – | – | – |


## All targets

<div id="pool-targets" markdown>

The table needs JavaScript. You can also [open the file](../assets/pools/targets.csv).

</div>

[:material-download: Download all targets (CSV)](../assets/pools/targets.csv){ .md-button download="mad4hatter_pfphast_targets.csv" }

- **Coordinates** are on the reference genome in the chromosome column. Start positions are zero-based.
- **Codons covered** leave out the first and last base of each insert, next to the primers. An asterisk marks a codon that is only partly covered.

<script src="../../assets/pools/load.js" defer></script>
<script src="../../assets/pools/targets.js" defer></script>
