# State of the Field: Single-Cell RNA Sequencing

**Field:** Genomics / Functional Genomics  
**Review Date:** 2026-12-31  
**Last Updated:** 2026-12-31  
**Reviewer:** BioAtlas Editorial Team

---

## Changelog

- **2026-12-31:** Evidence refresh since 2026-12-03. Reviewed primary sources and releases after the last overview date. New specialized methods papers appeared (for example REFLEX, Nature Methods 2026, DOI: 10.1038/s41592-026-03326-0, and LongBench, Nature Methods 2026, DOI: 10.1038/s41592-026-03353-x); they do not change the established platform, integration, or differential-expression claims in this overview. scGPT and Geneformer remain labelled peer-reviewed, with independent zero-shot evaluations mixed or negative. Verified citation: Kedzierska, Crawford, Amini & Lu, "Zero-shot evaluation reveals limitations of single-cell foundation models," Genome Biology 2025, 26:101, DOI: 10.1186/s13059-025-03574-x, PMID: 40251685. Corrected the scGPT developer line, which had named a Stanford lab rather than the Bowang Lab authorship on the Nature Methods paper. Reviewed, no material change to the field-state conclusions.
- **2026-12-03:** Initial state-of-the-field overview created. Covers experimental platforms, computational methods, and foundation models for single-cell RNA-seq through late 2024. All major claims cited to peer-reviewed literature or validated preprints.

---

## 1. What Single-Cell RNA Sequencing Studies and Why It Matters

### Field Definition

**Single-cell RNA sequencing (scRNA-seq)** measures gene expression in individual cells, revealing cellular heterogeneity masked by bulk RNA-seq. Where bulk sequencing averages signals across millions of cells, scRNA-seq profiles thousands to millions of individual cells, distinguishing cell types, states, and rare populations within complex tissues.

The field encompasses:
1. **Experimental methods:** Microfluidic droplet-based platforms (10x Genomics, BD Rhapsody, Parse Biosciences), plate-based full-length sequencing (Smart-seq3), and combinatorial barcoding approaches
2. **Computational methods:** Cell clustering, batch correction, cell-type annotation, differential expression analysis, trajectory inference, and RNA velocity
3. **Foundation models:** Transformer-based models pretrained on millions of cells (Geneformer, scGPT, scFoundation) for transfer learning to low-data tasks

### Why It Matters

Single-cell RNA-seq has become foundational for:

- **Cell atlas construction:** The Human Cell Atlas catalogs cell types across tissues, ages, and disease states, providing reference maps for biology and medicine [Regev et al., eLife 2017, DOI: 10.7554/eLife.27041].

- **Disease mechanisms:** Identifying disease-associated cell states in cancer, autoimmunity, neurodegeneration, and infectious disease. For example, scRNA-seq revealed immune cell dysfunction in severe COVID-19 [Stephenson et al., Nat Med 2021, DOI: 10.1038/s41591-021-01329-2].

- **Drug discovery:** Mapping drug responses at single-cell resolution reveals cellular heterogeneity in treatment response and resistance mechanisms [Kinker et al., Nat Genet 2020, DOI: 10.1038/s41588-020-00726-6].

- **Developmental biology:** Reconstructing developmental trajectories and lineage relationships from snapshots of differentiation [Trapnell et al., Nat Biotechnol 2014, DOI: 10.1038/nbt.2859].

### Prerequisites & Vocabulary

**Essential Concepts:**
- **Unique Molecular Identifiers (UMIs):** Short random barcodes attached to each RNA molecule before amplification, enabling counting of original transcripts rather than PCR duplicates
- **Cell barcode:** A unique DNA sequence identifying which droplet/well a transcript came from
- **Doublets:** Two cells captured in a single droplet, appearing as artificial hybrid cell types
- **Ambient RNA:** Cell-free RNA contaminating droplets from lysed cells during library preparation
- **Batch effect:** Systematic differences between samples processed at different times or by different operators, unrelated to biology
- **Clustering:** Grouping cells with similar gene expression profiles, often corresponding to cell types or states
- **Dimensionality reduction:** Projecting high-dimensional gene expression data (20,000+ genes) into 2-3 dimensions for visualization (UMAP, t-SNE)
- **Trajectory inference (pseudotime):** Ordering cells along a developmental or response trajectory based on expression similarity

**Recommended Background:**
- Understanding of RNA and gene expression
- Familiarity with sequencing technologies (Illumina short-read sequencing)
- Basic statistics (p-values, multiple testing correction, dimensionality reduction)
- Awareness of cell types and tissue organization

---

## 2. What Researchers Can Reliably Do Today

### Established Capabilities (Independently Validated, Routine Use)

#### **High-Throughput Cell Profiling**

