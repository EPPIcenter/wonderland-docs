# Population-level Drug Resistance

For population-level estimates of drug resistance marker prevalence and frequency, use [nf-core/plasmodiumdrugres](https://github.com/nf-core/plasmodiumdrugres). This is an nf-core pipeline. It estimates population allele frequencies and prevalences at both single-locus and multi-locus levels.

MAD4HATTER already outputs amino acids for genes of interest. See [Resistance Marker Module Outputs](pipeline-outputs.md#resistance-marker-module-outputs) for those files.

This pipeline runs from microhaplotypes. Microhaplotypes are a standardised way to input data, so the calls can come from MAD4HATTER or from another source. Starting from microhaplotypes also lets you translate additional markers that were missing from the MAD4HATTER marker-of-interest list at the time of the original run, without going back and re-running MAD4HATTER. The pipeline can also run from a [PMO (Portable Microhaplotype Object)](https://plasmogenepi.github.io/PMO_Docs/) file ([Hathaway & Murie et al. 2025](https://doi.org/10.64898/2025.12.10.693568)).

Because these estimates are at the population level, filter out samples that did not pass QC, combine multiple sequencing runs if needed, and keep one set of microhaplotypes per specimen. If you run from PMO, the pipeline can collapse multiple sequencing libraries per specimen, for example when you have replicate sequencing runs from one specimen and want to combine the outputs or pick the library with the highest coverage. You can also run multiple populations in parallel, splitting by metadata.

To prepare the loci of interest and marker group files used as pipeline inputs, use the [Malaria Marker Selector](https://kmurie.shinyapps.io/malaria-marker-select/) app.

## What It Provides

The pipeline produces standardized summary tables with:

- Single-locus prevalence and frequency estimates (`sl_summary.tsv`)
- Multi-locus frequency estimates (`ml_summary.tsv`)
- Full tool-specific outputs under `raw_summaries/`

## What You Need

- **Microhaplotype calls**, as a PMO file or as an allele table plus panel information
- **Loci of interest BED file**, which you can create with the [Malaria Marker Selector](https://kmurie.shinyapps.io/malaria-marker-select/)
- **Loci groups file** (optional), for multi-locus estimates; this can also be downloaded from the app
- **Population assignment** (optional), to estimate prevalence and frequency separately for each population

## How to Use

1. Open the [Malaria Marker Selector](https://kmurie.shinyapps.io/malaria-marker-select/) and filter or select the markers you want to analyse
2. Download the loci of interest BED file, and create marker groups if you need multi-locus estimates
3. Run the pipeline with your microhaplotype data and the files from the app

```bash
nextflow run nf-core/plasmodiumdrugres \
  -profile docker \
  --allele_table allele_table.tsv \
  --panel_info_bed panel_info.bed \
  --loci_of_interest_bed loci_of_interest.bed \
  --loci_groups loci_groups.tsv \
  --outdir ./results
```

For installation, required inputs, and detailed usage, see the [nf-core/plasmodiumdrugres documentation](https://nf-co.re/plasmodiumdrugres).
