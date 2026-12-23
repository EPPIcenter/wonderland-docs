---
description: Common questions and problems in the lab, and what to do.
---

# FAQ and troubleshooting

Short answers to common lab questions. The details are in the [protocol](protocols.md).

??? question "My libraries are mostly primer dimers. What can I do?"
    Low parasite density and extra PCR cycles both increase dimers. Clean up the pool as the protocol recommends, and purify from a gel if dimers are over 5% and the library is under 20 nM. See [Primer dimers](primer-dimers.md).

??? question "My negative control has a peak. Is it contaminated?"
    A peak at about 200 bp is normal: those are primer dimers. A peak at about 400 bp means there is library in the negative control, so look for contamination before you sequence.

??? question "How many PCR cycles should I use?"
    In the multiplexed PCR, use 15 cycles from 100 parasites/µL, and 20 cycles with half the primers below that. The indexing PCR is always 15 cycles.

??? question "Can I put all the primer pools in one reaction?"
    No. Pools for reaction 1 and reaction 2 have overlapping targets, so they need separate PCRs. You mix the two reactions afterwards. See [how pool names work](../panels/pools-and-targets.md#how-pool-names-work).

??? question "Where can I stop and continue another day?"
    At the safe stopping points marked in the protocol, such as after the first bead clean-up or after the indexing PCR. Store at -20 °C.

??? question "Some targets have few reads in every sample. Is that a problem?"
    Often not. Longer amplicons get fewer reads. Compare with your positive control: if the target is also low there, it's the target and not your sample.

??? question "My yield dropped with a new batch of beads."
    Test the new lot against one that worked, with the [magnetic bead QC](bead-qc.md).

**Didn't find your question?** [Ask on GitHub](https://github.com/EPPIcenter/wonderland-docs/issues/new).
