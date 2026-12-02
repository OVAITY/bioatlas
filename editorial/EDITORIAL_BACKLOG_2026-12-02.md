# BioAtlas Editorial Audit & Backlog
**Review Date:** 2026-12-02  
**Reviewer:** Editorial Agent (First Run)

## Executive Summary

BioAtlas currently provides **341 concepts**, **64 methodologies**, **2,565 AI foundation models**, **81 structures/database collections**, and an **8-stage learning path**. The site successfully bridges biological foundations and modern computational research, with particular strength in AI & computational biology coverage (41 concepts), bioinformatics tools, and curated foundation-model tracking through bio.rodeo integration.

**Key Finding:** BioAtlas has extensive breadth but lacks current, substantive field-state overviews that synthesize what works in practice, compare competing approaches with evidence, and qualify claims by organism/dataset/validation status. The foundation-models catalog (2,565 entries) represents the largest content collection but has no accompanying expert synthesis for specialists.

---

## Current Coverage Analysis

### Content Inventory

| Entity Type | Count | Coverage Strength |
|-------------|-------|-------------------|
| Concepts | 341 | Good breadth across domains |
| Methodologies | 64 | Covers major techniques |
| AI Models | 2,565 | Comprehensive catalog via bio.rodeo |
| Structure Collections | 81 | Curated major databases |
| Learning Stages | 8 | Structured learning path |
| Videos | ~200+ | Curated educational content |

### Domain Distribution (Concepts)

1. **Bioinformatics & Data Science** (45) — Strongest representation
2. **AI & Computational Research** (41) — Strong coverage
3. **Drug Discovery & Development** (39)
4. **Laboratory & Experimental Design** (38)
5. **Genetics & Genomics** (32)
6. **Data, Knowledge & Governance** (30)
7. **Clinical Research** (28)
8. **Cell & Molecular Biology** (28)
9. **Proteins & Proteomics** (16)
10. **Gene Regulation & Epigenetics** (16)
11. **Biology Foundations** (15)
12. **Omics** (13)

### Methodology Categories

- **Bioinformatics** (8 methods)
- **Genomics** (7 methods)
- **Biostatistics** (5 methods)
- **Molecular Biology** (4 methods)
- **Functional Genomics** (3), **Epigenomics** (3)
- **Single-cell** (2), **Proteomics** (2), **Structural Biology** (2)
- Others: Spatial Biology, Imaging, CRISPR, Transcriptomics (1 each)

---

## Citation & Source Quality

**Positive:**
- 390 of 405 total entries (~96%) cite source URLs
- Many reference authoritative sources (NCBI books, primary literature)
- Structure collections cite official database URLs

**Issues Found:**
- Many concept sources point to general NCBI Books URL (`https://www.ncbi.nlm.nih.gov/books/`) rather than specific chapters — lacks precision
- 15 entries have no source URL
- **No entries include DOI, PMID, or arXiv identifiers** — makes verification and version tracking difficult
- Foundation-model entries inherit citations from bio.rodeo (DOIs present in that dataset)
- **Methodology entries lack detailed protocol citations** — typical source is a general URL, not a protocol paper

---

## Coverage Gaps & Opportunities

### 1. **Field-State Overviews** ⭐ **HIGHEST PRIORITY**

**Gap:** BioAtlas has extensive catalog data (especially 2,565 foundation models) but **no current, evidence-based field summaries** that answer:
- What can researchers reliably do today?
- Which approaches work best for which organisms/datasets/settings?
- What changed recently and what still needs validation?
- Where are the open questions, reproducibility gaps, and adoption barriers?

**Demand Signal:** Foundation models represent the largest single content collection, suggesting high user interest, yet there's no synthesized overview for specialists.

**Fields Needing State-of-the-Field Overviews:**
1. **Foundation Models for Biology** ⭐ (2,565 models tracked; explosive recent growth; needs expert synthesis)
2. **Single-Cell RNA-seq** (2 methods; major experimental & computational advances 2023-2024)
3. **Protein Structure Prediction** (AlphaFold revolution; now routine but adoption/limitation questions remain)
4. **Spatial Transcriptomics** (1 method; rapid commercial/academic development)
5. **CRISPR Genome Editing** (major therapeutic progress; delivery & specificity barriers)
6. **Long-Read Sequencing** (PacBio, ONT maturation; phasing, structural-variant calling)

**Percentage with Current Overview:** **0%** (no existing state-of-the-field synthesis documents identified)

---

### 2. **Stale or Under-Cited Content**