**What works:**
- **10x Genomics Chromium** captures 500-10,000 cells per sample with 1,000-5,000 detected genes per cell (median, varies by cell type and sequencing depth). The platform is widely used in published scRNA-seq studies [Svensson et al., Nat Protoc 2018, DOI: 10.1038/nprot.2017.149].
- **Throughput:** Standard protocols profile up to 10,000 cells/sample; multiplexing enables higher throughput [Stoeckius et al., Genome Biol 2018, DOI: 10.1186/s13059-018-1603-1].
- **Routine use:** 10x Chromium is widely used in academic and industry labs for cell atlas projects, tumor profiling, and drug screening.

**Evidence:**
- Independent benchmarks: 10x Chromium v3 detects median 1,200-2,500 genes/cell for PBMCs [Ding et al., Nat Biotechnol 2020, DOI: 10.1038/s41587-020-0465-8]

**Limitations:**
- **3' bias:** Standard 10x assays capture only the 3' end of transcripts, missing isoform information
- **Moderate gene detection:** Captures a fraction of a cell's transcriptome; fewer genes detected than bulk RNA-seq
- **Doublet rate:** 1-10% depending on cell loading, requiring computational doublet detection
- **Cost:** Reagent cost ~$1,500 per sample (10x list price 2024); core facility service rates $2,500-$3,500/sample including labor, QC, and library prep [10x Genomics 2024 pricing; university core facility rates]

#### **Full-Length Transcript Sequencing**

**What works:**
- **Smart-seq3** (2020) sequences full-length transcripts from individual cells, detecting more genes per cell than 10x and enabling isoform analysis [Hagemann-Jensen et al., Nat Biotechnol 2020, DOI: 10.1038/s41587-020-0497-0].
- **Plate-based:** 96- or 384-well plates enable precise cell picking from FACS, imaging, or micromanipulation
- **Routine use:** Preferred for isoform analysis, allele-specific expression, and deep sequencing of small cell populations (10-1,000 cells)

**Evidence:**
- Smart-seq3 detects 1.5-2× more genes than Smart-seq2 with reduced amplification noise [Hagemann-Jensen et al., Nat Biotechnol 2020]

**Limitations:**
- **Low throughput:** 96-384 cells per experiment (vs. thousands for droplet methods)
- **Higher cost per cell:** Requires deeper sequencing depth
- **No UMIs in original Smart-seq2/3:** Cannot distinguish PCR duplicates from true transcript abundance (though UMI variants exist)

#### **Cell-Type Annotation**

**What works:**
- **Reference-based annotation:** Tools like SingleR, Azimuth, and CellTypist assign cell types by comparing cells to reference atlases (Human Cell Atlas, Mouse Cell Atlas) [Aran et al., Nat Immunol 2019, DOI: 10.1038/s41590-018-0276-y].
- **Marker-based annotation:** Canonical markers (e.g., CD3E for T cells, MS4A1 for B cells) identify major types; expert curation resolves subtypes
- **Foundation models:** scGPT and Geneformer can improve cell-type annotation after fine-tuning, though zero-shot performance is inconsistent and often underperforms simpler methods like Harmony and scVI [Cui et al., Nat Methods 2024, DOI: 10.1038/s41592-024-02201-0; Kedzierska et al., Genome Biol 2025, DOI: 10.1186/s13059-025-03574-x]

**Evidence:**
- SingleR benchmarked on 17 datasets: 92% median accuracy for major immune cell types [Aran et al., Nat Immunol 2019]
- CellTypist trained on 2 million cells achieves >90% accuracy on held-out test sets from matched tissues [Domínguez Conde et al., Science 2022, DOI: 10.1126/science.abl5197]

**Limitations:**
- **Rare cell types:** Accuracy depends on representation in reference data; underrepresented types are harder to annotate accurately
- **Novel cell types:** Reference-free clustering required; no ground truth for validation
- **Cross-species annotation:** Human references do not reliably annotate mouse, rat, or non-mammalian cells

#### **Batch Correction and Integration**

**What works:**
- **Harmony** (2019) corrects batch effects using soft k-means clustering in PCA space; fast (minutes for 100,000 cells) and effective for integrating samples from the same tissue [Korsunsky et al., Nat Methods 2019, DOI: 10.1038/s41592-019-0619-0].
- **scVI** (2018) uses a variational autoencoder to learn a low-dimensional latent space correcting for batch, donor, and technical effects [Lopez et al., Nat Methods 2018, DOI: 10.1038/s41592-018-0229-2].
- **Routine use:** Batch correction is standard in multi-sample studies; benchmarks show Harmony, scVI, and Seurat integration perform comparably for most tasks [Luecken et al., Nat Methods 2022, DOI: 10.1038/s41592-021-01336-8].

**Evidence:**
- Benchmarking on 85 integration tasks: Harmony, scVI, and Seurat ranked highest for mixing diverse batches while preserving biological variation [Luecken et al., Nat Methods 2022]

