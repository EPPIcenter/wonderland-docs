# Copy Number Variation

For copy number variation (CNV) estimation after running the MAD4HATTER pipeline, use [copy-number-variation](https://github.com/EPPIcenter/copy-number-variation). This tool is designed for targeted amplicon sequencing of *Plasmodium* and works with MAD4HATTER pipeline outputs.

This tool was designed and validated on MAD4HatTeR and PfPHAST sequencing runs. The method is described in the [MAD4HatTeR paper](https://doi.org/10.1038/s41598-025-94716-5). Targets of interest include genes such as *HRP2*, *HRP3*, *MDR1*, *PM*, and *CRT*.

## What It Provides

The CNV analysis is available as a **Quarto Markdown** (`.qmd`) document. It produces an HTML report with:

- QC plots and control diagnostics  
- Heatmaps of fold changes across samples  
- Fold changes per target group and per gene

## What You Need

- **Pipeline outputs** from MAD4HATTER, including `allele_data.txt` from one or more run directories
- **Sample manifest** with sample metadata such as sample_name, CNVControl, Batch, SuperBatch, and Run

## How to Use

You need to clone the [copy-number-variation](https://github.com/EPPIcenter/copy-number-variation) repository to your computer before you can edit paths and render the report:

```bash
git clone https://github.com/EPPIcenter/copy-number-variation.git
```

1. Set paths to your MAD4HATTER results directory and sample manifest in the Quarto document
2. Change any filters you would like to set
3. Render the document (e.g., in RStudio or via the Quarto extension) to generate the HTML report

For installation, required inputs, and detailed usage, see the [copy-number-variation README](https://github.com/EPPIcenter/copy-number-variation).
