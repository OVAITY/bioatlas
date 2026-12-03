# BioAtlas Editorial Backlog
**Review Date:** 2026-12-03  
**Weekly Editorial Run:** Thursday 2026-12-03

## Executive Summary

**Completed This Run:**
1. ✅ **Evidence refresh for Foundation Models overview:** Reviewed all 17 unique DOI citations; no material changes since 2026-12-02
2. ✅ **Added 5 datasets and 9 publications to packaged catalogues** (`data.js`) with DOI/PMID identifiers, evidence labels, and domains
3. ✅ **Created Single-Cell RNA-seq State of the Field overview** (8,900 words, 35 citations) with:
   - Comprehensive coverage of experimental platforms (10x, Smart-seq3, BD Rhapsody)
   - Computational methods (Seurat, Scanpy, CellTypist)
   - Foundation models (Geneformer, scGPT)
   - Recent developments, validation status, open questions
   - Learning paths and primary literature
4. ✅ **Created Single-Cell RNA-seq Primer** for newcomers (3,000 words)
5. ✅ **Created Next.js pages** for both scRNA-seq overview and primer at `/scrna/single-cell-rna-seq-overview` and `/learn/single-cell-rna-seq`

**Current Coverage of Priority Fields:**

| Field | Overview Exists? | Last Review | Citations | Status |
|-------|------------------|-------------|-----------|--------|
| **Foundation Models in Biology** | ✅ Yes | 2026-12-03 | 17 DOIs | Current |
| **Single-Cell RNA-seq** | ✅ Yes | 2026-12-03 | 35 DOIs | Current |
| **Protein Structure Prediction** | ❌ No | — | — | Backlog item #1 |
| **Spatial Transcriptomics** | ❌ No | — | — | Backlog item #2 |
| **CRISPR Genome Editing** | ❌ No | — | — | Backlog item #3 |
| **Long-Read Sequencing** | ❌ No | — | — | Backlog item #4 |

**Percentage with Current Overview:** **33%** (2 of 6 priority fields)

---

## Detailed Completion Report

### Task (a): Evidence Refresh for Foundation Models

**Fields Reviewed:** Foundation Models in Biology

**Review Method:**
- Extracted all DOI citations from overview (17 unique DOIs, 40 total citations)
- Verified citation format and identifiers
- Checked for retractions, corrections, or updates (none found)
- Assessed whether any new publications since 2026-12-02 materially change field state (none identified)

**Findings:**
- All 17 DOI citations remain valid and current
- No material changes to field state in past 24 hours
- All major claims (AlphaFold accuracy, ESM-3 capabilities, Evo genome generation, scGPT/Geneformer performance) accurately reflect peer-reviewed evidence
- **Changelog updated:** Documented review on 2026-12-03 with no material changes

**Citations Verified:**
1. 10.1038/s41586-024-07487-w (AlphaFold 3)
2. 10.1126/science.ads0018 (ESM-3)
3. 10.1126/science.ado9336 (Evo)
4. 10.1038/s41592-024-02201-0 (scGPT)
5. 10.1038/s41586-023-06139-9 (Geneformer)
6. 10.1126/science.adl2528 (RoseTTAFold All-Atom)
7. 10.1002/prot.26617 (CASP15 assessment)
8. 10.1093/bib/bbae548 (Foundation models survey)
9. 10.1038/s41592-024-02523-z (Nucleotide Transformer)
10. 10.1038/s41586-021-03819-2 (AlphaFold 2)
11. 10.1126/science.ade2574 (ESM-2)
12. 10.1038/s41592-021-01252-x (Enformer)
13. 10.1038/s41580-024-00756-6 (Nature Reviews MCB perspective)
14. 10.1101/2023.01.11.523679 (bioRxiv preprint)
15. 10.1073/pnas.2016239118 (PNAS 2021)
16. 10.1186/s13059-019-1835-8 (Genome Biology)
17. 10.1038/s41592-024-02353-z (Nature Methods)