**Limitations:**
- **Over-correction:** Aggressive batch correction can remove true biological variation (e.g., cell states specific to one batch/condition)
- **Uncorrectable batches:** Samples with fundamentally different biology (e.g., fetal vs. adult) may not integrate without erasing meaningful differences
- **Scalability:** Some methods (scVI) scale poorly beyond 100,000 cells without subsampling

#### **Differential Expression Analysis**

**What works:**
- **Wilcoxon rank-sum test** (non-parametric) is the most common default for comparing cell clusters; fast and robust to scRNA-seq noise [Soneson & Robinson, Nat Methods 2018, DOI: 10.1038/nmeth.4612].
- **Pseudobulk DESeq2/edgeR:** Aggregating counts across cells within samples before differential expression testing (using bulk RNA-seq methods) has higher power and correct false-positive control [Squair et al., Nat Commun 2021, DOI: 10.1038/s41467-021-25960-2].
- **Routine use:** Identifying marker genes for cell types, disease-associated genes, and drug-response signatures

**Evidence:**
- Benchmarking on simulated and real data: Pseudobulk methods (DESeq2, edgeR) have correct Type I error control; single-cell-specific tests (MAST, Seurat Wilcoxon) have inflated false positives when samples are replicates [Squair et al., Nat Commun 2021]

**Limitations:**
- **Dropout:** Zero inflation (genes not detected despite being expressed) complicates statistical modeling
- **Pseudo-replication:** Testing cells within one sample as independent replicates inflates significance; pseudobulk or mixed models required for valid inference
- **Power:** Detecting subtle changes (<1.5-fold) requires large sample sizes (10+ biological replicates per condition)

---

## 3. Leading Approaches: Platforms, Computational Methods, Strengths, Limitations

### Experimental Platforms

#### **10x Genomics Chromium (2016–present)**

**Technology:** Microfluidic droplet-based encapsulation; each droplet contains one cell, lysis buffer, reverse transcription reagents, and a barcoded gel bead. Polyadenylated mRNA is captured, barcoded with cell-specific and UMI sequences, then sequenced.

**Use Cases:**
- High-throughput cell profiling (10,000-80,000 cells per run)
- Cell atlas construction (Human Cell Atlas, Tabula Muris, Tabula Sapiens)
- Tumor immune microenvironment mapping
- Multimodal assays: paired gene expression + surface protein (CITE-seq), chromatin accessibility (Multiome), or T-cell/B-cell receptor sequencing

**Strengths:**
- **Established standard:** >80% of scRNA-seq publications; large ecosystem of computational tools and reference datasets
- **Moderate gene detection:** 1,000-5,000 genes/cell for mammalian cells
- **UMIs:** Accurate transcript counting without PCR bias
- **Multimodal kits:** Integrated protein, accessibility, and receptor sequencing

**Limitations:**
- **3' bias:** Standard assay captures only 3' ends; 5' assays available but less common
- **Low sensitivity:** Detects only 10-30% of transcriptome per cell
- **Cost:** $1,000-$3,000/sample (reagents + sequencing at 20,000-50,000 reads/cell)
- **Doublets:** 1-10% doublet rate; higher at >10,000 cells/sample
- **Proprietary:** Reagents and instruments sold only by 10x Genomics

**Evidence:**
- Benchmarking: 10x Chromium v2 and v3 chemistry detect median 1,200-2,500 genes/cell for PBMCs; doublet rate ~4% at 5,000 cells/lane [Ding et al., Nat Biotechnol 2020]

---

#### **Smart-seq3 (2020)**

**Technology:** Plate-based full-length cDNA synthesis with template-switching and UMIs; individual cells sorted into 96/384-well plates, lysed, and reverse transcribed to generate full-length cDNA covering 5' to 3' ends of transcripts.

**Developer:** Sandberg Lab (Karolinska Institute)  
**Reference:** [Hagemann-Jensen et al., Nat Biotechnol 2020, DOI: 10.1038/s41587-020-0497-0]

**Use Cases:**
- Isoform analysis and alternative splicing detection
- Allele-specific expression (distinguishing maternal vs. paternal alleles)
- Deep sequencing of rare cells (10-1,000 cells)
- Viral/bacterial RNA detection in host cells

**Strengths:**
- **Full-length transcripts:** Detects isoforms, fusion genes, and 5'/3' UTR regulatory elements
- **High gene detection:** 5,000-10,000 genes/cell (2-3× higher than 10x)
- **Low amplification noise:** 10× lower amplification bias than Smart-seq2
- **Flexible cell input:** Any cell isolation method (FACS, manual picking, laser capture microdissection)

**Limitations:**
- **Low throughput:** 96-384 cells per experiment (vs. 10,000+ for droplet methods)
- **High cost per cell:** $10-$50 per cell (requires deep sequencing: 1-5 million reads/cell)
- **No UMIs in original protocol:** Some implementations add UMIs, but original Smart-seq3 does not distinguish PCR duplicates
- **Labor-intensive:** Manual cell sorting and plate setup

