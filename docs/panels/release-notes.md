---
description: What changed in each release of the MAD4HatTeR and PfPHAST pools.
---

# Release notes

What changed in each release of the [pools and targets](pools-and-targets.md).

## 23rd December 2026

- Pool composition, primers and coordinates have not changed. This release corrects annotations only

**General information**

- Descriptions of R2.1 and M2.1 corrected: these pools do not contain Plasmodium spp. identification targets

**Drug Resistance and Immune targets**

- Gene ID for CSP corrected to PF3D7_0304600
- crt: codons 271 and 326 removed from R1.2 and from R1.2+R2.1 (they are only covered by R1.1). Codons 97 and 353 added to R1.2+R2.1

**MADHatTeR Pools content and PfPHAST Pools content**

- insert_length and amplicon_length corrected for all targets (previous values were 1 base short)
- Aminoacid ranges recalculated leaving out the first and last base of each insert, next to the primers. Codons that are only partially covered are marked with \*. Insert and amplicon coordinates still include these bases

**MADHatTeR Pools content**

- Gene ID for k13 target Pf3D7_13_v3-1726206-1726375 corrected to PF3D7_1343700
- Gene name for Pf3D7_07_v3-0896645-0896816 updated to px1 (formerly pib7)
- Errors in aminoacid ranges corrected, mainly ubp-1 (Pf3D7_01_v3-0194763-0194942, now 1499\*-1558\*) and aat1 (Pf3D7_06_v3-1215515-1215727, now 94-163)

**PfPHAST Pools content**

- Category of hrp2 deletion targets Pf3D7_08_v3-1378023-1378202 and Pf3D7_08_v3-1382263-1382472 corrected from Resistance to Diagnostic
- Reason to include and aminoacid range added for the mdr1 500 target and five k13 targets

## 1st October 2026

**px1**

- Gene name for PF3D7_0720700 was updated to px1 (formerly pib7)

## 31st March 2026

**Target names**

- Target names updated to conform with current convention as per bioinformatic pipeline documentation
- Old names (with panel appended to name) are kept in old name column

## 16th February 2025

**MADHito Pools content**

- Tab created with pools content for compact panel. Name to be changed in the near future.

**Drug Resistance and Immune targets**

- Columns for MADHito and currently recommended MADHatTeR composition added

## 28th Jan 2025

**Citing and further information**

- A preprint describing the performance of this panel has been published:
- <https://www.biorxiv.org/content/10.1101/2024.08.22.609145v3>

**General information**

- Pools have been renamed to allow for consistency and future versions. The current nomenclature will be followed:
- The main use case is denoted with a letter, the intended reaction (for incompatible pools) with a number, followed by versions of those pools indicated by another number after a period
- Pools v5.3 and v5.4 will remained unchanged they have never been used and we anticipate no usage in the future
- The current pools will be renamed as follows:

| Pool | Previous name | Use case | Intended reaction number* | Version |
|:--|:--|:--|:--|:--|
| D1.1 | v4.1A | Diversity (D) | 1 | 1 |
| R1.1 | v4.1B | Resistance (R) | 1 | 1 |
| R2.1 | v4.2 | Resistance (R) | 2 | 1 |
| R1.2 | v5.5 | Resistance (R) | 1 | 2 |

- \* Pools intended for reaction 1 may be incompatible with pools intended for reaction 2

**Pools content**

- Note that the target names will change in the near future to better reflect primer pool composition
- insert_start and amplicon_start have now been changed to provide zero-based coordinated for the insert and amplicon, respectively

**Drug Resistance and Immune targets**

- A typo in SNPs covered in mdr1 has been corrected (SNPs 1034, 1042 and 1246 were incorrect in a previous version)
