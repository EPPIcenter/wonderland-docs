---
description: Where the MAD4HatTeR and PfPHAST diversity targets are, the genes they fall in, and their heterozygosity.
---

# Diversity targets

These 165 targets in D1 were chosen because they vary a lot between parasites, not because of the genes they are in. PfPHAST uses 20 of them, split between M1 and M2.

## Where they are

Each line is one target. Darker lines vary more in Africa. Hover over a line for its gene and heterozygosity.

<div id="diversity-map" class="dv"></div>

## Genes and heterozygosity

Expected heterozygosity is the chance that two parasites picked at random carry different alleles. The closer to 1, the more useful the target is for telling parasites apart. Select a column heading to sort. Pools with an asterisk are [under validation](pools-and-targets.md#pfphast-version-2-under-validation).

<div id="diversity-table" class="dv" markdown>

The table needs JavaScript. You can also [open the file](../assets/pools/diversity.csv).

</div>

[:material-download: Download this table (CSV)](../assets/pools/diversity.csv){ .md-button download="diversity_targets.csv" }

## Where the numbers come from

- **Heterozygosity, and SNPs and indels:** Supplementary Table 3 of the [MAD4HatTeR paper](https://doi.org/10.1038/s41598-025-94716-5), from public whole-genome sequences up to July 2024.
- **PfPHAST minimum:** Supplementary Table 2 of the [PfPHAST preprint](https://doi.org/10.64898/2026.09.26.754026). It is the lowest value among Ghana, Kenya, Mali, Mozambique and Tanzania, from public sequences up to November 2023. The 20 targets were picked by this value, so it can differ from the other columns.
- **Genes:** PlasmoDB release 68, by the position of each insert in 3D7.

Both papers are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). We added the genes and the current target names.

<script src="../../assets/pools/load.js" defer></script>
<script src="../../assets/pools/diversity.js" defer></script>