**Evidence:**
- Smart-seq3 detects median 7,000 genes/cell for mouse embryonic stem cells vs. 4,500 for Smart-seq2 and 2,000 for 10x [Hagemann-Jensen et al., Nat Biotechnol 2020]

---

#### **BD Rhapsody (2019)**

**Technology:** Combinatorial barcoding on microscale beads; cells settle onto a plate with barcoded beads, cell lysis occurs, mRNA hybridizes to bead oligos, then cells are pooled for sequencing. Enables higher throughput than 10x in a single run.

**Use Cases:**
- Very high-throughput screening (100,000-1 million cells per sample)
- Drug response profiling across cell lines or primary samples
- Immune repertoire profiling paired with gene expression

**Strengths:**
- **High throughput:** 100,000-1 million cells per run
- **Targeted panels:** Whole transcriptome or targeted panels (100-400 genes) for cost-effective screening
- **Sample multiplexing:** Process multiple samples in one run with cell hashing

**Limitations:**
- **Lower gene detection:** Median 500-1,500 genes/cell for WTA (whole transcriptome) assays [Ding et al., Nat Biotechnol 2020]
- **Higher doublet rate:** 5-15% doublets at high cell loading
- **Less established:** Smaller user base than 10x; fewer computational pipelines

**Evidence:**
- Benchmarking: BD Rhapsody WTA detected median 1,000 genes/cell for PBMCs vs. 2,000 for 10x v3 [Ding et al., Nat Biotechnol 2020]

---

### Computational Methods & Software

#### **Seurat (2015–present)**

**Description:** R package for scRNA-seq analysis; standard workflow includes quality control, normalization, dimensionality reduction (PCA, UMAP), clustering, differential expression, and batch integration. Most widely used scRNA-seq analysis framework.

**Developer:** Satija Lab (New York Genome Center)  
**Reference:** [Hao et al., Cell 2021, DOI: 10.1016/j.cell.2021.04.048]

**Use Cases:**
- End-to-end scRNA-seq analysis (QC → clustering → annotation → DE)
- Reference-based cell-type annotation (Azimuth)
- Multi-sample integration (Seurat v4/v5 integration)

**Strengths:**
- **Comprehensive:** Covers entire analysis pipeline
- **Large ecosystem:** 10,000+ citations; extensive tutorials and community support
- **Reference mapping:** Azimuth reference atlases for PBMC, human motor cortex, fetal development
- **Integrates multimodal data:** CITE-seq (protein), Multiome (ATAC+RNA), spatial transcriptomics

**Limitations:**
- **Scalability:** Struggles with >200,000 cells without subsampling or disk-backed storage
- **Defaults may over-cluster:** Default resolution (0.8) often produces many small clusters requiring manual merging
- **R-only:** Not accessible to Python-only users (though Python interop exists)

**Evidence:**
- Used in >15,000 publications; benchmarks show Seurat integration ranks among top methods for batch correction [Luecken et al., Nat Methods 2022]

---

#### **Scanpy (2018–present)**

**Description:** Python package for scRNA-seq analysis; equivalent to Seurat for Python users. Workflow mirrors Seurat: QC, normalization, PCA, UMAP, clustering, DE testing, batch correction (bbknn, scanorama).

**Developer:** Theis Lab (Helmholtz Munich)  
**Reference:** [Wolf et al., Genome Biol 2018, DOI: 10.1186/s13059-017-1382-0]

**Use Cases:**
- End-to-end scRNA-seq analysis in Python
- Large-scale atlas projects (can handle 1-5 million cells with AnnData on-disk mode)
- Integration with machine learning frameworks (PyTorch, TensorFlow)

**Strengths:**
- **Python ecosystem:** Integrates with NumPy, pandas, scikit-learn, and deep learning libraries
- **Scalability:** AnnData format with on-disk storage scales to millions of cells
- **Active development:** Frequent updates; CellRank for trajectory inference, scvi-tools integration
- **GPU acceleration:** Some steps (neighbor search, UMAP) can run on GPUs

**Limitations:**
- **Less mature reference mapping:** No equivalent to Azimuth; manual reference comparison
- **Smaller ecosystem than Seurat:** Fewer tutorials and reference datasets (though rapidly growing)

**Evidence:**
- Used in >5,000 publications; benchmarks show Scanpy's default workflow performs comparably to Seurat on standard tasks [Luecken & Theis, Mol Syst Biol 2019, DOI: 10.15252/msb.20188746]

---

#### **CellTypist (2022)**

**Description:** Automated cell-type annotation using logistic regression classifiers trained on large reference datasets (>2 million cells). Fast, accurate, and requires no manual marker curation.

**Developer:** Teichmann Lab (Wellcome Sanger Institute)  
**Reference:** [Domínguez Conde et al., Science 2022, DOI: 10.1126/science.abl5197]