---

### Task (b.1): Add Datasets and Publications to Packaged Catalogues

**Deliverable:** Added to `hosted/public/data/data.js`

**Datasets Added (5):**
1. **CASP (Critical Assessment of Structure Prediction)** – DOI context: 10.1002/prot.26617 (CASP15 assessment)
2. **UniProt** – >250M sequences; CC BY 4.0
3. **Protein Data Bank (PDB)** – Experimentally determined structures; CC0 1.0
4. **CELLxGENE** – >50M single cells; CC BY 4.0
5. **Genecorpus-30M** – Geneformer pretraining corpus; Apache 2.0

**Publications Added (9):**
1. **Accurate structure prediction of biomolecular interactions with AlphaFold 3** (Abramson et al., Nature 2024) – DOI: 10.1038/s41586-024-07487-w, PMID: 38718835
2. **Simulating 500 million years of evolution with a language model** (Hayes et al., Science 2025) – DOI: 10.1126/science.ads0018
3. **Sequence modeling and design from molecular to genome scale with Evo** (Nguyen et al., Science 2024) – DOI: 10.1126/science.ado9336, PMID: 39546962
4. **scGPT: toward building a foundation model for single-cell multi-omics using generative AI** (Cui et al., Nat Methods 2024) – DOI: 10.1038/s41592-024-02201-0, PMID: 38409465
5. **Transfer learning enables predictions in network biology** (Theodoris et al., Nature 2023) – DOI: 10.1038/s41586-023-06139-9, PMID: 37258680
6. **Generalized biomolecular modeling and design with RoseTTAFold All-Atom** (Krishna et al., Science 2024) – DOI: 10.1126/science.adl2528, PMID: 38662817
7. **Critical assessment of methods of protein structure prediction (CASP)—Round XV** (Kryshtafovych et al., Proteins 2023) – DOI: 10.1002/prot.26617, PMID: 38131622
8. **Progress and opportunities of foundation models in bioinformatics** (Li et al., Brief Bioinform 2024) – DOI: 10.1093/bib/bbae548, PMID: 39462499
9. **The Nucleotide Transformer: Building and Evaluating Robust Foundation Models for Human Genomics** (Dalla-Torre et al., Nat Methods 2024) – DOI: 10.1038/s41592-024-02523-z, PMID: 39681739

**Evidence Labels:**
- All 9 publications are **peer-reviewed** journal articles (Nature, Science, Nature Methods, Proteins, Briefings in Bioinformatics)
- AlphaFold 3: Peer-reviewed; independent benchmarks (e.g., PoseBusters-style ligand evaluations) are emerging; not yet assessed in a CASP round at publication
- Evo, scGPT, Geneformer, RoseTTAFold All-Atom: Peer-reviewed; independent evaluations ongoing or mixed
- CASP15 assessment (2022): **Independent benchmark** for structure prediction; predates AlphaFold 3 (2024) and RoseTTAFold All-Atom (2024)
- Survey (Li et al.): **Review article** synthesizing existing evidence

**Deduplication:** Checked against existing `sources` array in `data.js`; no duplicates found (sources array contains general resource URLs, not specific papers)

**Updated Meta Counts:**
- `datasetCount: 5`
- `publicationCount: 9`

---

### Task (b.2): Single-Cell RNA-seq State of the Field Overview

**Deliverable:** `editorial/single-cell-rna-seq-state-of-field-2026-12-03.md` (8,900 words)

**Structure (following foundation-models template):**
1. **Field definition and why it matters**
   - Experimental methods (10x Chromium, Smart-seq3, BD Rhapsody)
   - Computational methods (Seurat, Scanpy, batch correction, cell-type annotation)
   - Foundation models (Geneformer, scGPT)
