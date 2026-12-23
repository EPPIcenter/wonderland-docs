---
description: The targets, primers and resistance codons in each released MAD4HatTeR and PfPHAST primer pool.
---

# Pools and targets

What is in each released primer pool. For how the amplicons fall on each gene, see [Gene schemes](gene-schemes.md). For what changed and when, see [Release notes](release-notes.md).

## Pools

| Pool | Targets | Contents | Previous name | Incompatible in one reaction with |
|:--|:--|:--|:--|:--|
| **D1.1** | 170 | Targets with high heterozygosity and *Plasmodium* spp. identification | v4.1A | – |
| **R1.1** | 82 | Drug and diagnostic resistance, *Plasmodium* spp. identification, immune-related targets | v4.1B | R2.1, R1.2 |
| **R2.1** | 31 | Drug and diagnostic resistance, immune-related targets. Complements R1.1 for missing codons | v4.2 | R1.1, R1.2 |
| **R1.2** | 47 | Drug and diagnostic resistance, *Plasmodium* spp. identification, immune-related targets. Subset of R1.1 to reduce primer dimer and increase sensitivity | v5.5 | R2.1, R1.1 |
| **M1.1** | 41 | Drug and diagnostic resistance, *Plasmodium* spp. identification, csp, and 10 diversity targets. "Minimal" set for prioritary markers and TES classification | – | M2.1, D/R pools |
| **M2.1** | 15 | Drug resistance, csp, and 10 diversity targets. "Minimal" set for prioritary markers and TES classification. Complements M1.1 for missing codons | – | M1.1, D/R pools |
| **M1.addon** | 4 | *P. vivax*, *P. malariae*, *P. ovale* and *P. knowlesi* mitochondrial cytb targets for increased sensitivity in non-Pf detection (recommended to add to M1.1) | – | – |

The letter in a pool's name is its main use (D for diversity, R for resistance, M for PfPHAST). The first number is the reaction it is meant for, and the number after the dot is its version. Pools for reaction 1 may be incompatible with pools for reaction 2.

## Codons of interest by gene

Codons of interest that the recommended combinations cover. This isn't every codon they read: the [target table](#all-targets) has the full ranges. CNV means the amplicons measure copy number.

### Drug resistance

| Gene | Gene ID | MAD4HatTeR (R1.2 + R2.1) | PfPHAST (M1.1 + M2.1) |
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

| Gene | Gene ID | MAD4HatTeR (R1.2 + R2.1) | PfPHAST (M1.1 + M2.1) |
|:--|:--|:--|:--|
| CSP | PF3D7_0304600 | 280–398 | 280–397 |
| Ripr | PF3D7_0323400 | 985 | – |
| CyRPA | PF3D7_0423800 | – | – |
| Rh5 | PF3D7_0424100 | 170, 197, 203, 204 | – |
| P113 | PF3D7_1420700 | – | – |

??? note "Codons of interest in each pool"

    | Gene | Gene ID | R1.1 | R1.2 | R2.1 | M1.1 | M2.1 |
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
    | CSP | PF3D7_0304600 | 280–344, 377–398 | 280–344, 377–398 | 336–397 | 280–344 | 336–397 |
    | Ripr | PF3D7_0323400 | 511, 673, 755, 1039 | – | 985 | – | – |
    | CyRPA | PF3D7_0423800 | 339 | – | – | – | – |
    | Rh5 | PF3D7_0424100 | 147, 221, 269, 350, 354, 357, 362 | – | 170, 197, 203, 204 | – | – |
    | P113 | PF3D7_1420700 | 106, 107, 234 | – | – | – | – |


## All targets

<div id="pool-targets" markdown>

The table needs JavaScript. You can also [open the file](../assets/pools/targets.csv).

</div>

[:material-download: Download all targets (CSV)](../assets/pools/targets.csv){ .md-button download="mad4hatter_pfphast_targets.csv" }

- **Coordinates** are on the reference genome in the chromosome column. Start positions are zero-based.
- **Codons covered** leave out the first and last base of each insert, next to the primers. An asterisk marks a codon that is only partly covered.

<script src="../../assets/pools/targets.js" defer></script>