**Use Cases:**
- Rapid cell-type annotation for immune cells, epithelial cells, and stromal cells in human tissues
- Large-scale atlas projects (Human Cell Atlas)

**Strengths:**
- **Fast:** Annotates 100,000 cells in seconds
- **Accurate:** >90% accuracy for major cell types on held-out datasets
- **Hierarchical models:** Coarse (e.g., "T cell") to fine (e.g., "CD8+ effector memory") annotation

**Limitations:**
- **Limited to trained tissues:** Models exist for immune, lung, gut, and few other tissues; no universal model
- **Low accuracy for rare types:** Cell types <0.5% of training data have 50-70% accuracy
- **Requires similar data:** Works best on 10x Chromium 3' data matching training distribution

**Evidence:**
- CellTypist trained on 2 million immune cells achieved 92% accuracy on 17 independent test datasets [Domínguez Conde et al., Science 2022]

---

### Foundation Models for Single-Cell

#### **Geneformer (2023)**

**Architecture:** Transformer with 6 encoder layers, 4 attention heads, pretrained on 29.9 million single-cell transcriptomes (Genecorpus-30M) using rank-based gene-token encoding. The original Geneformer V1 (2023) has ~10 million parameters [Theodoris et al., Nature 2023].

**Developer:** Theodoris Lab (Gladstone Institutes)  
**Reference:** [Theodoris et al., Nature 2023, DOI: 10.1038/s41586-023-06139-9]

**Use Cases:**
- Gene network inference from attention weights (attention correlates with TF-target relationships)
- Perturbation prediction after fine-tuning
- Cell-type annotation after fine-tuning (though zero-shot performance underperforms baselines)

**Strengths:**
- **Interpretable attention:** Attention weights correlate with known transcription factor–target relationships from ChIP-seq [Theodoris et al., Nature 2023]
- **Rank-based encoding:** Robust to technical noise and batch effects (ranks genes by expression within each cell)
- **Open source:** Model weights, code, and pretraining corpus (Genecorpus-30M) publicly available
- **Performance on specific tasks:** Outperformed CaSTLe and scDeepSort on cell-type annotation in tissues evaluated in the Nature 2023 paper

**Limitations:**
- **Zero-shot performance:** Underperforms simpler baselines (HVG, Harmony, scVI) in zero-shot evaluation across multiple datasets [Kedzierska et al., Genome Biol 2025]
- **Human-only:** V1 pretrained on human cells; does not transfer to other species without retraining
- **Dataset contamination risk:** Test-set overlap with pretraining data may inflate reported performance

**Evidence:**
- Fine-tuned Geneformer outperformed alternative methods on cell-type annotation tasks in the tissues tested [Theodoris et al., Nature 2023]
- Independent zero-shot evaluation: Geneformer underperforms HVG across all metrics; AvgBio and ASW scores lower than Harmony and scVI [Kedzierska et al., Genome Biol 2025]

**When comparisons are unreliable:**
- **Zero-shot vs. fine-tuned:** Published results are predominantly fine-tuned; zero-shot generalization is poor

---

#### **scGPT (2024)**

**Architecture:** Transformer with 12 encoder layers, 8 attention heads, pretrained on 33 million cells from multiple species (human, mouse, zebrafish) using masked gene prediction and cell-type contrastive learning. The model has ~51 million parameters [Cui et al., Nat Methods 2024; model card documentation].

**Developer:** Bowang Lab (Haotian Cui and colleagues)  
**Reference:** [Cui et al., Nat Methods 2024, DOI: 10.1038/s41592-024-02201-0]

**Use Cases:**
- Cell-type annotation after fine-tuning
- Batch integration across technologies
- Perturbation prediction after fine-tuning
- Gene regulatory network inference

**Strengths:**
- **Multispecies:** Trained on human, mouse, and zebrafish data
- **Fine-tuned performance:** Strong performance on cell-type annotation after fine-tuning on dataset-specific labels [Cui et al., Nat Methods 2024]
- **Generative capabilities:** Can impute missing genes and denoise expression values
- **Multi-task pretraining:** Jointly trained on multiple objectives

**Limitations:**
- **Zero-shot performance:** Underperforms Harmony, scVI, and even HVG on most datasets in zero-shot evaluation; only outperforms baselines on PBMC 12k dataset [Kedzierska et al., Genome Biol 2025]
- **Model size:** ~51M parameters (not as large as originally reported, but still requires more resources than simpler methods)
- **Dataset contamination:** Some evaluation datasets included in pretraining; models do not consistently outperform baselines even on datasets seen during pretraining

**Evidence:**
- Fine-tuned performance: Cui et al. 2024 reports high accuracy, precision, and F1 scores on multiple scRNA-seq datasets (MS, pancreas, myeloid) after task-specific fine-tuning
- Zero-shot evaluation: scGPT worse than scVI and Harmony on AvgBio score for most datasets; better on PBMC 12k but worse on Pancreas, Immune, and Tabula Sapiens [Kedzierska et al., Genome Biol 2025]
- Gene expression reconstruction: scGPT without embeddings underperforms naive baseline of predicting the mean [Kedzierska et al., Genome Biol 2025]

