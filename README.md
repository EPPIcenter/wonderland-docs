# wonderland-docs

This repository contains the user-facing documentation for the MAD4HATTER amplicon sequencing pipeline. The documentation is built with MkDocs and automatically deployed to GitHub Pages.

## Documentation

The documentation provides comprehensive guides for using the MAD4HATTER pipeline, including installation instructions, execution parameters, pipeline outputs, and configuration options for custom amplicon pools. The live documentation is available at [https://eppicenter.github.io/wonderland-docs/](https://eppicenter.github.io/wonderland-docs/).

## For Developers

This documentation site is built with [MkDocs](https://www.mkdocs.org/) and the [Material theme](https://squidfunk.github.io/mkdocs-material/), and is automatically deployed to GitHub Pages via GitHub Actions.

### Prerequisites

- Python 3.x
- pip

### Local Development Setup

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Preview the site locally:**
   ```bash
   mkdocs serve
   ```
   The site will be available at `http://127.0.0.1:8000/`

3. **Build the site (without serving):**
   ```bash
   mkdocs build
   ```
   The built site will be in the `site/` directory (which is gitignored).

### AI docs chatbot (PoC)

A ChattyBox widget is embedded via `overrides/main.html` so visitors can ask questions and get answers with citations into these docs.

1. Follow [CHATBOT_SETUP.md](CHATBOT_SETUP.md) to create the free ChattyBox project and paste the public key / API URL into `mkdocs.yml`.
2. Use [CHATBOT_DEMO.md](CHATBOT_DEMO.md) for a short funder demo script.
3. Corpus rules for the free tier (core pages only) are in `chattybox.config.json`.

### Documentation Structure

- **Documentation source files**: Located in the `docs/` directory
  - Bioinformatic pipeline pages: `docs/*.md` (kept at the top level so their addresses don't change)
  - Other sections: `docs/panels/`, `docs/wet-lab/`, `docs/analysis/`, `docs/nanopore/` (everything about the Nanopore versions)
  - The blog covers all sections. Its files stay in `docs/blog/`
  - The main Analysis pages (`docs/analysis.md`, `docs/cnv.md`, `docs/drugres.md`) are also at the top level, for the same reason
  - Assets (images, CSS): `docs/assets/`
- **Configuration**: `mkdocs.yml` in the repository root
- **Custom styling**: `docs/assets/css/custom.css`

### Adding or Editing Documentation

1. **Add a new page:**
   - Create a new Markdown file in `docs/` or an appropriate subdirectory
   - Add it to the `nav` section in `mkdocs.yml`

2. **Edit an existing page:**
   - Edit the corresponding `.md` file in `docs/`
   - Use `mkdocs serve` to preview changes in real-time

3. **Update navigation:**
   - Edit the `nav` section in `mkdocs.yml`
   - Follow the existing structure and indentation

4. **Add images:**
   - Place images in `docs/assets/images/`
   - Reference them using relative paths: `![Alt text](assets/images/filename.png)`

### Updating Pools and Targets

The site is the master copy of the released pools. It also shows M1.2 and M2.2, which are under validation.

1. **Edit `docs/assets/pools/targets.csv`**, with one row per target. The target table and the gene coverage maps both read it.
2. **Update the tables** in `docs/panels/pools-and-targets.md` (pool list, recommended combinations and codons of interest).
3. **Add a new pool name**, if there is one, to `POOLS` in `docs/assets/pools/targets.js` and `docs/assets/gene-coverage/coverage.js`. In `coverage.js`, also check `PAIRS` and its table headings.
   For a pool that isn't released yet, also add it to `IN_VALIDATION` in `docs/assets/pools/load.js`, which marks it as under validation. Take it out when the pool is released, and update the recommended combinations.
4. **Describe the change** in `docs/panels/release-notes.md`.

The BED files on the Downloads page are written from `targets.csv` each time the site is built (`hooks/bed_files.py`). If the target counts or recommended combinations change, update the tables in `docs/panels/downloads.md` and `COMBINATIONS` in the hook.

`docs/assets/pools/diversity.csv` holds the genes and published heterozygosity of the diversity targets.

`docs/assets/downloads/magnetic-bead-qc.pdf` is printed from the Magnetic bead QC page. Print it again to PDF when that page changes.

Gene models and marker codons for the maps are in `docs/assets/gene-coverage/genes.json`.

### Writing Guidelines

- Use clear, concise language
- Include code examples where helpful
- Use MkDocs Material features:
  - Admonitions (notes, warnings, tips) using `!!! note`, `!!! warning`, etc.
  - Code blocks with syntax highlighting
  - Tables for structured information
  - Links to other documentation pages

### Deployment

The documentation is automatically deployed to GitHub Pages when changes are pushed to the `main` or `master` branches.

The deployment is handled by the GitHub Actions workflow in `.github/workflows/docs.yml`.

#### GitHub Pages Configuration

1. Go to repository Settings → Pages
2. Under "Source", select **"GitHub Actions"** (not "Deploy from a branch")
3. The workflow will automatically deploy on every push to the configured branches

### Testing Changes

Before committing documentation changes:

1. Run `mkdocs serve` and review all changes in the browser
2. Check that all links work correctly
3. Verify images display properly
4. Ensure the navigation structure makes sense
5. Test on different screen sizes if possible

### Dependencies

Documentation dependencies are listed in `requirements.txt`:
- `mkdocs>=1.5.0`
- `mkdocs-material>=9.0.0`
- `mkdocs-git-revision-date-localized-plugin>=1.2.0`
- `pymdown-extensions>=10.0`
- `mkdocs-minify-plugin>=0.7.0`
- `mike>=1.1.0`

## Contributing

When contributing to the documentation:

1. Make changes in a feature branch
2. Test locally with `mkdocs serve`
3. Submit a pull request
4. Documentation will be automatically deployed once merged to the main branch
