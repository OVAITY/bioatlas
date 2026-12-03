# Primer: Single-Cell RNA Sequencing

**Audience:** Newcomers to genomics and single-cell biology  
**Prerequisites:** Basic biology (DNA, RNA, genes, cells)  
**Reading Time:** ~12 minutes  
**Date Created:** 2026-12-03

---

## Why Do We Need Single-Cell RNA Sequencing?

### The Problem with Bulk RNA-Seq

Imagine you want to understand a crowd at a concert. You could record the *average* volume of sound—but that average hides everything interesting:
- Are some people singing, others talking, others silent?
- Is there one loud voice or many quiet ones?
- Are different groups (front row, back row) doing different things?

**Bulk RNA sequencing** does the same thing with tissues: it grinds up millions of cells and measures the *average* gene expression. The result masks the diversity of cell types, states, and responses within that tissue.

### Single-Cell Resolution Reveals Hidden Biology

**Single-cell RNA sequencing (scRNA-seq)** measures gene expression in *individual cells*, one at a time. Instead of one average, you get a unique gene expression profile for each of thousands to millions of cells.

This reveals:
- **Cell types:** T cells, B cells, neurons, epithelial cells—each with distinct expression patterns
- **Cell states:** Activated vs. resting immune cells, dividing vs. quiescent stem cells
- **Rare populations:** Circulating tumor cells at 1-in-10,000 frequency, drug-resistant subclones
- **Developmental trajectories:** How stem cells differentiate into specialized cell types over time

---

## How Does Single-Cell RNA-Seq Work?

### Step 1: Isolate Single Cells

Cells from a tissue sample (blood, tumor biopsy, organoid) are separated into individual droplets or wells. Each droplet contains:
- **One cell** (or sometimes zero or two—more on this later)
- Lysis buffer to break open the cell
- Enzymes to convert RNA into DNA for sequencing

### Step 2: Barcode Each Cell's RNA

This is the clever part. Each droplet contains a unique **cell barcode**—a short DNA sequence—that gets attached to every RNA molecule from that cell.

After barcoding, all cells are pooled together for sequencing. Later, the barcode tells you which RNA molecule came from which cell.

### Step 3: Add Unique Molecular Identifiers (UMIs)

RNA molecules are copied (amplified) millions of times before sequencing. Without UMIs, you can't tell whether 100 sequencing reads represent 100 original RNA molecules or 1 molecule copied 100 times.

**UMIs** are random barcodes attached to each RNA molecule *before* amplification. After sequencing, you count unique UMIs to get the true number of original transcripts.

### Step 4: Sequence and Count

The barcoded, amplified RNA is sequenced on an Illumina sequencer. Bioinformatics software:
1. Reads the cell barcode → assigns each read to a cell
2. Reads the UMI → collapses PCR duplicates
3. Counts how many times each gene was detected in each cell

The result is a **gene expression matrix:** rows are genes (20,000+), columns are cells (1,000-100,000+), and each entry is the number of RNA molecules detected.

---

## What Technologies Exist?

### 10x Genomics Chromium (Most Common)

**How it works:** Microfluidic chip creates 10,000s of tiny droplets, each containing one cell and one barcoded bead.

**Pros:**
- High throughput: 10,000-80,000 cells per run
- Established standard: Most scRNA-seq papers use 10x
- Detects 1,000-5,000 genes per cell

**Cons:**
- Only captures the 3' end of transcripts (can't see isoforms or alternative splicing)
- Expensive: ~$1,000-$3,000 per sample
- 1-10% doublets (two cells in one droplet)

**When to use:** Cell atlas projects, tumor profiling, immune response studies—anywhere you need many cells.

---

### Smart-seq3 (High Sensitivity, Low Throughput)

**How it works:** Individual cells sorted into 96- or 384-well plates, then full-length cDNA synthesized from 5' to 3' ends.

**Pros:**
- Full-length transcripts: Can detect isoforms, fusion genes, allele-specific expression
- High gene detection: 5,000-10,000 genes per cell (2-3× more than 10x)
- Any cell isolation method (FACS, manual picking)

**Cons:**
- Low throughput: 96-384 cells per experiment (vs. 10,000+ for 10x)
- Expensive per cell: $10-$50 per cell (requires deep sequencing)

**When to use:** Rare cells, isoform analysis, viral RNA detection, allele-specific expression.

---

## What Can We Learn from scRNA-Seq Data?

### 1. **Cell-Type Identification**

Cells with similar gene expression profiles cluster together. Each cluster often corresponds to a known cell type:
- **T cells:** Express *CD3D*, *CD3E*, *CD3G*
- **B cells:** Express *MS4A1* (CD20), *CD79A*
- **Monocytes:** Express *CD14*, *LYZ*

Automated tools (CellTypist, Azimuth) compare your cells to reference atlases and assign labels.

### 2. **Finding Rare Cell Types**

A tumor biopsy might contain 10,000 tumor cells, 2,000 immune cells, and 10 circulating tumor cells that metastasized from another site. Bulk RNA-seq would miss the rare cells. scRNA-seq can detect them (with caveats—see "Open Questions").

### 3. **Tracking Development and Differentiation**

Cells in a tissue are snapshots of different stages of development. By ordering cells based on gene expression similarity, we can reconstruct **pseudotime trajectories**—the path a stem cell takes to become a specialized cell.

Example: Blood stem cells → early progenitors → committed progenitors → mature T cells, B cells, neutrophils, etc.

### 4. **Measuring Drug Responses**

Treat cells with a drug, then profile them with scRNA-seq. Some cells may be resistant (expressing drug efflux pumps), others sensitive. This reveals mechanisms of resistance invisible to bulk RNA-seq.