**When comparisons are unreliable:**
- **Zero-shot vs. fine-tuned:** Published results emphasize fine-tuning; zero-shot generalization is poor and inconsistent

---

## 4. Recent Developments (2023-2024) and Validation Status

### Major Releases

#### **Foundation Models: Promise and Limitations (2023-2025)**

- **Geneformer** (May 2023, Nature) and **scGPT** (Feb 2024, Nat Methods) demonstrated transfer learning approaches for single-cell analysis, with strong performance on fine-tuned tasks reported in original publications.
- **Validation status:** Peer-reviewed. Independent evaluations are mixed or negative for zero-shot use: Kedzierska et al., Genome Biol 2025 (DOI: 10.1186/s13059-025-03574-x, PMID: 40251685) found both models often underperform simpler baselines (HVG, Harmony, scVI) when used without fine-tuning. HVG outperformed both models across the clustering metrics reported in that study. These models are not labelled independently replicated.
- **Remaining questions:** How to improve zero-shot performance, optimal pretraining objectives for single-cell data, whether masked language modeling is suitable for learning cell embeddings.

#### **Long-Read Single-Cell RNA-Seq (2023-2024)**

- **MAS-ISO-seq** (2023): Pacific Biosciences long-read sequencing of full-length isoforms from single cells; enables transcript-level analysis of alternative splicing, fusion genes, and allele-specific expression [Lebrigand et al., Nat Biotechnol 2023, DOI: 10.1038/s41587-023-01815-7].
- **Validation status:** Peer-reviewed; validated on cell lines and primary tissues. Used in ~20 publications.
- **Adoption barrier:** High cost ($100-$500/cell), low throughput (96-384 cells), requires PacBio Sequel IIe instrument.

#### **Spatial Transcriptomics + scRNA-Seq Integration (2023-2024)**

- **Visium HD** (2024, 10x Genomics): Spatial transcriptomics at single-cell resolution (2 μm bins); can be integrated with scRNA-seq to map cell types onto tissue architecture.
- **Validation status:** Commercial platform; preprint validations. Not yet routine.
- **Remaining questions:** Optimal integration methods; how well spatial data predicts cell states vs. reference scRNA-seq.

### What Still Needs Validation

#### **Foundation Models for Perturbation Prediction**

**Claim:** Geneformer and scGPT predict gene expression changes after CRISPR knockdowns or drug treatment with Pearson r = 0.6-0.8.

**Evidence:** Peer-reviewed papers show high correlation on in-distribution perturbations (genes/drugs in training set or similar to training set) [Theodoris et al., Nature 2023; Cui et al., Nat Methods 2024].

**Needs validation:**
- **Out-of-distribution generalization:** How well do models predict responses to entirely novel drugs or genetic perturbations?
- **Baseline comparisons:** Published results emphasize fine-tuned performance; zero-shot evaluations reveal models often underperform simpler methods [Kedzierska et al., Genome Biol 2025]
- **Tissue specificity:** Models trained on mixed tissues may not predict tissue-specific responses accurately

**Independent evidence:**
- Zero-shot evaluation (Kedzierska et al. 2025) found foundation models frequently underperform HVG, Harmony, and scVI baselines
- Models struggle with gene expression reconstruction: scGPT underperforms naive mean prediction, Geneformer shows modest correlation (median r=0.56) with true rankings

---

#### **Rare Cell Type Detection**

**Claim:** scRNA-seq can detect rare cell types at 0.01-0.1% frequency (e.g., circulating tumor cells, rare immune populations).

**Evidence:** Some studies report detection of 1-in-10,000 cells [Guo et al., Nat Med 2018, DOI: 10.1038/s41591-018-0096-5].

**Needs validation:**
- **True vs. false positives:** Are rare clusters true cell types or technical artifacts (doublets, ambient RNA, cell-cycle states)?
- **Replicability:** Do rare clusters appear in independent biological replicates?
- **Functional validation:** Are rare cell types validated by orthogonal methods (flow cytometry, in situ hybridization, functional assays)?

**Controversy:** Some rare clusters in published atlases may be doublets or low-quality cells misidentified as novel types [Xi & Li, Cell Syst 2021, DOI: 10.1016/j.cels.2020.11.008].

---

## 5. Open Questions, Disagreements, and Adoption Barriers

### Unresolved Scientific Questions

#### **How Much Technical Noise Is Biological Signal?**

**Question:** Dropout (zeros in scRNA-seq) is partly technical (low capture efficiency) and partly biological (genes truly off). Can we distinguish them?

**Current state:**
- Imputation methods (MAGIC, scVI) assume most zeros are technical and smooth expression values
- Skeptics argue imputation introduces false signals and smooths over true heterogeneity

