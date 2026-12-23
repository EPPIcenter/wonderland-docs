---
description: To-scale maps of what each MAD4HatTeR and PfPHAST amplicon covers in each gene.
---

# Gene coverage

Which part of each gene the amplicons of each pool cover, drawn to scale on 3D7 coordinates. MAD4HatTeR pools are blue and PfPHAST pools are green. New to the pool names? See [how they work](pools-and-targets.md#how-pool-names-work).

M1.2 and M2.2, in paler green, are [under validation](pools-and-targets.md#pfphast-version-2-under-validation) and not ready to use yet. Tables mark them with an asterisk.

Diversity targets fall in other genes, which are listed in [Diversity targets](diversity-targets.md).

Hover over an amplicon or a marker for details, and scroll sideways if a map is wider than your screen.

<div class="gene-coverage" markdown>

## All genes at a glance

Marker codons that each pair of pools doesn't read.

<div class="gs-scroll"><table class="gs-table" id="gs-overview"></table></div>

## Drug resistance

For the evidence behind each marker, see the WHO [compendium of molecular markers](https://www.who.int/tools/compendium-of-molecular-markers-for-antimalarial-drug-resistance).

### ubp1

PF3D7_0104300, Pf3D7_01_v3:188420–201324, plus strand, 3 coding exons, 3499 codons.

<div class="gs-gene" data-gene="ubp1"></div>

### dhfr

PF3D7_0417200, Pf3D7_04_v3:747897–750065, plus strand, 1 coding exon, 608 codons. The bifunctional dhfr-ts gene. Only the dhfr part, at the start, has amplicons.

<div class="gs-gene" data-gene="dhfr"></div>

### mdr1

PF3D7_0523000, Pf3D7_05_v3:955955–963095, plus strand, 1 coding exon, 1419 codons. Copy number also matters. In Cambodian parasites with extra copies, the duplicated region was about 946,536–967,973, which includes the whole gene ([Parobek et al. 2016](https://doi.org/10.1073/pnas.1608828113), Table S7).

<div class="gs-gene" data-gene="mdr1"></div>

### aat1

PF3D7_0629500, Pf3D7_06_v3:1213102–1217313, minus strand, 2 coding exons, 606 codons.

Changes in this transporter play a role in chloroquine resistance ([Amambua-Ngwa et al. 2023](https://doi.org/10.1038/s41564-023-01377-z)).

<div class="gs-gene" data-gene="aat1"></div>

### crt

PF3D7_0709000, Pf3D7_07_v3:403222–406317, plus strand, 13 coding exons, 424 codons.

<div class="gs-gene" data-gene="crt"></div>

### px1

PF3D7_0720700, Pf3D7_07_v3:889883–899213, plus strand, 4 coding exons, 2166 codons.

Codons 1222, 1701 and 1705 form a haplotype linked to lower susceptibility to lumefantrine and artemisinin in Uganda ([Niaré et al. 2026](https://doi.org/10.1038/s41591-026-04590-5); genetic cross in [Bower-Lepts et al. 2026](https://doi.org/10.64898/2026.05.05.722990), preprint). The map has no lines for them yet. Of the pools here, only M1.2 reads them.

<div class="gs-gene" data-gene="px1"></div>

### dhps

PF3D7_0810800, Pf3D7_08_v3:547896–551057, plus strand, 3 coding exons, 706 codons. 3D7 already carries the resistant G at codon 437.

<div class="gs-gene" data-gene="dhps"></div>

### pph

PF3D7_1012700, Pf3D7_10_v3:485372–491888, plus strand, 3 coding exons, 1438 codons.

<div class="gs-gene" data-gene="pph"></div>

### coronin

PF3D7_1251200, Pf3D7_12_v3:2091731–2094720, plus strand, 3 coding exons, 602 codons.

Mutations here reduced susceptibility to artemisinin in the lab ([Demas et al. 2018](https://doi.org/10.1073/pnas.1812317115)).

<div class="gs-gene" data-gene="coronin"></div>

### fd

PF3D7_1318100, Pf3D7_13_v3:748160–749415, minus strand, 1 coding exon, 194 codons. Ferredoxin.

Part of the genetic background on which k13 mutations are more likely to arise, with arps10, mdr2 and crt ([Miotto et al. 2015](https://doi.org/10.1038/ng.3189)).

<div class="gs-gene" data-gene="fd"></div>

### PF3D7_1322700

Pf3D7_13_v3:958097–959380, minus strand, 1 coding exon, 318 codons.

<div class="gs-gene" data-gene="PF3D7_1322700"></div>

### k13

PF3D7_1343700, Pf3D7_13_v3:1724817–1726997, minus strand, 1 coding exon, 726 codons.

<div class="gs-gene" data-gene="k13"></div>

### exo

PF3D7_1362500, Pf3D7_13_v3:2502730–2505875, plus strand, 2 coding exons, 713 codons. 3′–5′ exonuclease.

E415G is a marker of piperaquine resistance in Cambodia ([Amato et al. 2017](https://doi.org/10.1016/S1473-3099%2816%2930409-1)).

<div class="gs-gene" data-gene="exo"></div>

### mdr2

PF3D7_1447900, Pf3D7_14_v3:1953474–1959147, minus strand, 1 coding exon, 1024 codons.

Part of the same genetic background as [fd](#fd) ([Miotto et al. 2015](https://doi.org/10.1038/ng.3189)).

<div class="gs-gene" data-gene="mdr2"></div>

### arps10

PF3D7_1460900, Pf3D7_14_v3:2480089–2482257, plus strand, 5 coding exons, 268 codons.

Part of the same genetic background as [fd](#fd) ([Miotto et al. 2015](https://doi.org/10.1038/ng.3189)).

<div class="gs-gene" data-gene="arps10"></div>

### Plasmepsins

pm1 to pm4 (PF3D7_1407800 to PF3D7_1408100) sit side by side on chromosome 14. Extra copies of pm2 and pm3 are a marker of piperaquine resistance ([Amato et al. 2017](https://doi.org/10.1016/S1473-3099%2816%2930409-1)). These amplicons measure copy number, so no codons are marked. R1.1 covers all four genes. R1.2, R2.1 and PfPHAST cover only pm2 and pm3.

The shaded region is the one duplicated in Cambodian parasites with extra copies of pm2 and pm3, at about 289,558–298,819 ([Parobek et al. 2016](https://doi.org/10.1073/pnas.1608828113), Table S7). It runs from the end of pm1 to the end of pm3, so the pm1 and pm4 amplicons fall outside it. Breakpoints may differ in other places.

<div class="gs-region" data-region="plasmepsins"></div>

## Immune

### csp

PF3D7_0304600, Pf3D7_03_v3:221112–223145, minus strand, 1 coding exon, 397 codons. The NANP repeats and the Th2R and Th3R epitopes are drawn as landmarks. The shaded region is the part in the RTS,S and R21 vaccines: about 19 NANP repeats and the C-terminal domain. It is numbered 199–387 in 3D7, and 207–395 in papers that use NF54 numbering. *Reference for these positions to come.* RTS,S worked better against parasites that matched the vaccine in the C-terminal region ([Neafsey et al. 2015](https://doi.org/10.1056/NEJMoa1505819)).

<div class="gs-gene" data-gene="csp"></div>

### ripr

PF3D7_0323400, Pf3D7_03_v3:980289–984435, minus strand, 1 coding exon, 1086 codons.

<div class="gs-gene" data-gene="ripr"></div>

### cyrpa

PF3D7_0423800, Pf3D7_04_v3:1075910–1077829, plus strand, 2 coding exons, 362 codons.

<div class="gs-gene" data-gene="cyrpa"></div>

### rh5

PF3D7_0424100, Pf3D7_04_v3:1082005–1084464, minus strand, 2 coding exons, 526 codons.

<div class="gs-gene" data-gene="rh5"></div>

### p113

PF3D7_1420700, Pf3D7_14_v3:857678–863689, plus strand, 2 coding exons, 969 codons.

<div class="gs-gene" data-gene="p113"></div>

## Diagnostic

Parasites that have lost hrp2 and hrp3 can escape rapid diagnostic tests ([Feleke et al. 2021](https://doi.org/10.1038/s41564-021-00962-4)). These genes have no resistance codons, so the orange lines are deletion breakpoints. The telomere is to the right, and a deletion removes everything to the right of its breakpoint. Numbers under each bar are the insert start.

### hrp2

PF3D7_0831800, Pf3D7_08_v3:1373212–1376988, minus strand, 2 exons.

<div class="gs-region" data-region="hrp2"></div>

### hrp3

PF3D7_1372200, Pf3D7_13_v3:2840236–2842840, minus strand, 2 coding exons. [Hathaway et al. 2024](https://doi.org/10.7554/eLife.93534) describe the three patterns of hrp3 loss.

<div class="gs-region" data-region="hrp3"></div>

### Chromosome 11

These amplicons flag the segment that is duplicated onto chromosome 13 in many hrp3 deletions. This is the most common pattern of hrp3 loss, seen mainly in the Americas and Africa ([Hathaway et al. 2024](https://doi.org/10.7554/eLife.93534)).

<div class="gs-scroll"><table class="gs-table gs-wide" id="gs-chr11"></table></div>

</div>

## Notes

- **Codon ranges** count only whole codons, and leave out one base next to each primer.
- **Marker classes** (validated, candidate, potential) come from the WHO [compendium of molecular markers](https://www.who.int/tools/compendium-of-molecular-markers-for-antimalarial-drug-resistance), version 1.0. For crt, dhfr and dhps, many changes are classed as part of a haplotype. Those carry the best class of any haplotype they belong to.
- **Codons of interest** are the other codons listed in [Pools and targets](pools-and-targets.md#codons-of-interest-by-gene). They are labelled with the amino acid in 3D7.
- **Gene models** come from PlasmoDB. The hrp2 and hrp3 models and breakpoints come from [MalariaGEN Pf8](https://malariagen.github.io/parasite-data/pf8/evolution_malaria_control/Figure_HRPDeletion.html) ([Pf8 paper, 2025](https://doi.org/10.12688/wellcomeopenres.24031.1)).
- **Deletion clusters** P2, P3 and P4, named in the target table, are the ones in [Feleke et al. 2021](https://doi.org/10.1038/s41564-021-00962-4).
- **Amplicons and primers** come from the [target table](pools-and-targets.md#all-targets).

<script src="../../assets/pools/load.js" defer></script>
<script src="../../assets/gene-coverage/coverage.js" defer></script>
