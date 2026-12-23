---
description: How to check a new lot of magnetic beads before using it on samples.
---

# Magnetic bead QC

!!! warning "Draft"
    This protocol puts together steps from our library protocol and published bead guides. It hasn't been tested in our lab yet.

[:material-download: Download as PDF](../assets/downloads/magnetic-bead-qc.pdf){ .md-button .no-print download }

**Do this** when you open a new lot or change brand, when beads may have been frozen or left warm, or when yields drop or dimers increase without another reason.

## Why it matters

The amount of beads you add sets which DNA sizes you keep. In our protocol you want to keep the library, at about 400 bp once indexed, and lose the primer dimers, at about 200 bp once indexed. If a lot behaves differently, you lose library or keep dimers.

## What you need

- The new lot, and a lot that you know works
- DNA ladder with bands from 100 to 500 bp, every 50 or 100 bp
- TE buffer and fresh 80% ethanol
- Magnetic stand
- Bioanalyzer or TapeStation. A 2.5% agarose gel also works, but only by eye
- Qubit or similar

## Steps

1. Leave both lots at room temperature for 30 minutes. Vortex until the colour is even.
2. Dilute the ladder in TE to 10 ng/µL. You need 20 µL for each tube, and 20 µL to keep as the input.
3. Set up two tubes for each lot and ratio, eight in total. Add 20 µL of diluted ladder to each, then the beads:

    | Ratio | Beads | Used in the protocol for |
    |:--|:--|:--|
    | 1.3X | 26 µL | Clean-ups after the multiplexed PCR and digestion |
    | 1X | 20 µL | Clean-up of the final pool |

4. Vortex and spin briefly, without pelleting the beads. Wait 5 minutes at room temperature.
5. Place on the magnet for 3 minutes, or until clear. Remove the liquid.
6. Wash twice with 180 µL of 80% ethanol, on the magnet.
7. Remove all the ethanol. Dry for about 5 minutes, until the beads look matte. Don't let them crack.
8. Add 20 µL of TE off the magnet and mix well. Wait 2 minutes, then place on the magnet for 3 minutes.
9. Move the clear liquid to a new tube. Measure it and the input with Qubit, then run them all.

## Reading the result

Compare the two lots at the same ratio. **The new lot passes if:**

- the 400 bp band is within 10% of the lot you trust, at both ratios
- the 100 bp band is gone at 1X
- the size where bands start to disappear is the same in both lots

The 10% limit is a starting point. Change it once you know how much your own replicates vary.

As a guide, this is what one manufacturer reports for its beads at 1X. Yours can differ.

| Size | 100 bp | 150 bp | 200 bp | 250 bp | 300 bp | 400 bp |
|:--|:--|:--|:--|:--|:--|:--|
| **Recovered at 1X** | 0% | 13% | 59% | 91% | 95% | 95% |

At 1X, more than half of the 200 bp DNA stays. That is why a 1X clean-up may not be enough for a pool with many dimers, and the protocol then asks for gel purification.

## If the new lot fails

1. Repeat with fresh ethanol, well-mixed beads and room-temperature reagents.
2. If it fails again in the same way, don't use the lot on samples. Contact the supplier with the lot number and your result.

## Record

| | Trusted lot | New lot |
|:--|:--|:--|
| **Lot number and expiry date** | | |
| **Input, ng** | | |
| **Recovered at 1.3X, ng** | | |
| **Recovered at 1X, ng** | | |
| **400 bp recovered at 1.3X, %** | | |
| **400 bp recovered at 1X, %** | | |
| **100 bp band at 1X, yes or no** | | |
| **Pass or fail, date and initials** | | |

## Sources

- Clean-up steps, ratios and fragment sizes: [MAD4HatTeR and PfPHAST protocol, version 5](../assets/downloads/mad4hatter-pfphast-sop-v5.pdf)
- Recovery at 1X, storage and drying: [NucleoMag NGS Clean-up and Size Select manual](https://www.takarabio.com/documents/User%20Manual/NucleoMag%20NGS%20Clean/NucleoMag%20NGS%20Clean-up%20and%20Size%20Select%20User%20Manual.pdf)
- Checking each lot by the sizes it keeps: [Current Protocols in Human Genetics 2015](https://doi.org/10.1002/0471142905.hg1114s84)