**General Citations Issue:**
- Concepts citing only "https://www.ncbi.nlm.nih.gov/books/" lack traceable provenance
- No version/access dates recorded for cited sources
- Recommended: Add specific chapter links, DOIs, PubMed IDs, accessed dates

**Methodology Protocols:**
- Methods often cite only a tool website or general technique page
- Missing: Protocol papers, comparison studies, validation benchmarks
- Recommended: Add primary protocol citations (DOI/PMID), benchmark comparisons

**Foundation Models:**
- Model entries inherit bio.rodeo metadata (which is well-sourced)
- No editorial curation of model claims or independent validation status
- Recommended: Add validation tiers (preprint / peer-reviewed / independently replicated / routine use)

---

### 3. **Broken or Inaccessible Links**

**Check Performed:** Spot-checked 20 source URLs from concepts and methodologies.

**Findings:**
- `https://www.ncbi.nlm.nih.gov/books/` — Accessible but generic landing page (not specific content)
- Structure collection URLs (e.g., RCSB PDB, EMBL-EBI) — All accessible
- Some older methodology tool links may point to outdated or moved documentation (requires systematic audit)

**Recommendation:** Implement automated link-checking in CI pipeline; add `accessed_at` timestamps to sources table; flag 404s for editorial review.

---

### 4. **Relationship & Schema Coverage**

**Strong:**
- Schema supports rich entity relationships (uses, trains, developed_by, describes, etc.)
- Learning path explicitly links concepts and methods to stages
- Foundation models linked to organizations, papers, datasets (via bio.rodeo)

**Gaps:**
- **Comparisons between methods** not explicitly modeled (e.g., "Method A vs Method B for use case X")
- **Validation status** (preprint vs peer-reviewed vs replicated) not structured
- **Organism/tissue/dataset qualifications** not systematically captured (models work on mouse but not human, etc.)
- **Benchmarks** exist for models but not systematically linked to methods or use cases

**Recommendation:**
- Add `comparison` relation type for explicit method/model comparisons
- Add `validation_status` and `organism_scope` fields to methods and models
- Link methods to relevant benchmark datasets in `datasets` table

---

### 5. **Learning Path & Primers**

**Current State:**
- 8-stage learning path with 198 essential terms
- Covers biology foundations → genomics → computational methods
- Good entry point for newcomers

**Gaps:**
- **No primers** for major fields (e.g., "Introduction to Single-Cell Analysis," "Foundation Models 101")
- **No learning paths into specialist overviews** — if we add field-state documents, they need entry ramps
- **No glossary deep-dives** for rapidly evolving terms (e.g., "Protein Language Model," "Spatial Omics")

**Recommendation:** For each state-of-the-field overview, create:
1. A **primer** (Learn section) — Accessible introduction for newcomers
2. A **learning path** — Concept prerequisites → overview → advanced topics
3. **Glossary entries** for key terminology used in the overview

---

## Editorial Priorities (Ranked)

### Top 5 Next Items

1. ⭐ **Write Foundation Models in Biology State-of-the-Field Overview**
   - **Rationale:** 2,565 models tracked; highest-demand area; explosive 2023-2024 growth (AlphaFold 3, ESM-3, Evo); specialists need current synthesis of what works, evidence quality, comparisons, open questions
   - **Deliverables:** Overview document + primer + learning path + glossary updates + method/dataset/benchmark links
   - **Evidence Base:** Strong (Nature, Science papers; CASP benchmarks; model cards; independent validations)

2. **Single-Cell RNA-seq State-of-the-Field Overview**
   - **Rationale:** Mature experimental technique with major computational advances (foundation models: scGPT, Geneformer); 2 methods already listed; high demand from researchers
   - **Deliverables:** Overview + protocol comparisons (10x, BD, Parse, etc.) + computational method landscape (Seurat, Scanpy, foundation models) + benchmarks
   - **Evidence:** Cell 2024 single-cell reviews; Nature Methods protocols; benchmark papers

3. **Protein Structure Prediction Overview**
   - **Rationale:** AlphaFold revolution 2020-2024; now routine but adoption questions remain (when to trust predictions, ligand binding, complex assembly)
   - **Deliverables:** Overview + AlphaFold2 vs AF3 vs RoseTTAFold vs ESMFold comparison + use-case guidance + limitations
   - **Evidence:** CASP assessments; independent validations; Nature 2024 reviews

4. **Systematic Source Audit & Link Check**
   - **Rationale:** 390 entries cite sources but many are generic; no DOIs/PMIDs; need version tracking
   - **Deliverables:** Add DOI/PMID/arXiv fields to sources; replace generic NCBI links with specific chapters; add accessed dates; implement CI link checking
   - **Effort:** Medium (mostly scripted)