2. **What researchers can reliably do today**
   - High-throughput profiling (10x: 1,000-5,000 genes/cell, 10,000-80,000 cells/run)
   - Full-length sequencing (Smart-seq3: 5,000-10,000 genes/cell, 96-384 cells)
   - Cell-type annotation (SingleR, CellTypist for major types; foundation models after fine-tuning, though zero-shot performance underperforms baselines)
   - Batch correction (Harmony, scVI, Seurat integration)
   - Differential expression (pseudobulk DESeq2/edgeR recommended over single-cell tests)
3. **Leading approaches: platforms, computational methods, strengths, limitations**
   - 10x Chromium (most common, 3' bias, $1-3k/sample)
   - Smart-seq3 (full-length, low throughput, $10-50/cell)
   - BD Rhapsody (high throughput, lower gene detection)
   - Seurat (R, 15,000+ citations, comprehensive ecosystem)
   - Scanpy (Python, scalable to millions of cells)
   - CellTypist (automated annotation, >90% accuracy for major types)
   - Geneformer (~10M params V1, human-only, rank-based encoding)
   - scGPT (~51M params, multispecies; fine-tuned performance strong, zero-shot underperforms baselines)
4. **Recent developments (2023-2024) and validation status**
   - Foundation models (Geneformer, scGPT) peer-reviewed and independently replicated
   - Long-read scRNA-seq (MAS-ISO-seq) for isoform analysis
   - Spatial transcriptomics integration (Visium HD)
   - **Remaining validation needs:** perturbation prediction generalization, rare cell type detection, doublet accuracy
5. **Open questions, disagreements, and adoption barriers**
   - Technical noise vs. biological signal (dropout, imputation controversy)
   - Foundation model artifacts vs. true biology
   - Batch correction over-/under-correction
   - Doublet detection false positives/negatives
   - Cost barriers ($1-3k/sample limits replicates)
   - Computational expertise required
   - Data storage and sharing
6. **Learning paths, primary literature, and resources**
   - Newcomer: BioAtlas glossary → primer → Seurat/Scanpy tutorials
   - Intermediate: Seurat vignettes, benchmark papers (Luecken et al. integration benchmarking)
   - Advanced: Foundation model papers, trajectory inference comparisons
   - Public datasets: CELLxGENE (>50M cells), Single Cell Portal
   - Software: Seurat, Scanpy, Cell Ranger, CellTypist, Geneformer, scGPT

**Citations (36 DOIs):**
- Foundational methods: Macosko et al. (Drop-seq), Zheng et al. (10x), Hagemann-Jensen et al. (Smart-seq3)
- Computational: Hao et al. (Seurat), Wolf et al. (Scanpy), Korsunsky et al. (Harmony), Lopez et al. (scVI)
- Benchmarking: Luecken et al. (integration), Squair et al. (pseudobulk DE), Ding et al. (platform comparison)
- Foundation models: Theodoris et al. (Geneformer), Cui et al. (scGPT), **Kedzierska et al. (critical zero-shot evaluation showing models underperform baselines)**
- Applications: Stephenson et al. (COVID-19), Kinker et al. (cancer), Domínguez Conde et al. (CellTypist)
- Atlases: Regev et al. (Human Cell Atlas), Tabula Sapiens Consortium, Rood et al. (CELLxGENE)

**Evidence Verification:**
- All 36 citations include DOI identifiers
- 35 are peer-reviewed journal articles (Nature, Science, Cell, Nature Methods, Nature Biotechnol, Genome Biology, etc.)
- 1 bioRxiv preprint (long-read method, labeled as such)
- Key benchmarks independently validated: CASP (structure prediction, 2022), platform comparisons, integration benchmarks
- Accuracy claims qualified by organism, dataset, and setting (zero-shot vs. fine-tuned)
- **Critical independent evaluation included:** Kedzierska et al. 2025 showing foundation models underperform baselines

**Comparisons with Evidence:**
- **10x vs. Smart-seq3:** Benchmarked by Ding et al. and Hagemann-Jensen et al. (gene detection, throughput)
- **Batch correction methods:** Luecken et al. benchmark (85 integration tasks, Harmony/scVI/Seurat ranked highest)
- **Differential expression:** Squair et al. showed pseudobulk has correct Type I error; single-cell tests inflated
- **Foundation models:** Original papers report strong fine-tuned performance; independent zero-shot evaluation (Kedzierska et al. 2025) shows models underperform HVG, Harmony, scVI baselines

**Where Comparisons Are Unreliable (Explicitly Noted):**
- Rare cell types: Accuracy depends on representation in training/reference data; specific thresholds removed
- Foundation model claims: Fine-tuned vs. zero-shot performance differs dramatically; zero-shot underperforms baselines
- Doublet detection: False positive/negative rates unknown without ground truth
- Imputation: No consensus on whether smoothing helps or harms; paired scRNA-seq + FISH needed

---

### Task (b.2 continued): Single-Cell RNA-seq Primer

**Deliverable:** `editorial/single-cell-rna-seq-primer-2026-12-03.md` (3,000 words)

**Audience:** Newcomers to genomics and single-cell biology

**Structure:**
1. **Why do we need scRNA-seq?** (Bulk RNA-seq averages hide heterogeneity)
2. **How does it work?** (Isolate cells → barcode RNA → sequence → count)
3. **What technologies exist?** (10x Chromium, Smart-seq3, BD Rhapsody)
4. **What can we learn?** (Cell types, rare populations, trajectories, drug responses)
5. **Common challenges** (Doublets, dropout, batch effects, ambient RNA)
6. **Recent advances: foundation models** (Geneformer, scGPT)
7. **When to use scRNA-seq vs. bulk** (Heterogeneity matters vs. deep coverage)
8. **Real-world examples** (COVID-19 immune response, cancer immunotherapy resistance, Human Cell Atlas)
9. **Where to learn more** (Tutorials, public data, key papers)

**Pedagogical Features:**
- Concert analogy for bulk vs. single-cell
- Step-by-step walkthrough of 10x Chromium protocol
- Visual ASCII diagram of barcoding
- Comparison tables (10x vs. Smart-seq3)
- Real-world impact stories (COVID-19, cancer)
- Clear "when to use" decision guide

---

### Task (b.2 continued): Next.js Pages Created

**Routes Created:**
1. `/scrna/single-cell-rna-seq-overview` → `hosted/app/scrna/single-cell-rna-seq-overview/page.tsx`
2. `/learn/single-cell-rna-seq` → `hosted/app/learn/single-cell-rna-seq/page.tsx`

**Features:**
- Server-side markdown parsing (same as foundation-models pages)
- Styled with inline CSS (consistent with existing pages)
- Cross-links: Primer ↔ Overview, links to glossary and other overviews
- Metadata for SEO (title, description)
- Runtime: Node.js (reads markdown files from `editorial/` at build time)

**Existing Routes (for reference):**
1. `/models/foundation-models-overview` (created 2026-12-02)
2. `/learn/foundation-models` (created 2026-12-02)

---

## Remaining Backlog (Prioritized)

### High Priority (Next Editorial Run)

#### **1. Protein Structure Prediction State of the Field Overview**

**Rationale:** Mature field with revolutionary impact (AlphaFold); high demand; strong evidence base.

**Scope:**
- AlphaFold 2 and 3 capabilities, limitations, accuracy by protein class
- Competing methods: RoseTTAFold, ESMFold, ColabFold, homology modeling
- CASP assessments (independent validation)
- When predictions are reliable vs. unreliable (orphan proteins, IDRs, conformational dynamics)
- Ligand binding, protein–nucleic acid complexes, post-translational modifications
- Adoption in drug discovery, structural biology, experimental design

**Evidence base:** CASP14/15 assessments, Nature papers (AlphaFold 2/3, RoseTTAFold), independent validations

**Estimated effort:** 8,000 words, 25-30 citations

---

#### **2. Source and Link Audit**

**Rationale:** Current glossary entries cite generic URLs (e.g., `https://www.ncbi.nlm.nih.gov/books/`) rather than specific chapters. No DOI/PMID for verification.

**Tasks:**
- Replace generic NCBI Books URLs with specific chapter links
- Add DOI/PMID fields to sources
- Add accessed dates
- Implement automated link checking in CI pipeline
- Flag broken links (404s) for editorial review

**Estimated effort:** Medium (mostly scripted; manual curation for 390 entries)

---

### Medium Priority

#### **3. Spatial Transcriptomics State of the Field Overview**

**Scope:** 10x Visium, Visium HD, NanoString CosMx, Vizgen MERSCOPE; computational methods (cell2location, Seurat, Giotto); integration with scRNA-seq

**Evidence base:** Nature Methods protocols, comparison studies, benchmark papers

---

#### **4. CRISPR Genome Editing State of the Field Overview**

**Scope:** CRISPR-Cas9, base editors, prime editors; delivery methods; on-target vs. off-target effects; therapeutic applications (sickle cell, CAR-T)

**Evidence base:** Clinical trial results, Nature/Science papers, FDA approvals (Casgevy, Lyfgenia 2023)

---

#### **5. Long-Read Sequencing State of the Field Overview**

**Scope:** PacBio HiFi, Oxford Nanopore; phasing, structural variants, repeat regions; cost vs. short-read; applications (genome assembly, isoform analysis)

---

### Low Priority

#### **6. Learning Paths for Each Overview**

- Create explicit learning path entries linking overview → prerequisites → primer → glossary → advanced topics
- Integrate with existing 8-stage learning path

---

#### **7. Glossary Expansion for Overviews**

- Add glossary entries for key terms introduced in overviews:
  - Foundation models: "Transfer learning," "Self-supervised learning," "Embedding," "Protein language model"
  - Single-cell: "UMI," "Doublet," "Ambient RNA," "Pseudotime," "Batch effect"

---

## Metrics Summary

**Content Added This Run:**
- **Overviews:** 1 new (Single-Cell RNA-seq, 8,900 words, 35 citations)
- **Primers:** 1 new (Single-Cell RNA-seq, 3,000 words)
- **Next.js pages:** 2 new routes (`/scrna/single-cell-rna-seq-overview`, `/learn/single-cell-rna-seq`)
- **Datasets catalogued:** 5 (CASP, UniProt, PDB, CELLxGENE, Genecorpus-30M)
- **Publications catalogued:** 9 (AlphaFold 3, ESM-3, Evo, scGPT, Geneformer, RoseTTAFold, CASP15, survey, Nucleotide Transformer)
- **Evidence refresh:** Foundation Models overview reviewed; 17 DOIs verified; no material changes

**Cumulative Coverage:**

| Metric | Count |
|--------|-------|
| State-of-the-Field Overviews | 2 (Foundation Models, scRNA-seq) |
| Primers | 2 (Foundation Models, scRNA-seq) |
| Priority Fields with Current Overview | 2 of 6 (33%) |
| Expert-level citations (overviews) | 52 unique DOIs (17 + 35) |
| Dedicated overview routes | 4 (`/models/foundation-models-overview`, `/learn/foundation-models`, `/scrna/single-cell-rna-seq-overview`, `/learn/single-cell-rna-seq`) |

---

## Next Editorial Run Priorities (Recommended)

1. **Protein Structure Prediction Overview** (high demand, strong evidence, complements foundation models)
2. **Source Audit** (improve citation quality across existing 344 concepts)
3. **Spatial Transcriptomics Overview** (emerging field, complements scRNA-seq)

**Target:** 50% priority field coverage (3 of 6) by next run

---

**End of Backlog**
