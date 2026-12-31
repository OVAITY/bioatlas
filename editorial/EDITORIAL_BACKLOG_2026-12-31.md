# BioAtlas Editorial Backlog
**Review Date:** 2026-12-31  
**Weekly Editorial Run:** Thursday 2026-12-31

## Executive Summary

**Completed this run:**
1. Evidence refresh for the Foundation Models and Single-Cell RNA-seq overviews since 2026-12-03.
2. Corrected scGPT and Geneformer evidence labels. The 2026-12-03 backlog described those models as “peer-reviewed and independently replicated.” That label was wrong. Verified citation: Kedzierska, Crawford, Amini & Lu, *Genome Biology* 2025, 26:101, DOI: [10.1186/s13059-025-03574-x](https://doi.org/10.1186/s13059-025-03574-x), PMID: 40251685. Independent zero-shot evaluations are mixed or negative: both models often underperform HVG, Harmony, and scVI.
3. Created the Protein Structure Prediction State of the Field overview and a newcomer primer, with Next.js routes.
4. Linked the new pages to the foundation-models overview, Learning Hub, glossary/methods, structures, models, and Discover.
5. Added non-duplicate publication catalogue entries and updated the canonical CASP dataset record.
6. Started the source and link audit far enough to confirm the known problem; did not rewrite the 390 glossary source URLs in this run.

Google CellGemma remains a normal catalogue entry. This run did not add a Spotlight card or feature it.

**Current coverage of priority fields:**

| Field | Overview exists? | Last review | Status |
|-------|------------------|-------------|--------|
| **Foundation Models in Biology** | Yes | 2026-12-31 | Current; CASP16/17 and AlphaFold 3 access notes updated |
| **Single-Cell RNA-seq** | Yes | 2026-12-31 | Current; reviewed, no material change to field-state conclusions; labels corrected |
| **Protein Structure Prediction** | Yes | 2026-12-31 | New this run |
| **Spatial Transcriptomics** | No | — | Backlog item 1 |
| **CRISPR Genome Editing** | No | — | Backlog item 2 |
| **Long-Read Sequencing** | No | — | Backlog item 3 |

**Priority fields with a current overview:** 3 of 6 (50%).

---

## Task (a): Evidence refresh

### Foundation Models

**Window:** sources and releases since 2026-12-03, plus known label errors.

**Material updates:**
- CASP17 official numerical results were posted (Prediction Center files dated 2026-11-30) and the conference was held in Rome on 1–5 December 2026. CASP17 assessment papers were not published as of 2026-12-31. The foundation-models overview now points readers to the new protein-structure overview rather than treating CASP15 as the latest assessment.
- Published CASP16 assessments (online 2025; *Proteins* 94, January 2026) were missing from the previous overview. Added citations for the CASP16 overview (DOI: 10.1002/prot.70076) and monomer assessment (DOI: 10.1002/prot.70031).
- AlphaFold 3 access text was stale. Inference code was relicensed to Apache 2.0 on 9 June 2026 (v3.0.3). Weights remain under separate non-commercial terms.
- Geneformer major-release label now reads: peer-reviewed; independent zero-shot evaluations mixed/negative.

**No material change:** core claims about ESM-3, Evo, Nucleotide Transformer, and AlphaFold 2 remain consistent with the previously cited peer-reviewed papers.

### Single-Cell RNA-seq

**Window:** sources and releases since 2026-12-03.

**Findings:**
- Specialized December 2026 methods papers exist, including REFLEX (DOI: 10.1038/s41592-026-03326-0) and LongBench (DOI: 10.1038/s41592-026-03353-x). They do not change the overview’s established claims about 10x, Smart-seq3, integration, or pseudobulk differential expression.
- scGPT developer line corrected from “Cui Lab (Stanford)” to Bowang Lab (Haotian Cui and colleagues), matching the Nature Methods paper and the model catalogue.
- Validation language now states: peer-reviewed; independent evaluations mixed/negative for zero-shot. The models are not labelled independently replicated.

**Changelog entry:** reviewed, no material change to field-state conclusions, with the label and developer corrections recorded.

### Label correction

Wherever this run touched scGPT or Geneformer evidence status, the accurate label is:

**peer-reviewed; independent evaluations mixed/negative for zero-shot**

The historical 2026-12-03 backlog file is left as a dated record. This 2026-12-31 backlog supersedes its “independently replicated” wording.

---

## Task (b): Protein Structure Prediction

**Overview:** `editorial/protein-structure-prediction-state-of-field-2026-12-31.md`  
**Primer:** `editorial/protein-structure-prediction-primer-2026-12-31.md`  
**Routes:**
- `/structures/protein-structure-prediction-overview`
- `/learn/protein-structure-prediction`

**Scope covered:**
- What the field studies and its vocabulary
- Homology modelling, AlphaFold 2/3, RoseTTAFold, RoseTTAFold All-Atom, ESMFold, ColabFold
- CASP14, CASP15, published CASP16 assessments
- CASP17 official numerical results, with assessment papers marked unpublished
- Reliable versus unreliable cases: orphans, IDRs, conformational dynamics, ligands, complexes, nucleic acids
- Adoption in experimental structure determination and the limits of pose prediction

**Cross-links:** foundation-models overview and primer; Learning Hub; glossary and Protein structure prediction method; structures and models catalogues; Discover feed.

**Catalogue:** one canonical CASP dataset record, updated rather than duplicated. New publication records were added only when the DOI was not already present.

---

## Source and link audit (started, not completed)

The 2026-12-02 audit finding still holds: many glossary and method records cite a generic NCBI Books URL (`https://www.ncbi.nlm.nih.gov/books/`) rather than a chapter, DOI, or PMID. Example: methodology “X-ray crystallography” still uses that generic URL. Completing the audit means replacing those URLs, adding identifiers and accessed dates, and adding CI link checks. That work was not done here, so it would not crowd out the protein-structure overview.

---

## Remaining backlog (prioritized)

### High priority

1. **Spatial Transcriptomics State of the Field overview** plus newcomer primer. Scope: Visium, Visium HD, CosMx, MERSCOPE; cell2location and related methods; integration with scRNA-seq.
2. **Source and link audit.** Replace generic NCBI Books URLs; add DOI/PMID and accessed dates; flag broken links.

### Medium priority

3. **CRISPR Genome Editing State of the Field overview.** Cas9, base editors, prime editors, delivery, on-target and off-target evidence, and approved therapies, kept at an educational level.
4. **Long-Read Sequencing State of the Field overview.** PacBio HiFi, Oxford Nanopore, phasing, structural variants, isoform analysis. LongBench (Nature Methods 2026) is a candidate benchmark source for that later overview.

### Low priority

5. Explicit learning-path entries for each overview.
6. Glossary expansion for terms introduced by the new overviews (pLDDT, PAE, homology modelling, intrinsically disordered region), without duplicating existing Protein structure / Protein folding entries.
7. Revisit CASP17 after the *Proteins* assessment papers are published.

---

## Metrics

| Metric | Count |
|--------|-------|
| State-of-the-Field overviews | 3 |
| Primers | 3 |
| Priority fields with a current overview | 3 of 6 (50%) |
| New routes this run | 2 |
| Packaged publication records | 18 |

---

**End of Backlog**