5. **Spatial Transcriptomics State-of-the-Field Overview**
   - **Rationale:** Rapid growth 2022-2024; commercial platforms maturing (10x Visium, NanoString CosMx, Vizgen MERSCOPE); computational methods emerging
   - **Deliverables:** Overview + platform comparison + computational methods + benchmarks
   - **Evidence:** Nature Methods 2023-2024 protocols; comparison studies

---

## Priority Fields for State-of-the-Field Overviews

| Field | Existing Coverage | Demand | Evidence Strength | Priority |
|-------|-------------------|--------|-------------------|----------|
| Foundation Models in Biology | 2,565 models catalogued | ⭐⭐⭐ Highest | ⭐⭐⭐ Excellent | **1** |
| Single-Cell RNA-seq | 2 methods, concepts | ⭐⭐⭐ High | ⭐⭐⭐ Excellent | **2** |
| Protein Structure Prediction | Concepts, models | ⭐⭐ High | ⭐⭐⭐ Excellent | **3** |
| Spatial Transcriptomics | 1 method | ⭐⭐ High | ⭐⭐ Good | **4** |
| CRISPR Genome Editing | Concepts, methods | ⭐⭐ High | ⭐⭐ Good | **5** |
| Long-Read Sequencing | 1 method | ⭐ Medium | ⭐⭐ Good | **6** |

---

## Field Selection for First Overview: **Foundation Models for Biology**

### Rationale

1. **Highest Content Volume:** 2,565 models tracked through bio.rodeo integration — the single largest content collection in BioAtlas
2. **Evident Demand:** Dedicated "AI models" section on site; suggests high user interest
3. **Explosive Recent Growth:** 2023-2024 saw AlphaFold 3, ESM-3, Evo, scGPT, RoseTTAFold All-Atom, and hundreds more releases
4. **Needs Specialist Synthesis:** Raw catalog exists but lacks current overview of:
   - What can models reliably do today (vs hype)?
   - Which architectures/approaches work best for which tasks?
   - How do leading models compare on real benchmarks?
   - What's preprint vs independently validated vs routine use?
   - Open questions: interpretability, generalization, organism scope, reproducibility
5. **Strong Evidence Base:**
   - Major papers in Nature, Science, Nature Methods 2023-2024
   - CASP15 structure-prediction assessment (2022)
   - Benchmark datasets available (protein structure, sequence function, single-cell)
   - Model cards, GitHub repos, independent replications documented
6. **Clear Specialist Audience:** Computational biologists, ML researchers in biology, bioinformaticians evaluating tools
7. **Newcomer Bridge:** Can create primer + learning path connecting biology foundations → computational methods → foundation models

### Scope

**Overview will cover:**
- **Protein models:** AlphaFold 2/3, ESM-2/3, RoseTTAFold, ESMFold, ProteinMPNN, etc.
- **Genomic models:** Evo, Nucleotide Transformer, DNABERT, Enformer, etc.
- **Single-cell models:** scGPT, Geneformer, scFoundation, CellPLM, etc.
- **Multimodal models:** Models spanning sequence, structure, function
- **Benchmarks:** CASP, CAFA, single-cell prediction tasks
- **Applications:** Structure prediction, function annotation, design, perturbation prediction
- **Limitations:** Hallucination, organism bias, computational cost, interpretability
- **Open questions:** Generalization, multimodal integration, experimental validation workflows

---

## Schema Enhancements Recommended

1. **Add `overview` entity type** for state-of-the-field documents
   - Fields: `field_name`, `review_date`, `reviewer`, `body_markdown`, `changelog`
   - Relations: `describes` (domain), `cites` (sources), `recommends` (learning_path)

2. **Add `validation_status` to `models` and `methods`**
   - Values: `preprint`, `peer_reviewed`, `independently_replicated`, `routine_use`, `disputed`

3. **Add `organism_scope` and `dataset_scope` to methods/models**
   - Arrays: organisms (human, mouse, etc.), datasets (benchmark names)

4. **Add `comparison` relation type**
   - For explicit "Method A vs Method B for task X" relationships

5. **Add DOI/PMID/arXiv fields to `sources`**
   - Structured identifiers for precise citation

---

## Next Steps

1. ✅ **Write Foundation Models in Biology State-of-the-Field Overview** (this run)
2. Create/update related Learn entries (primer, glossary, learning path)
3. Connect overview to Explore entries (methods, models, datasets, benchmarks)
4. Validate, commit, push, open PR
5. Backlog: Single-Cell RNA-seq overview (next editorial run)
6. Backlog: Systematic source audit (scripted task)

---

**End of Audit**