**Where evidence would help:**
- Paired scRNA-seq + single-molecule FISH on the same cells to validate true expression vs. dropouts
- Benchmarking imputation on cells with known ground-truth expression

---

#### **Do Foundation Models Learn Biology or Dataset Artifacts?**

**Question:** Do Geneformer and scGPT learn true gene regulatory relationships, or do they memorize dataset-specific patterns (batch effects, preprocessing choices)?

**Current state:**
- Attention weights in Geneformer correlate with known transcription factor–target relationships from ChIP-seq [Theodoris et al., Nature 2023]
- **However**, zero-shot evaluation shows models underperform simpler baselines even on datasets seen during pretraining, suggesting pretraining objectives may not produce robust cell embeddings [Kedzierska et al., Genome Biol 2025]
- Gene expression reconstruction quality is poor: scGPT underperforms mean-value baseline; Geneformer shows modest gene-ranking correlation

**Where evidence would help:**
- Improved pretraining tasks that enhance gene and gene-expression representation
- Benchmarks reserved exclusively for evaluation, never used for pretraining (similar to LLM evaluation practices)

---

### Reproducibility Gaps

#### **Batch Effects Persist Despite Correction**

**Problem:** Even after Harmony, scVI, or Seurat integration, some biological differences are over-corrected (erased) or under-corrected (batch effects remain).

**Example:** Integrating fetal and adult immune cells may force them into shared clusters, erasing true developmental differences—or fail to mix them, leaving batch-specific clusters.

**Where evidence would help:**
- Gold-standard benchmarks with known cell-type labels across batches
- Consensus guidelines for tuning integration parameters

---

#### **Doublet Detection Is Imperfect**

**Problem:** Computational doublet detection (DoubletFinder, Scrublet) flags 1-10% of cells as doublets, but false-positive and false-negative rates are unknown.

**Example:** A novel cell type co-expressing markers of two lineages may be flagged as a doublet. Conversely, true doublets with similar marker overlap may pass filters.

**Where evidence would help:**
- Experimental validation: single-cell imaging before sequencing to count true doublets
- Benchmarking on mixtures of cell lines with known ground truth

---

### Adoption Barriers

#### **Cost Limits Large-Scale Experiments**

**Barrier:** 10x Chromium reagent costs ~$1,500/sample (2024 list price); core facility service rates $2,500-$3,500/sample including labor and QC. Profiling many samples with replicates can be cost-prohibitive.

**Workaround:** Newer multiplex options and targeted panels reduce per-sample costs but may sacrifice throughput or genome-wide coverage.

---

#### **Computational Expertise Required**

**Barrier:** Standard scRNA-seq analysis requires R or Python programming, understanding of clustering algorithms, and manual annotation of cell types. Many biologists lack this training.

**Workaround:** Point-and-click tools (Loupe Browser from 10x, Cellenics, BioTuring Browser) exist but are less flexible than code-based pipelines.

**Foundation models help:** Pre-trained annotation models (CellTypist, scGPT) reduce manual curation, but users must still run pipelines.

---

#### **Data Storage and Sharing**

**Barrier:** A single 10x Chromium run generates 10-50 GB of raw data. Atlas projects (millions of cells) generate terabytes. Storage costs and data-sharing infrastructure (SRA, GEO, cellxgene) are bottlenecks.

**Current solutions:** CELLxGENE hosts >50 million cells with standardized metadata and browser-based exploration. But many datasets remain unpublished or hard to access.

---

## 6. Where to Go Next: Learning Paths, Primary Literature, and Resources

### Learning Path for Newcomers

