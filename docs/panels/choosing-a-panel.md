---
description: How to choose between PfPHAST and MAD4HatTeR.
---

# Choosing a panel

**Choose PfPHAST for routine surveillance and efficacy studies. Choose MAD4HatTeR if you need to know how infections are related, or want more markers.**

The lab workflow and the pipeline are the same for both, so you can start with one and change later.

## Start from your question

| You want to know | Use |
|:--|:--|
| Which drug resistance markers are circulating? | PfPHAST |
| Are there hrp2 or hrp3 deletions? | PfPHAST |
| Is this a recrudescence or a new infection? | PfPHAST, with [Aster](https://doi.org/10.1128/aac.01411-25) to classify each recurrence |
| How are infections related, and which ones are imported? | MAD4HatTeR |
| How diverse are the parasites, and how is that changing? | MAD4HatTeR |
| What is happening in less established resistance genes, or in vaccine targets other than csp? | MAD4HatTeR |

**Using a panel from another tool, such as AMPLseq?** You can still analyse the data with our pipeline. Some of these panels are [already set up](../execution.md#pre-configured-pools), and you can add others as [bespoke panels](../custom-pools.md).

## Side by side

| | PfPHAST | MAD4HatTeR |
|:--|:--|:--|
| **Pools** | M1 and M2 | D1 + R1, and R2 |
| **Targets** | 56 | 243 |
| **Diversity targets** | 20 | [165](diversity-targets.md) |
| **Drug resistance** | k13, crt, dhfr, dhps, mdr1, coronin, plasmepsins 2 and 3 | The same genes, with more crt, dhfr and mdr1 codons, and seven more genes |
| **hrp2 and hrp3 deletions** | Yes | Yes |
| **csp C-terminal region** | Yes | Yes |
| **Other *Plasmodium* species** | Yes, with an optional add-on for more sensitivity | Yes |
| **Samples in a 25-million-read run**, at 500 reads per target | About 884 | About 204 |
| **Cost per sample**\* | About US$16 | About US$19 |

\* From DNA extraction to data, in Kampala, with global health pricing and 1,536 samples in one NextSeq 2000 P1 run.

The target counts, sample numbers and costs come from the [PfPHAST preprint](https://doi.org/10.64898/2026.09.26.754026). To compare codon by codon, see [Gene coverage](gene-coverage.md).

## Good to know

- **A new version of PfPHAST is coming.** It adds more crt, k13 and mdr1 codons, plus px1 in the Ugandan add-on, and is [under validation](pools-and-targets.md#pfphast-version-2-under-validation). This page describes the current version.
- **You can run part of MAD4HatTeR.** Use D1 alone if you only need diversity. If you can only run one reaction, use D1 + R1.
- **Low-density samples are harder.** The preprint didn't test PfPHAST below 100 parasites/µL. In both panels, alleles below 10% of a sample are easier to miss at 100 parasites/µL.
- **Copy number and deletions** with PfPHAST are still being evaluated. MAD4HatTeR was [tested for both](https://doi.org/10.1038/s41598-025-94716-5).

Ready? See the [recommended pools](pools-and-targets.md#recommended-combinations), then [how to order](../wet-lab/ordering.md).