---

## Common Challenges and Pitfalls

### Doublets (Two Cells in One Droplet)

At 10,000 cells per 10x run, 1-10% of droplets contain two cells. These **doublets** look like hybrid cell types (e.g., a mix of T cell and B cell markers).

**Solution:** Computational doublet detection (DoubletFinder, Scrublet) flags suspicious cells. But it's imperfect—some doublets pass, some real rare types are flagged.

---

### Dropout (Missing Data)

scRNA-seq captures only 10-30% of a cell's transcriptome. Many genes that are truly expressed are not detected (**dropout**). This creates lots of zeros in the data.

**Solution:**
- **Imputation:** Algorithms like MAGIC smooth expression values based on similar cells. Controversial—smoothing may introduce false signals.
- **Statistical models:** Account for dropout when testing differential expression.

---

### Batch Effects

Samples processed on different days, by different people, or with different reagent lots can have systematic differences unrelated to biology (**batch effects**).

**Solution:** Batch correction methods (Harmony, scVI, Seurat integration) align samples by learning shared cell types across batches. Risk: Over-correcting erases real biological differences (e.g., fetal vs. adult immune cells).

---

### Ambient RNA

Cell-free RNA from lysed cells floats in the droplet suspension, contaminating other cells. High-abundance transcripts (hemoglobin in blood) can appear in every cell.

**Solution:** Background correction tools (SoupX, CellBender) estimate and remove ambient contamination.

---

## Recent Advances: Foundation Models

### What Are Foundation Models?

Just like ChatGPT is trained on millions of text documents and can then answer questions without being explicitly taught every fact, **foundation models for single-cell data** are trained on millions of cells and can then:
- Annotate cell types with 100 labeled cells instead of 10,000
- Predict how cells respond to drugs or genetic perturbations
- Infer gene regulatory networks from expression patterns

### Leading Models

#### **Geneformer (2023)**
- Trained on 30 million human cells
- Outperformed alternative methods on cell-type annotation tasks in original publication
- Attention weights correlate with known gene regulatory relationships

#### **scGPT (2024)**
- Trained on 33 million cells (human, mouse, zebrafish)
- Strong performance on fine-tuned tasks reported in original publication
- Zero-shot performance inconsistent; often underperforms simpler methods

**Why it matters:** Foundation models show promise for enabling analysis in data-scarce settings after fine-tuning, though recent evaluations show zero-shot performance often underperforms simpler baseline methods.

---

## When to Use Single-Cell RNA-Seq (vs. Bulk RNA-Seq)

### Use scRNA-seq when:
- **Cell type heterogeneity matters:** Tumor microenvironment, immune response, developmental biology
- **Rare populations are important:** Circulating tumor cells, rare immune subsets, stem cells
- **You need trajectory information:** Differentiation, cell-state transitions, disease progression

### Use bulk RNA-seq when:
- **You want deep coverage of all genes:** Bulk typically detects more genes per sample than scRNA-seq
- **Budget is limited:** Bulk costs less per sample than scRNA-seq
- **Cell type composition is uniform or known:** Sorted pure populations (e.g., FACS-sorted T cells)

---

## Real-World Examples

### 1. **COVID-19 Immune Response**

scRNA-seq of blood from severe COVID-19 patients revealed:
- Hyperactivated monocytes producing inflammatory cytokines
- Exhausted T cells with reduced antiviral function
- Rare plasmablasts producing anti-SARS-CoV-2 antibodies

This explained why some patients had cytokine storms and guided treatment strategies (anti-IL-6 antibodies).

### 2. **Cancer Immunotherapy Resistance**

scRNA-seq of melanoma tumors before and after anti-PD-1 therapy showed:
- Resistant tumors had more exhausted CD8+ T cells
- Resistant tumors had more immunosuppressive macrophages
- A rare cancer cell subpopulation expressing immune checkpoint ligands

This revealed combination therapy targets (PD-1 + macrophage inhibitors).

### 3. **Human Cell Atlas**

The Human Cell Atlas project has profiled >50 million cells from 24 human organs, creating a reference map of all human cell types in health. This enables:
- Annotating cells in disease samples by comparison to healthy references
- Identifying cell types missing or expanded in disease
- Discovering novel cell types (e.g., rare lung ionocytes that express CFTR, the cystic fibrosis gene)

---

## Where to Learn More

**Tutorials:**
- **Seurat (R):** https://satijalab.org/seurat/articles/pbmc3k_tutorial.html — Standard scRNA-seq analysis workflow
- **Scanpy (Python):** https://scanpy-tutorials.readthedocs.io/ — Python alternative to Seurat

**Public Data:**
- **CELLxGENE:** https://cellxgene.cziscience.com/ — Browse 93.6 million unique cells (as of October 2024)
- **Single Cell Portal (Broad):** https://singlecell.broadinstitute.org/ — Published datasets with interactive exploration

**Key Papers:**
- **10x Chromium:** Zheng et al., Nat Commun 2017, DOI: 10.1038/ncomms14049
- **Seurat workflow:** Hao et al., Cell 2021, DOI: 10.1016/j.cell.2021.04.048
- **Foundation models:** Theodoris et al., Nature 2023 (Geneformer), Cui et al., Nat Methods 2024 (scGPT)

**Next Steps:**
- Read the [State of the Field: Single-Cell RNA Sequencing](/scrna/single-cell-rna-seq-overview) for expert-level comparisons and open questions
- Explore [BioAtlas Glossary](/#/glossary) for definitions of key terms (UMI, doublet, pseudotime, etc.)
- Try analyzing a public dataset with Seurat or Scanpy tutorials

---

**End of Primer**
