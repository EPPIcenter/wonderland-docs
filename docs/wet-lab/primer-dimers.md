---
description: Known primer dimers in the released MAD4HatTeR and PfPHAST pools, and how to keep them low.
---

# Primer dimers

A primer dimer forms when two primers copy each other instead of parasite DNA. Dimers get barcoded and sequenced like any library, so they use up reads. They also use up primers, which costs sensitivity in low-density samples.

## Keeping them low

- **Use the latest pools.** R1.2 was made by removing targets from R1.1 that caused many dimers.
- **Adjust for low density.** Below 100 parasites/µL, the protocol uses 20 cycles and half the primers.
- **Check the pool before you sequence.** Dimers show as a peak at about 200 bp, and the library at about 400 bp. Dimers should be under 5% of the final pool.
- **Purify from a gel** if they are over 5% and the library is under 20 nM. The [protocol](protocols.md) has the full table.
- **Test new bead lots** with the [magnetic bead QC](bead-qc.md).

## Known dimers in the released pools

We looked for dimers in libraries that were mostly dimers. The last column is the average share of **all** reads in those libraries, so it shows the worst case and not a normal sample.

| Primers | Pools | Share of all reads |
|:--|:--|:--|
| csp `0221484` forward with plasmepsin 2 `0294537` reverse | M1.1, R1.1, R1.2 | 83% in PfPHAST, 1% to 68% in MAD4HatTeR |
| mdr2 `1956088` forward with k13 `1726755` reverse | R1.1 only | 53%. Not possible in R1.2, which leaves out one of the targets |
| Diversity target `0412833` reverse, on the adapter sequence | D1.1 | 2% to 29% |
| dhfr `0748617` forward with dhfr `0748406` reverse | R2.1 with R1.1 or R1.2 | Under 1% to 21% |
| Upstream of hrp2, `1370846` forward with `1370632` reverse | R2.1 with R1.1 or R1.2 | Under 1% to 21% |

- **The main dimer changes between sets of samples**, even with the same pools. That is why the ranges are wide.
- **The last two form after the two reactions are mixed.** The targets overlap, so their primers can pair. It may help to do the bead clean-up straight after mixing.
- **The numbers** are the insert start of each target. Search for them in [All targets](../panels/pools-and-targets.md#all-targets).

These are unpublished results from 85 libraries: 11 with PfPHAST, 57 with D1.1, R1.2 and R2.1, and 17 with D1.1, R1.1 and R2.1.