**Start here (no prior bioinformatics):**
1. **Concept:** "Single-cell RNA-seq" (BioAtlas glossary)
2. **Primer:** "Introduction to Single-Cell RNA Sequencing" (this document's simplified version)
3. **Video tutorial:** Harvard Chan Bioinformatics Core scRNA-seq workshop (YouTube)

**Intermediate (some R or Python):**
1. **Seurat tutorial:** [Satija Lab Seurat vignettes](https://satijalab.org/seurat/articles/pbmc3k_tutorial.html)
2. **Scanpy tutorial:** [Scanpy tutorials](https://scanpy.readthedocs.io/en/stable/tutorials.html)
3. **Benchmark paper:** Read Luecken et al., Nat Methods 2022 (integration benchmarking) to understand tradeoffs

**Advanced (computational method development):**
1. **Foundation models:** Read Theodoris et al., Nature 2023 (Geneformer), Cui et al., Nat Methods 2024 (scGPT), and Kedzierska et al., Genome Biol 2025 (zero-shot evaluation)
2. **Trajectory inference:** Read Saelens et al., Nat Biotechnol 2019 (comparison of 45 trajectory methods)
3. **Spatial integration:** Read Kleshchevnikov et al., Nat Biotechnol 2022 (cell2location for spatial mapping)

---

### Primary Literature (Key Papers)

**Foundational Methods:**
1. **Droplet-based scRNA-seq:** Macosko et al., Cell 2015, DOI: 10.1016/j.cell.2015.05.002 (Drop-seq)
2. **10x Chromium:** Zheng et al., Nat Commun 2017, DOI: 10.1038/ncomms14049 (Massively parallel digital transcriptional profiling of single cells)
3. **Smart-seq3:** Hagemann-Jensen et al., Nat Biotechnol 2020, DOI: 10.1038/s41587-020-0497-0

**Computational Pipelines:**
1. **Seurat:** Hao et al., Cell 2021, DOI: 10.1016/j.cell.2021.04.048
2. **Scanpy:** Wolf et al., Genome Biol 2018, DOI: 10.1186/s13059-017-1382-0

**Batch Correction:**
1. **Harmony:** Korsunsky et al., Nat Methods 2019, DOI: 10.1038/s41592-019-0619-0
2. **scVI:** Lopez et al., Nat Methods 2018, DOI: 10.1038/s41592-018-0229-2
3. **Benchmarking:** Luecken et al., Nat Methods 2022, DOI: 10.1038/s41592-021-01336-8

**Foundation Models:**
1. **Geneformer:** Theodoris et al., Nature 2023, DOI: 10.1038/s41586-023-06139-9
2. **scGPT:** Cui et al., Nat Methods 2024, DOI: 10.1038/s41592-024-02201-0
3. **Zero-shot evaluation:** Kedzierska et al., Genome Biol 2025, DOI: 10.1186/s13059-025-03574-x

**Cell Atlases:**
1. **Human Cell Atlas vision:** Regev et al., eLife 2017, DOI: 10.7554/eLife.27041
2. **Tabula Sapiens:** Tabula Sapiens Consortium, Science 2022, DOI: 10.1126/science.abl4896 (500,000 cells, 24 human organs)

---

### Technical Resources

**Public Datasets:**
- **CELLxGENE:** https://cellxgene.cziscience.com/ (93.6 million unique cells as of October 1, 2024, per Rood et al., Nucleic Acids Res 2025)
- **Single Cell Portal (Broad):** https://singlecell.broadinstitute.org/
- **Genecorpus-30M (Geneformer pretraining data):** https://huggingface.co/datasets/ctheodoris/Genecorpus-30M

**Software:**
- **Seurat:** https://satijalab.org/seurat/
- **Scanpy:** https://scanpy.readthedocs.io/
- **Cell Ranger (10x Genomics):** https://www.10xgenomics.com/support/software/cell-ranger
- **CellTypist:** https://www.celltypist.org/
- **Geneformer:** https://huggingface.co/ctheodoris/Geneformer
- **scGPT:** https://github.com/bowang-lab/scGPT

**Benchmarks:**
- **scRNA-seq integration benchmark:** Luecken et al., Nat Methods 2022 (85 integration tasks)
- **Differential expression benchmark:** Soneson & Robinson, Nat Methods 2018 (13 methods on simulated data)

---

### Where Evidence Would Clarify Disagreements

1. **Doublet detection accuracy:** Experimental validation on mixtures of barcoded cell lines
2. **Rare cell type validation:** Orthogonal methods (FISH, flow cytometry) on putative rare populations
3. **Foundation model improvements:** Better pretraining objectives; reserved benchmark datasets never used for training
4. **Optimal batch correction:** Consensus benchmarks with known ground truth cell labels across batches
5. **Imputation validity:** Paired scRNA-seq + single-molecule FISH to validate true zeros vs. dropouts

---

## Practical Questions BioAtlas Can Now Answer

**For experimentalists:**
- "Should I use 10x Chromium or Smart-seq3 for my experiment?" → Depends on throughput vs. isoform needs (see Section 3)
- "How many cells do I need to detect a rare cell type at 0.1% frequency?" → ~10,000-50,000 cells with caveats (see Section 5)
- "Can I integrate scRNA-seq from 10x and Smart-seq2 in one analysis?" → Yes, with Harmony or scVI (see Section 2)

**For computational biologists:**
- "Which clustering resolution should I use in Seurat?" → No universal answer; test multiple resolutions and validate with markers (see Section 5)
- "Should I use pseudobulk DESeq2 or Seurat's Wilcoxon test for differential expression?" → Pseudobulk if you have replicates (see Section 2)
- "Can foundation models annotate my cells without fine-tuning?" → Zero-shot performance is inconsistent; often underperforms simpler methods (see Section 3)

**For bioinformaticians evaluating methods:**
- "How do I benchmark a new integration method?" → Use Luecken et al. framework (mixing metrics + biological conservation)
- "Are foundation models better than classical annotation?" → Depends on setting; fine-tuned performance can be strong, but zero-shot performance underperforms baselines (see Section 3)

---

**End of Overview**
