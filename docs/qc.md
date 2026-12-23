# Quality Control

!!! warning "Stop here before you analyse your data"
    A finished pipeline run doesn't mean the data are good. Check them here first, and only then use the allele calls for downstream analysis.

Before you move on, make sure that:

- **Controls** look as expected: positive controls show the right alleles, and negative controls have very few reads
- **Samples** have enough reads across most targets. Repeat or leave out the ones that don't
- **Alleles** are filtered, so that low-frequency errors don't end up in your results

If the run passes, continue to [Analysis](analysis.md).

## The ampseqQC report

For QC visualization and reporting after running the MAD4HATTER pipeline, use the [ampseqQC](https://github.com/EPPIcenter/ampseq-qc) R package. This tool is designed for targeted amplicon sequencing of *Plasmodium* and works with MAD4HATTER pipeline outputs.

This tool was designed around assessing MAD4HatTeR and PfPHAST sequencing runs, but can be run on pipeline outputs from any panel.

### What It Provides

`ampseqQC` produces an HTML QC report with:

- Summaries of coverage across samples and amplicons
- Visualizations of QC metrics
- Pass, repool, and reprep calls for each sample
- Control summaries
- Filtered allele tables

### What You Need

- **Pipeline outputs** from MAD4HATTER, including `sample_coverage.txt`, `amplicon_coverage.txt`, `allele_data.txt`, and `panel_information/amplicon_info.tsv`
- **Sample manifest** with sample metadata such as `sample_name`, `SampleType`, `Batch`, `Column`, `Row`, and `Parasitemia`
- **R** and the [Quarto CLI](https://quarto.org/docs/get-started/)

### How to Use

Install the package from GitHub:

```r
# install.packages("remotes")
remotes::install_github("EPPIcenter/ampseq-qc")
```

Then render the report:

```r
library(ampseqQC)

render_qc_report(
  results_dir = "path/to/mad4hatter/results",
  manifest_file = "path/to/manifest.csv",
  output_dir = "qc_output"
)
```

Thresholds can be changed with the arguments of `render_qc_report()`, for example `read_threshold`, `reprep_threshold`, and `repool_threshold`.

For installation, required inputs, and detailed usage, see the [ampseqQC documentation](https://eppicenter.github.io/ampseq-qc/), including [getting started](https://eppicenter.github.io/ampseq-qc/articles/ampseqQC.html) and an [example report](https://eppicenter.github.io/ampseq-qc/example-report/QC_report.html).
