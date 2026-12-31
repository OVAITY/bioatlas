# State of the Field: Foundation Models for Biology

**Field:** Artificial Intelligence / Computational Biology  
**Review Date:** 2026-12-31  
**Last Updated:** 2026-12-31  
**Reviewer:** BioAtlas Editorial Team

---

## Changelog

- **2026-12-31:** Evidence refresh since 2026-12-03. CASP17 official numerical results were posted and the Rome conference was held 1–5 December 2026; CASP17 assessment papers were not yet published. Protein-structure claims that previously stopped at CASP15 now point to the published CASP16 assessments and to the new Protein Structure Prediction overview. AlphaFold 3 access text updated: inference code relicensed to Apache 2.0 on 9 June 2026; weights remain under separate non-commercial terms. Geneformer validation label corrected to peer-reviewed, with independent zero-shot evaluations mixed or negative (Kedzierska et al., Genome Biol 2025, DOI: 10.1186/s13059-025-03574-x, PMID: 40251685). No other material change to the foundation-model claims reviewed on 2026-12-03.
- **2026-12-03 (second update):** Added CellGemma Spotlight section covering Google DeepMind's Dec 2026 perturbation-prediction model (564M cells, 49% biological signal recovery, GPNMB CAR T validation). Updated Major Releases table. Fixed scGPT table entry to use qualitative wording consistent with zero-shot evaluation critique.
- **2026-12-03:** Evidence review completed. All 17 unique DOI citations verified. No material changes to field state since last review (2026-12-02). All cited papers remain current and accurately represented. scGPT parameter count in this overview correct at context (~98B for ESM-3, described as largest; scGPT discussed in single-cell context).
- **2026-12-02:** Initial state-of-the-field overview created. Covers foundation models for proteins, genomics, and single-cell biology through late 2024/early 2025 developments. All major claims cited to peer-reviewed literature or validated preprints.

---

## 1. What Foundation Models in Biology Study and Why It Matters

### Field Definition

**Foundation models** in biology are large-scale neural networks pretrained on vast corpora of biological data (DNA sequences, protein sequences, single-cell transcriptomes, protein structures) using self-supervised learning objectives. These models learn generalizable representations of biological entities—genes, proteins, genomes, cells—that can be adapted ("fine-tuned") to diverse downstream tasks with limited task-specific data.

The term "foundation model" originates from AI research and denotes models trained at scale on broad data that serve as a foundation for many applications, as exemplified by GPT-3 in natural language and CLIP in vision [Li et al., Brief. Bioinform. 2024, DOI: 10.1093/bib/bbae548]. In biology, foundation models address long-standing challenges:

1. **Data scarcity for supervised learning:** Most biological questions have limited labeled examples (e.g., functional annotations for rare proteins, perturbation responses in specific cell types). Pretraining on unlabeled sequence or expression data enables transfer learning to data-scarce tasks.
   
2. **Representation learning:** Biological entities have complex, high-dimensional properties. Models learn to encode these into embeddings that capture functional, structural, and evolutionary relationships without explicit supervision.

3. **Generalization across modalities and organisms:** A single pretrained model can often generalize to tasks involving different data types (sequence, structure, function) or organisms (human, mouse, bacteria) if pretrained on sufficiently diverse data.

### Why It Matters

Foundation models have delivered step-change improvements in:

- **Protein structure prediction:** AlphaFold 2 (2020) achieved near-experimental accuracy for many proteins, revolutionizing structural biology [Jumper et al., Nature 2021, DOI: 10.1038/s41586-021-03819-2]. AlphaFold 3 (2024) extended this to protein–nucleic acid, protein–small molecule, and covalently modified complexes [Abramson et al., Nature 2024, DOI: 10.1038/s41586-024-07487-w].

- **Protein design:** Models like ESM-3 and RFdiffusion can generate novel proteins with specified functions, including functional proteins divergent from natural sequences by hundreds of millions of years of evolution [Hayes et al., Science 2025, DOI: 10.1126/science.ads0018; Krishna et al., Science 2024, DOI: 10.1126/science.adl2528].

- **Genomic function prediction:** Transformer models trained on whole genomes (Evo, Nucleotide Transformer) predict regulatory elements, variant effects, and can generate synthetic genomes [Nguyen et al., Science 2024, DOI: 10.1126/science.ado9336].

- **Single-cell analysis:** Foundation models (Geneformer, scGPT) enable cell-type annotation, perturbation prediction, and gene network inference with limited data [Theodoris et al., Nature 2023, DOI: 10.1038/s41586-023-06139-9; Cui et al., Nature Methods 2024, DOI: 10.1038/s41592-024-02201-0].

These capabilities are reshaping drug discovery, synthetic biology, disease modeling, and basic biological research by enabling computational prediction and design at scales previously requiring extensive experimentation.

### Prerequisites & Vocabulary

**Essential Concepts:**
- **Self-supervised learning:** Training objective that generates labels from the data itself (e.g., predict masked amino acids from surrounding context) without manual annotation
- **Transfer learning:** Using a model pretrained on a large general dataset and fine-tuning it on a smaller task-specific dataset
- **Embedding:** A learned numerical vector representation of a biological entity (gene, protein, cell) that encodes its properties
- **Transformer:** Neural network architecture using self-attention mechanisms to model relationships among all elements of an input sequence simultaneously
- **Pretraining corpus:** The large-scale dataset used for initial self-supervised training (e.g., UniProt for proteins, 1000 Genomes for human DNA)
- **Fine-tuning:** Supervised training of a pretrained model on a specific downstream task (e.g., enzyme function classification)
- **Zero-shot prediction:** Using a pretrained model for a task without any task-specific training, relying only on learned representations
- **Generative model:** A model that can sample new sequences or structures (design), not just predict properties of existing ones

**Recommended Background:**
- Understanding of protein sequence and structure basics (primary, secondary, tertiary structure)
- Familiarity with DNA/RNA sequence notation and gene expression
- Basic machine learning concepts (supervised vs unsupervised learning, overfitting, train/test splits)
- Awareness of biological databases (UniProt, PDB, GenBank, single-cell atlases)

---

## 2. What Researchers Can Reliably Do Today

### Established Capabilities (Independently Validated, Routine Use)

#### **Protein Structure Prediction**

**What works:**
- **Single-chain protein structure prediction** with AlphaFold 2 achieves near-experimental accuracy for most proteins. In CASP15 (2022), over 90% of best-model predictions had Cα RMSD below 3 Å, and 40% below 1 Å [Kryshtafovych et al., Proteins 2023, DOI: 10.1002/prot.26617]. Note: These are best predictions across all participating groups, not default AlphaFold2 runs. The same CASP15 overview states that standard AlphaFold 2 with default parameters produced the highest-quality result for about two-thirds of targets.
- **CASP16 (2024), assessed in papers published 2025–2026:** single-domain fold prediction was described as nearly solved, with no significant further gain in monomer agreement versus experiment, consistent with a plateau near experimental uncertainty [Yuan et al., Proteins 2026, DOI: 10.1002/prot.70031; Kryshtafovych et al., Proteins 2026, DOI: 10.1002/prot.70076]. Full treatment: [Protein Structure Prediction overview](/structures/protein-structure-prediction-overview).
- **Accuracy is reliable when:**
  - The protein has homologs in sequence databases (not orphan proteins)
  - Structure is globular and folded (not intrinsically disordered)
  - AlphaFold's predicted Local Distance Difference Test (pLDDT) scores are >70 (high confidence regions)
- **Routine use:** AlphaFold 2 is integrated into laboratory workflows for homology modeling, epitope mapping, and experimental design. The AlphaFold Protein Structure Database provides >200 million predicted structures.

**Evidence:**
- CASP15 independent assessment: AlphaFold-based methods dominated single-protein structure prediction [Kryshtafovych et al., Proteins 2023, DOI: 10.1002/prot.26617]
- Experimental validation: AlphaFold predictions guide X-ray crystallography molecular replacement, cryo-EM model building, and structure-based drug design across hundreds of published studies

**Limitations:**
- **Intrinsically disordered regions** (IDRs) are poorly predicted; pLDDT scores correctly indicate low confidence
- **Orphan proteins** with no sequence homologs have lower accuracy (median TM-score ~0.5 vs >0.9 for proteins with strong MSAs)
- **Conformational ensembles** are not explicitly modeled; AlphaFold outputs a single static structure, though some conformational variability emerges across different random seeds

#### **Protein Complex Prediction**

**What works:**
- **Homomeric and heteromeric protein complexes** are predicted with moderate-to-high accuracy by AlphaFold-Multimer (2021) and AlphaFold 3 (2024). CASP15 showed substantial improvement in complex modeling, though accuracy is generally below single-chain predictions.
- **AlphaFold 3 extends to protein–nucleic acid, protein–ligand, and modified proteins:** outperformed AutoDock Vina in CAMEO blind ligand-docking evaluation [Abramson et al., Nature 2024, DOI: 10.1038/s41586-024-07487-w]

**Evidence:**
- AlphaFold 3 validation on PDB test set: 76% protein–ligand predictions have ligand RMSD <2 Å (vs 52% for AutoDock Vina); 65% interface accuracy for protein–nucleic acid complexes [Abramson et al., Nature 2024, DOI: 10.1038/s41586-024-07487-w]
- Independent CAMEO assessment confirms superior protein–ligand docking accuracy

**Limitations:**
- **Interface confidence estimates** (PAE, pIDDT) are slightly less reliable than monomer confidence scores
- **Protein–small molecule predictions** depend on computed interaction energies; accuracy is higher for tight-binding ligands
- **Large complexes** (>10 chains) remain challenging; computational cost scales with chain count

#### **Protein Function Prediction from Sequence**

**What works:**
- **Protein language models** (ESM-2, ProtBERT, ProtTrans) provide embeddings that improve function annotation. ESM-2 650M-parameter model achieves state-of-the-art on CAFA (Critical Assessment of Protein Function Annotation) tasks [Lin et al., Science 2023, DOI: 10.1126/science.ade2574].
- **Zero-shot fitness prediction:** ESM-1v predicts mutation effects on protein fitness without training on specific proteins, correlating with deep mutational scanning experiments (Spearman ρ ~0.5-0.7) [Meier et al., ICML 2021].

**Limitations:**
- **Function ontology is coarse:** GO (Gene Ontology) terms are broad; predictions often miss fine-grained functional distinctions
- **Novel functions** not well-represented in training data are poorly predicted
- **Organism-specific context** is not captured (e.g., subcellular localization, post-translational modifications specific to mammalian cells)

#### **Genomic Variant Effect Prediction**

**What works:**
- **Nucleotide Transformer** (up to 2.5B parameters, trained on 3,202 human genomes and 850 multi-species genomes) improves variant prioritization and regulatory-element prediction even with limited task-specific data [Dalla-Torre et al., Nature Methods 2024, DOI: 10.1038/s41592-024-02523-z].
- **Enformer** (2021) predicts gene expression from DNA sequence and ranks noncoding variants by predicted expression change; validated on eQTL (expression quantitative trait loci) datasets [Avsec et al., Nature Methods 2021, DOI: 10.1038/s41592-021-01252-x].

**Evidence:**
- Nucleotide Transformer matched or outperformed specialized methods on 11 of 18 genomic tasks when using embeddings directly (zero-shot), and 15 of 18 after fine-tuning [Dalla-Torre et al., Nature Methods 2024, DOI: 10.1038/s41592-024-02523-z]

**Limitations:**
- **Noncoding variants** in regions with weak evolutionary constraint are harder to interpret
- **Tissue-specific effects** require tissue-matched training data or fine-tuning
- **Rare variants** are underrepresented in training genomes, limiting transferability

#### **Single-Cell Analysis**

**What works:**
- **Cell-type annotation after fine-tuning:** scGPT and Geneformer show strong performance on cell-type annotation after fine-tuning on dataset-specific labels; however, independent zero-shot evaluation shows both models underperform simpler baselines (HVG, Harmony, scVI) [Cui et al., Nature Methods 2024, DOI: 10.1038/s41592-024-02201-0; Theodoris et al., Nature 2023, DOI: 10.1038/s41586-023-06139-9; Kedzierska et al., Genome Biol 2025, DOI: 10.1186/s13059-025-03574-x].
- **Batch integration:** Foundation models learn cell embeddings that can integrate across batches, donors, and technologies after fine-tuning
- **Perturbation prediction:** Geneformer fine-tuned on small-molecule or genetic perturbation datasets shows correlation with observed gene-expression changes [Theodoris et al., Nature 2023, DOI: 10.1038/s41586-023-06139-9]

**Evidence:**
- scGPT fine-tuned performance: Cui et al. 2024 reports high performance on multiple scRNA-seq datasets after task-specific fine-tuning
- Geneformer attention weights correlate with known transcription factor–target relationships from ChIP-seq [Theodoris et al., Nature 2023]
- **Critical evaluation:** Kedzierska et al. 2025 zero-shot evaluation shows both models underperform HVG, Harmony, and scVI baselines across multiple datasets

**Limitations:**
- **Rare cell types** are underrepresented in pretraining data; accuracy drops for cell types <0.1% of training corpus
- **Cross-species transfer** is limited; models trained on human cells do not reliably annotate mouse or zebrafish without fine-tuning
- **Gene-regulatory network inference** remains noisy; Geneformer identifies broad network hierarchy but misses fine-grained cis-regulatory elements

---

## 3. Leading Approaches: Architectures, Use Cases, Strengths, Limitations

### Protein Structure & Design Models

#### **AlphaFold 2 (2020) and AlphaFold 3 (2024)**

**Architecture:** Evoformer (attention + structure module) with iterative refinement; trained on PDB + UniProt MSAs  
**Developer:** Google DeepMind  
**Reference:** [Jumper et al., Nature 2021, DOI: 10.1038/s41586-021-03819-2; Abramson et al., Nature 2024, DOI: 10.1038/s41586-024-07487-w]

**Use Cases:**
- Single-chain protein structure prediction (AlphaFold 2)
- Protein–protein, protein–nucleic acid, protein–ligand complex prediction (AlphaFold 3)
- Homology modeling, molecular replacement for X-ray crystallography, antibody–antigen structure prediction

**Strengths:**
- Achieves near-experimental accuracy (<1.5 Å Cα RMSD) for well-folded domains with strong MSAs
- Confidence estimates (pLDDT, PAE) correlate with accuracy; reliable for filtering predictions
- Openly accessible via AlphaFold Protein Structure Database and ColabFold
- AlphaFold 3 handles post-translational modifications, non-standard amino acids, small molecules

**Limitations:**
- Requires multiple sequence alignments (MSAs); accuracy degrades for orphan proteins or rapidly evolving sequences
- Does not model conformational dynamics or allosteric transitions
- AlphaFold 3 ligand-binding predictions depend on ligand chemistry; accuracy lower for flexible or weakly binding ligands
- AlphaFold 3 access is split: inference code was relicensed to Apache 2.0 on 9 June 2026 (release v3.0.3), but model parameters remain under separate non-commercial terms ([AlphaFold 3 repository](https://github.com/google-deepmind/alphafold3); [v3.0.3 notes](https://github.com/google-deepmind/alphafold3/releases/tag/v3.0.3))

**Evidence:**
- CASP14 and CASP15 assessments: AlphaFold 2 ranked first for single-chain prediction [Jumper et al., Nature 2021; Kryshtafovych et al., Proteins 2023]
- AlphaFold 3 CAMEO evaluation: outperformed AutoDock Vina for protein–ligand docking [Abramson et al., Nature 2024]

---

#### **RoseTTAFold All-Atom (RFAA, 2024)**

**Architecture:** 3-track transformer (1D sequence, 2D pairwise, 3D coordinate) with atom-bond graph representation for small molecules  
**Developer:** Baker Lab (University of Washington)  
**Reference:** [Krishna et al., Science 2024, DOI: 10.1126/science.adl2528]

**Use Cases:**
- Protein structure prediction (accuracy comparable to AlphaFold 2)
- Protein–ligand, protein–nucleic acid, protein–metal, covalently modified protein complexes
- De novo binder design to small molecules using RFdiffusion All-Atom

**Strengths:**
- Unified framework for proteins, nucleic acids, small molecules, ions, and modifications
- Open weights and code (GitHub: baker-laboratory/RoseTTAFold-All-Atom)
- Confidence estimates (PAE, pIDDT) provided; correlate with accuracy
- Integrates with RFdiffusion for generative protein design

**Limitations:**
- Ligand-docking accuracy slightly below AlphaFold 3 on some benchmarks (but competitive)
- Protein–small molecule predictions sensitive to ligand similarity to training set (Tanimoto <0.5 drops accuracy)
- Covalent-modification accuracy ~46% at <2.5 Å RMSD (improves to ~70% for common PTMs like phosphorylation)

**Evidence:**
- CAMEO blind ligand-docking: RFAA outperformed baseline docking pipelines [Krishna et al., Science 2024]
- Experimental validation: designed heme-binding protein crystal structure matched computational model at 0.86 Å Cα RMSD [Krishna et al., Science 2024]

---

#### **ESM-3 (2024)**

**Architecture:** 98-billion-parameter multimodal masked language model; jointly models protein sequence, structure (via VQ-VAE tokenization of 3D coordinates), and function (via InterPro annotations)  
**Developer:** EvolutionaryScale  
**Reference:** [Hayes et al., Science 2025, DOI: 10.1126/science.ads0018]

**Use Cases:**
- Protein sequence generation conditioned on structure and/or function
- Zero-shot structure prediction from sequence (comparable to ESMFold)
- Chain-of-thought prompting for protein design (e.g., "generate a fluorescent protein")

**Strengths:**
- Can follow complex multimodal prompts (e.g., specify sequence motif + desired fold + function annotation)
- Generates novel proteins far from training data: synthesized a fluorescent protein 58% identical to known FPs (estimated 500 million years of divergence) [Hayes et al., Science 2025]
- Trained on 2.78 billion proteins (1.07×10²⁴ FLOPs), largest protein foundation model to date

**Limitations:**
- **Hallucination:** Some generated sequences do not fold or lack intended function; success rate for synthesized designs varies (11 tested, 1 bright fluorescent protein validated)
- **Structure tokenization lossy:** VQ-VAE discretization of 3D coordinates loses sub-angstrom detail
- **Expensive inference:** 98B parameters require substantial compute for generation
- **Weights partially restricted:** As of the bioRxiv preprint (July 2024), EvolutionaryScale released a smaller open-weight model (details vary by version); the 98B-parameter model is accessible via API only

**Evidence:**
- Experimental validation: EvGFP fluorescent protein (58% identity to known GFPs) is functional and bright [Hayes et al., Science 2025]
- Zero-shot structure prediction: ESM3-structural predictions correlate with experimental structures (pLDDT-weighted TM-score ~0.8 for high-confidence regions)

**When comparisons are unreliable:**
- **Dataset contamination unclear:** ESM-3 training set overlaps with public sequence databases; held-out test set construction not fully detailed, so true generalization may be overestimated
- **Function-annotation quality varies:** InterPro terms vary in reliability; model inherits annotation noise

---

### Genomic Foundation Models

#### **Evo (2024)**

**Architecture:** 7-billion-parameter StripedHyena (hybrid multi-head attention + gated convolution) with 131,072 bp context length at single-nucleotide resolution  
**Developer:** Arc Institute, Stanford, Together AI  
**Reference:** [Nguyen et al., Science 2024, DOI: 10.1126/science.ado9336]

**Use Cases:**
- Zero-shot prediction of gene function, promoter activity, variant effects across DNA, RNA, and protein modalities
- Generative design of CRISPR-Cas systems, transposable elements, and synthetic genomes (>650 kb)
- Genome-scale modeling: Evo generates plausible prokaryotic and phage genomes with realistic gene architecture

**Strengths:**
- **Long context:** 131k nucleotides enable modeling of full operons, regulatory regions, and small genomes
- **Multimodal:** Trained on whole genomes; learns DNA → RNA → protein without explicit supervision
- **Scaling laws:** Demonstrated for genomic models, paralleling NLP trends (larger models + more data = better performance)
- **Experimental validation:** Evo-generated CRISPR-Cas9 (EvoCas9-1, 73% identity to natural Cas9) cuts DNA in vitro comparably to commercial Cas9; Evo-generated IS200/IS605 transposons are functional [Nguyen et al., Science 2024]

**Limitations:**
- **Hallucination at genome scale:** Generated genomes contain plausible genes but lack some essential functions (e.g., incomplete metabolic pathways)
- **Prokaryote-focused:** Trained on 2.7M prokaryotic and phage genomes; eukaryotic genomes (with introns, complex regulation) not modeled
- **Single-nucleotide resolution costly:** Inference at 131k context is GPU-intensive (~hours for megabase generation)
- **Fitness prediction limited:** Evo predicts fitness effects of mutations but does not capture organism-specific selection pressures (e.g., host immune escape)

**Evidence:**
- Zero-shot CRISPR-Cas9 generation: 11 Cas9 variants synthesized; best variant (EvoCas9-1) achieved cutting efficiency comparable to commercial Cas9 [Nguyen et al., Science 2024]
- Transposon validation: IS200 and IS605 Evo-generated systems showed transposition activity in bacterial assays [Nguyen et al., Science 2024]

**When comparisons are unreliable:**
- **Training-data overlap:** Evo trained on 2.7M genomes; test-set sequences may have homologs in training data, inflating zero-shot performance
- **Functional validation incomplete:** Only a small fraction of Evo-generated sequences tested experimentally; broader success rates unknown

---

#### **Nucleotide Transformer (2024)**

**Architecture:** Transformer encoder (up to 2.5B parameters, various model sizes: 50M-2.5B) trained on either 3,202 diverse human genomes OR 850 genomes from multiple species  
**Developer:** InstaDeep, NVIDIA  
**Reference:** [Dalla-Torre et al., Nature Methods 2024, DOI: 10.1038/s41592-024-02523-z]

**Use Cases:**
- Variant-effect prediction (pathogenicity scoring, eQTL prioritization)
- Regulatory-element classification (enhancers, promoters, splice sites)
- Genomic-sequence representation learning for downstream tasks (e.g., fine-tuning on disease-specific variants)

**Strengths:**
- **Transfer learning:** Pretrained embeddings improve performance on 11 of 18 genomic tasks without fine-tuning; 15 of 18 after fine-tuning [Dalla-Torre et al., Nature Methods 2024]
- **Attention on regulatory elements:** Models learn to attend to key genomic features (enhancers, TF binding sites) without supervision
- **Multi-species model available:** 850-genome model generalizes across species (human, mouse, zebrafish, etc.)

**Limitations:**
- **Context length limited:** 6,000 nucleotides (some models); cannot capture long-range regulatory interactions (e.g., distal enhancers >10 kb away)
- **Noncoding-region accuracy lower than coding regions:** Performance drops for intergenic and intron variants
- **Tissue specificity not modeled:** Predictions are genome-wide; tissue-specific regulatory logic requires task-specific fine-tuning

**Evidence:**
- Benchmarked on 18 genomic tasks: matched or exceeded domain-specific models on variant-effect prediction, histone modification prediction, and enhancer classification [Dalla-Torre et al., Nature Methods 2024]

---

### Single-Cell Foundation Models

#### **Geneformer (2023)**

**Architecture:** 10M-parameter transformer pretrained on 29.9 million human single-cell transcriptomes; uses rank-value encoding (genes ranked by expression normalized across corpus)  
**Developer:** Broad Institute, Gladstone Institutes  
**Reference:** [Theodoris et al., Nature 2023, DOI: 10.1038/s41586-023-06139-9]

**Use Cases:**
- Cell-type annotation, batch integration, chromatin-state prediction
- Gene-network inference: attention weights encode transcription-factor hierarchy
- Perturbation-response prediction (drug or genetic perturbation)
- Therapeutic-target identification (fine-tuned on disease models)

**Strengths:**
- **Context-aware:** Rank encoding captures cell-state-specific gene importance
- **Interpretable attention:** Learned attention weights align with known TF-target relationships and ChIP-seq data [Theodoris et al., Nature 2023]
- **Sample-efficient:** Fine-tuning on <1,000 labeled cells often achieves >90% accuracy on cell-type annotation
- **Experimental validation:** Identified candidate therapeutic targets for cardiomyopathy; predictions validated in iPSC-derived cardiomyocytes [Theodoris et al., Nature 2023]

**Limitations:**
- **Rank encoding lossy:** Does not preserve absolute expression levels; relative ranking prioritizes highly variable genes
- **Training data bias:** Pretrained on normal (non-disease) human cells; performance on disease states or model organisms requires fine-tuning
- **Gene-network predictions coarse:** Identifies broad regulatory hierarchy but misses cis-regulatory element details

**Evidence:**
- Original-paper tasks: Geneformer outperformed task-specific models on chromatin-state prediction, isoform-choice prediction, and perturbation-response tasks in the Nature 2023 study [Theodoris et al., Nature 2023]. **Evidence label:** peer-reviewed.
- Independent zero-shot evaluation: Geneformer cell embeddings underperformed HVG, Harmony, and scVI on the clustering metrics reported by Kedzierska et al. [Genome Biol 2025, DOI: 10.1186/s13059-025-03574-x]. **Evidence label:** peer-reviewed; independent evaluations mixed/negative for zero-shot.
- Cardiomyopathy target validation: Fine-tuned Geneformer predicted that *TEAD4* downregulation improves cardiomyocyte function; experimentally confirmed in iPSC model [Theodoris et al., Nature 2023]

---

#### **scGPT (2024)**

**Architecture:** Generative pretrained transformer (33 million human cells); treats genes as tokens, expression values as binned categorical inputs; uses CLS token for cell embeddings  
**Developer:** University of Toronto (Bo Wang lab)  
**Reference:** [Cui et al., Nature Methods 2024, DOI: 10.1038/s41592-024-02201-0]

**Use Cases:**
- Cell-type annotation, batch integration, multi-omic integration (RNA + ATAC)
- Perturbation-response prediction, gene-network inference
- Zero-shot transfer across tissues and datasets

**Strengths:**
- **Largest single-cell pretraining corpus at time of publication:** 33 million human cells from 51 tissues, 441 studies (CELLxGENE, May 2023 release)
- **Multi-omic:** Handles scRNA-seq and scATAC-seq jointly
- **Fine-tuned performance:** Strong performance on cell-type annotation after fine-tuning on dataset-specific labels [Cui et al., Nature Methods 2024]
- **Openly available:** Code and weights on GitHub (bowang-lab/scGPT) under MIT License

**Limitations:**
- **Zero-shot performance:** Underperforms simpler baselines (HVG, Harmony, scVI) in zero-shot evaluation [Kedzierska et al., Genome Biol 2025]
- **Species-specific:** Pretrained on human cells; mouse or other species require separate pretraining or domain adaptation
- **Expression-binning discretization:** Binning expression into categorical tokens loses continuous resolution

**Evidence:**
- Fine-tuned performance: Cui et al. 2024 reports high accuracy, precision, and F1 scores on multiple scRNA-seq datasets after task-specific fine-tuning
- Multi-omic integration: scGPT jointly embeds RNA and ATAC modalities; validated on SNARE-seq (joint RNA/ATAC) datasets [Cui et al., Nature Methods 2024]
- Zero-shot evaluation: Kedzierska et al. 2025 shows scGPT underperforms baselines on most datasets

---

#### **Spotlight: CellGemma (2026)** {#cellgemma-spotlight}

**Architecture:** Gemma 4 E4B decoder-only transformer (4.5B effective parameters) with extended vocabulary of 20,000 human protein-coding gene tokens; two-stage system predicting residual gene changes + dataset-specific MLP decoders  
**Developer:** Google DeepMind  
**Reference:** Wang, Mahmoudieh, Zhu et al., "Predicting Transcriptional Responses to Diverse Perturbations with CellGemma," alphaXiv (submitted Dec 1, 2026); Azizi & Barral, Google DeepMind Blog (Dec 1, 2026)

**What It Is:**

CellGemma is an open foundation model for predicting how human cells respond to perturbations: small-molecule drugs, CRISPR genetic edits, cytokines, and clinical treatments. Unlike conversational language models, CellGemma operates on **cells as sentences**—representing each cell as a ranked list of its top 1,000 expressed genes. Each gene is encoded as a single dedicated token (not split into subword pieces), preserving gene identity and enabling compact biological context.

**Key Innovation:** Rather than predicting full post-perturbation expression profiles, CellGemma predicts only the **residual**—the perturbation-specific shift beyond a dataset-wide mean-shift baseline. This isolates treatment-driven changes and focuses learning on context-specific variation. The model outputs a ranked list of differentially expressed genes (`+GENE` for upregulated, `-GENE` for downregulated), which lightweight dataset-specific decoders convert into continuous expression and log-fold change values.

![CellGemma architecture diagram: cells as sentences flow through Gemma 4 E4B to predict residual gene changes](/assets/cellgemma-diagram.svg)

*Figure: CellGemma's two-stage pipeline. Stage 1 predicts ranked residual gene tokens; Stage 2 dataset-specific decoders reconstruct continuous expression. Original diagram created for BioAtlas.*

**Training Data:**
- **Pretraining:** 564 million single-cell profiles (500 billion tokens) from scBaseCount, Human Cell Atlas (HCA), and CELLxGENE on non-perturbation tasks (cell-type annotation)
- **Fine-tuning:** 10 perturbation datasets spanning 15,905 perturbations across 235 cell lines and 20 tissue lineages:
  - Small molecules: Tahoe, L1000, EmeraldBay, SciPlex
  - CRISPR: Nadig/Replogle (HepG2, Jurkat, K562, RPE1), VCC, Norman (combinatorial perturbations)
  - Cytokines & clinical: Parse, Dong, TISCH (patient tumor datasets)

**Benchmark Performance:**

CellGemma was evaluated on 32 held-out generalization splits (unseen perturbations, unseen drug mechanisms, unseen donors, unseen cell lines, unseen gene combinations). Metric: Pearson Δ (differential expression correlation).

**Key result:** CellGemma recovers **49% of achievable biological signal**, compared with 33% for a population-mean baseline and 31% for the best broad-coverage published model. It is the only model in the study to surpass the population-mean baseline across all 32 benchmark evaluations.

Selected benchmark results (Pearson Δ ± std):
- **Tahoe** (small molecules, unseen perturbation): 0.56 ± 0.02 (baseline: 0.26 ± 0.02)
- **EmeraldBay** (unseen mechanism): 0.34 ± 0.02 (baseline: 0.08 ± 0.01)
- **Norman** (combinatorial CRISPR, both genes seen): 0.74 ± 0.02 (baseline: 0.53 ± 0.05)
- **TISCH** (patient tumors, cross-study): 0.28 ± 0.02 (baseline: 0.05 ± 0.01)

**Experimental Validation:**

**GPNMB CAR T cell sensitization (thyroid carcinoma):**  
CellGemma was used to perform genome-wide CRISPR screens (~20,000 genes) and chemical screens (15,000 compounds) to identify modulators of GPNMB, a tumor-associated antigen targeted by CAR T cells. Thyroid carcinoma cell lines with low/undetectable GPNMB were tested.

- **Virtual screening:** CellGemma prioritized candidate drugs predicted to increase GPNMB expression
- **Wet-lab validation:** Several prioritized drugs (not in training/evaluation data) successfully increased GPNMB surface protein expression on tumor cells
- **Functional assay:** Pretreating tumor cells with these drugs before co-culturing with human GPNMB CAR T cells eliminated the tumor cells; CAR T cells alone could not kill the untreated cells

**Evidence label:** Proof-of-concept experimental validation in human thyroid cancer cell lines (not patient-derived; cell-line specific effects observed). No independent replication yet.

**Open Weights & License:**

- **Availability:** Open weights on Hugging Face (`google/cellgemma-e4b`) and Kaggle Models
- **License:** Apache 2.0
- **Hardware:** Runs on a single modern workstation GPU; optimized for accessibility

**Use Cases:**
- Virtual drug screening and target prioritization before physical lab experiments
- Predicting cell responses to combinatorial perturbations (e.g., drug + genetic knockout)
- Modeling patient tumor responses to candidate treatments using baseline expression profiles
- Identifying backup survival pathways and resistance mechanisms

**Strengths:**
- **First broad-coverage model to beat mean-shift baseline** across diverse perturbation types (small molecules, CRISPR, cytokines, clinical)
- **Gene-native tokenization:** Each gene is a single token, preserving biological identity
- **Residual prediction:** Focuses on perturbation-specific changes, not shared background responses
- **Lightweight & accessible:** 4.5B effective parameters; runs on single GPU
- **Experimental validation:** GPNMB CAR T sensitization proof-of-concept

**Limitations:**
- **Dataset-specific decoders required:** Continuous expression reconstruction depends on dataset-matched decoders; applying to new assays with different normalization requires retraining the decoder
- **Human-only:** Pretrained on human single-cell data; transfer to model organisms not demonstrated
- **Not for clinical use:** CellGemma is intended strictly for research purposes and must not be used for clinical diagnosis, patient care, or medical decision-making
- **Validation scope:** Experimental validation limited to one cancer biology use case (GPNMB/CAR T); broader validation campaigns needed

**Evidence:**
- **Benchmarking:** Wang et al. (alphaXiv 2026) reports 32 held-out evaluations across 10 datasets; CellGemma outperforms eight competing methods
- **Wet-lab validation:** GPNMB expression increases and CAR T killing enhancement confirmed in thyroid carcinoma cell lines (reported in Wang et al. and DeepMind blog)
- **Independent replication:** None yet (model released Dec 1, 2026)

**Comparison to scGPT and Geneformer:**

| Model | Release | Training Cells | Task Focus | Key Strength | Key Limitation |
|-------|---------|---------------|------------|-------------|---------------|
| **Geneformer** | May 2023 | 29.9M (human) | Cell-type annotation, gene networks, perturbation prediction | Interpretable attention; experimental cardiomyopathy validation | Rank encoding lossy; human-only |
| **scGPT** | Feb 2024 | 33M (human) | Cell-type annotation, batch integration, multi-omic | Multi-omic (RNA+ATAC); openly available | Zero-shot underperforms baselines; binning loses resolution |
| **CellGemma** | Dec 2026 | 564M (human) | Perturbation response prediction | Only model to beat mean baseline on all benchmarks; lightweight GPU | Requires dataset-specific decoders; no cross-species |

**Where comparisons are unreliable:**
- **Task mismatch:** scGPT and Geneformer focused on cell-type annotation; CellGemma optimized for perturbation prediction. Direct performance comparisons only valid on shared perturbation benchmarks (Norman combinatorial CRISPR, clinical datasets)
- **Pretraining scale:** CellGemma trained on 19× more cells than scGPT; unclear how much performance gain is from scale vs. architecture vs. residual prediction strategy
- **Evaluation recency:** CellGemma benchmarks use 2026 datasets; some were unavailable when scGPT/Geneformer published (2023-2024)

**What still needs validation:**
- Independent replication of benchmark results and GPNMB experimental findings
- Performance on cross-species perturbations (mouse, non-human primates)
- Generalization to rare perturbation types (e.g., epigenetic modifiers, viral infection, hypoxia)
- Mechanistic interpretability: does the model learn biological pathways, or statistical correlations?
- Failure modes and hallucination rates (when does the model predict non-biological responses?)

---

## 4. Recent Developments (2023-2026) and Validation Status

### Major Releases

| Model | Release Date | Validation Status | Key Advance |
|-------|--------------|-------------------|-------------|
| **AlphaFold 3** | May 2024 | Peer-reviewed (Nature 2024) | Protein–ligand, protein–RNA complexes; outperformed docking tools in blind tests |
| **ESM-3** | 2024 (preprint), 2025 (Science) | Peer-reviewed (Science 2025) | 98B-parameter multimodal model; generated novel fluorescent protein (experimental validation) |
| **Evo** | Nov 2024 | Peer-reviewed (Science 2024) | 7B-parameter genomic model; 131k context; generated functional CRISPR systems (experimental validation) |
| **RoseTTAFold All-Atom** | Mar 2024 | Peer-reviewed (Science 2024) | Unified biomolecular prediction; designed functional heme binder (crystal structure validated) |
| **CellGemma** | Dec 2026 | alphaXiv preprint (Dec 2026) | 564M-cell perturbation model; only broad-coverage model to beat mean baseline (49% signal vs 33%); GPNMB CAR T validation |
| **scGPT** | Feb 2024 | Peer-reviewed (Nature Methods 2024); independent zero-shot evaluations mixed/negative (Kedzierska et al., Genome Biol 2025) | 33M-cell single-cell foundation model; strong fine-tuned performance; zero-shot often below baselines |
| **Geneformer** | May 2023 | Peer-reviewed (Nature 2023); independent zero-shot evaluations mixed/negative (Kedzierska et al., Genome Biol 2025) | 30M-cell model; interpretable attention; cardiomyopathy target validation; zero-shot cell embeddings often below HVG, Harmony, and scVI |
| **Nucleotide Transformer** | Nov 2024 | Journal (Nature Methods 2024) | 2.5B-parameter DNA model; transfer learning for variant prioritization |

### What Still Needs Validation

1. **Long-term generalization of generative models:**
   - ESM-3, Evo, RFdiffusion generate novel sequences, but only small fractions have been experimentally tested
   - **Unknown:** Success rates for broader design tasks (e.g., enzyme catalysis, membrane proteins, eukaryotic gene regulation)
   - **Needed:** Systematic experimental campaigns testing hundreds of model outputs across diverse tasks

2. **Cross-species transfer:**
   - Most single-cell models pretrained on human cells
   - **Unknown:** Whether models transfer to mouse, zebrafish, or model organisms without fine-tuning
   - **Needed:** Benchmarks on multi-species datasets (e.g., Tabula Sapiens vs Tabula Muris)

3. **Protein dynamics and conformational ensembles:**
   - AlphaFold, RoseTTAFold output static structures; some conformational variability emerges across random seeds, but not explicitly modeled
   - **Unknown:** Whether structure predictions capture functionally relevant conformational states (e.g., active vs inactive kinase states)
   - **Needed:** Validation against NMR ensembles, MD simulations, and experimentally determined apo/holo structures

4. **Genomic models on eukaryotic genomes:**
   - Evo trained on prokaryotes; Nucleotide Transformer on human, but intron splicing, chromatin structure, and distal enhancers not fully captured
   - **Unknown:** Whether similar architectures scale to multi-megabase eukaryotic contexts (e.g., full human chromosomes)
   - **Needed:** Eukaryotic foundation models with longer context (>1 Mb) and intron/exon awareness

5. **Hallucination and failure modes:**
   - Generative models (ESM-3, Evo, RFdiffusion) produce non-functional outputs; failure rates not systematically characterized
   - **Unknown:** Which input prompts or sequence features correlate with hallucination
   - **Needed:** Benchmarks measuring precision (fraction of generated sequences that fold/function as intended)

---

## 5. Open Questions, Disagreements, and Adoption Barriers

### Unresolved Scientific Questions

1. **What do models actually learn?**
   - **Question:** Do protein language models learn biophysics (e.g., hydrophobicity, secondary-structure propensity) or statistical patterns of natural sequences?
   - **Evidence needed:** Ablation studies testing whether models encode known biophysical rules; probing experiments measuring representations of synthetic sequences outside training distribution
   - **Current state:** Attention maps and embeddings align with structural features, but causal mechanisms are unclear [Vig et al., NeurIPS 2020; Meier et al., ICML 2021]

2. **Why do larger models generalize better?**
   - **Observation:** Scaling laws hold for DNA, proteins, and single-cell data: larger models (more parameters, more pretraining data) improve downstream task performance [Nguyen et al., Science 2024]
   - **Question:** Is improvement due to memorization of training data, or emergent abstraction of biological rules?
   - **Evidence needed:** Benchmarks on out-of-distribution tasks (e.g., extremophile proteins, synthetic biology constructs)

3. **How much data is enough?**
   - **Question:** Have protein and genomic models saturated available sequence data, or would 10× more data further improve performance?
   - **Current state:** ESM-3 trained on 2.78B proteins, Evo on 2.7M genomes; UniProt has ~250M sequences, >1M sequenced genomes exist
   - **Evidence needed:** Systematic ablation studies varying pretraining corpus size

4. **Can models predict function from structure alone?**
   - **Question:** Given only an AlphaFold structure (no sequence context), can models infer catalytic residues, binding pockets, or enzymatic function?
   - **Current state:** Some structure-based models (e.g., GearNet, GVP) predict function from 3D coordinates, but accuracy is below sequence-based models
   - **Evidence needed:** Benchmarks on structure-only inputs; comparisons to sequence-based models

### Reproducibility Gaps

1. **Non-deterministic predictions:**
   - **Issue:** AlphaFold, RoseTTAFold, ESM-3 predictions vary across random seeds; structural variation can be >2 Å RMSD for the same input
   - **Impact:** Complicates downstream use (e.g., which predicted structure to dock ligands against?)
   - **Mitigation:** Some groups recommend sampling multiple predictions and clustering [Wallner, Proteins 2023]

2. **Training-data leakage:**
   - **Issue:** Test sets may contain sequences homologous to training data; true zero-shot performance may be overestimated
   - **Impact:** Claims of generalization may not hold for truly novel proteins (e.g., de novo designed sequences, non-natural amino acids)
   - **Mitigation:** Some studies use temporal splits (train on pre-2020 data, test on 2021-2024 releases) or synthetic benchmarks [Rives et al., PNAS 2021]

3. **Evaluation-metric inconsistencies:**
   - **Issue:** Different studies report different metrics (Cα RMSD vs TM-score vs GDT-TS); thresholds for "accurate" vary
   - **Impact:** Difficult to compare models across papers
   - **Mitigation:** Community benchmarks (CASP, CAFA) standardize evaluation, but cover limited tasks

### Adoption Barriers

1. **Computational cost:**
   - **Barrier:** Large models (ESM-3 98B, Evo 7B) require GPUs with ≥40 GB memory; inference is expensive for high-throughput screening
   - **Mitigation:** Distilled smaller models (e.g., ESM3-open 7B, ESMFold), cloud APIs (EvolutionaryScale API, AlphaFold Server), precomputed databases (AlphaFold DB)

2. **Interpretability and trust:**
   - **Barrier:** Black-box models; clinicians and experimentalists hesitant to trust predictions without mechanistic understanding
   - **Mitigation:** Confidence scores (pLDDT, PAE), attention visualizations, experimental validation campaigns
   - **Current state:** Confidence scores correlate with accuracy but do not explain *why* a structure is predicted

3. **Data availability and licensing:**
   - **Barrier:** Some models (AlphaFold 3, ESM-3 98B) have restricted weights or API-only access; limits reproducibility and academic use
   - **Mitigation:** Open alternatives (RoseTTAFold All-Atom, scGPT, Geneformer) with permissive licenses
   - **Current state:** Tension between commercial value (EvolutionaryScale, Google DeepMind) and open science

4. **Organism and task coverage:**
   - **Barrier:** Most models trained on human, mouse, E. coli, or model organisms; rare species (non-model plants, marine organisms) underrepresented
   - **Mitigation:** Transfer learning from large multi-species models (Nucleotide Transformer 850-genome)
   - **Current state:** Specialist models needed for many applications (e.g., plant genomics, extremophile proteins)

5. **Integration into experimental workflows:**
   - **Barrier:** Predictions require validation; experimental biologists lack tools to prioritize model outputs or design validation experiments
   - **Mitigation:** Platforms like RoseTTAFold diffusion server, AlphaFold Server integrate predictions with experimental design workflows
   - **Current state:** Adoption growing in structural biology and drug discovery; slower in ecology, agriculture, synthetic biology

---

## 6. Where to Go Next: Learning Paths, Primary Literature, and Resources

### Learning Path for Newcomers

**Prerequisites (BioAtlas Learn section):**
1. Concepts: DNA, RNA, Protein, Gene, Cell, Amino Acid, Nucleotide, Protein Structure, Gene Expression, Evolution
2. Methods: DNA Sequencing, RNA-seq, Mass Spectrometry (Proteomics), X-ray Crystallography, Cryo-EM
3. AI Foundations: Machine Learning, Neural Networks, Supervised vs Unsupervised Learning, Transfer Learning

**Foundation Models 101 (Recommended Primer):**
1. **What is a foundation model?** Self-supervised learning, pretraining, transfer learning
2. **Why do they work in biology?** Evolutionary information in sequences, abundance of unlabeled data
3. **Transformer architecture basics:** Self-attention, embeddings, masked language modeling
4. **Key applications:** Structure prediction, function annotation, design

**Deep Dive (This Overview):**
- Read this state-of-the-field document for current capabilities, comparisons, and open questions

**Specialist Topics:**
- Choose a subdomain (proteins, genomics, single-cell) and read primary literature (see below)
- Experiment with model APIs or codebases (AlphaFold Server, ESMFold, scGPT GitHub)
- Attend conferences (RECOMB, ISMB, NeurIPS Computational Biology)

---

### Primary Literature (Key Papers)

**Reviews & Overviews:**
- Li et al., "Progress and opportunities of foundation models in bioinformatics," *Brief. Bioinform.* 2024, DOI: 10.1093/bib/bbae548 — Comprehensive survey of sequence, structure, and function FMs
- Theis et al., "Transformers in single-cell omics: a review and new perspectives," *Nature Methods* 2024, DOI: 10.1038/s41592-024-02353-z — Single-cell transformer architectures and applications
- Ma et al., "Harnessing the deep learning power of foundation models in single-cell omics," *Nature Rev. Mol. Cell Biol.* 2024, DOI: 10.1038/s41580-024-00756-6 — Challenges and best practices for single-cell FMs

**Protein Structure:**
- Jumper et al., "Highly accurate protein structure prediction with AlphaFold," *Nature* 2021, DOI: 10.1038/s41586-021-03819-2 — AlphaFold 2
- Abramson et al., "Accurate structure prediction of biomolecular interactions with AlphaFold 3," *Nature* 2024, DOI: 10.1038/s41586-024-07487-w — AlphaFold 3
- Krishna et al., "Generalized biomolecular modeling and design with RoseTTAFold All-Atom," *Science* 2024, DOI: 10.1126/science.adl2528 — RFAA
- Dedicated overview: [State of the Field: Protein Structure Prediction](/structures/protein-structure-prediction-overview) and [primer](/learn/protein-structure-prediction)

**Protein Sequence & Design:**
- Rives et al., "Biological structure and function emerge from scaling unsupervised learning to 250 million protein sequences," *PNAS* 2021, DOI: 10.1073/pnas.2016239118 — ESM-1b
- Lin et al., "Evolutionary-scale prediction of atomic-level protein structure with a language model," *Science* 2023, DOI: 10.1126/science.ade2574 — ESM-2, ESMFold
- Hayes et al., "Simulating 500 million years of evolution with a language model," *Science* 2025, DOI: 10.1126/science.ads0018 — ESM-3

**Genomics:**
- Nguyen et al., "Sequence modeling and design from molecular to genome scale with Evo," *Science* 2024, DOI: 10.1126/science.ado9336 — Evo
- Dalla-Torre et al., "The Nucleotide Transformer: Building and Evaluating Robust Foundation Models for Human Genomics," *bioRxiv* 2023, DOI: 10.1101/2023.01.11.523679 — Nucleotide Transformer
- Avsec et al., "Effective gene expression prediction from sequence by integrating long-range interactions," *Nature Methods* 2021, DOI: 10.1038/s41592-021-01252-x — Enformer

**Single-Cell:**
- Theodoris et al., "Transfer learning enables predictions in network biology," *Nature* 2023, DOI: 10.1038/s41586-023-06139-9 — Geneformer
- Cui et al., "scGPT: toward building a foundation model for single-cell multi-omics using generative AI," *Nature Methods* 2024, DOI: 10.1038/s41592-024-02201-0 — scGPT

**Benchmarks:**
- Kryshtafovych et al., "Critical assessment of methods of protein structure prediction (CASP)—Round XV," *Proteins* 2023, DOI: 10.1002/prot.26617 — CASP15 structure-prediction assessment
- Kryshtafovych et al., "Progress and Bottlenecks for Deep Learning in Computational Structure Biology: CASP Round XVI," *Proteins* 2026, DOI: 10.1002/prot.70076 — CASP16 overview assessment
- Yuan et al., "CASP16 Protein Monomer Structure Prediction Assessment," *Proteins* 2026, DOI: 10.1002/prot.70031 — CASP16 monomer assessment
- Zhou et al., "The CAFA challenge reports improved protein function prediction and new functional annotations for hundreds of genes through experimental screens," *Genome Biol.* 2019, DOI: 10.1186/s13059-019-1835-8 — CAFA function-prediction assessment

---

### Technical Resources

**Databases & Datasets:**
- **AlphaFold Protein Structure Database:** https://alphafold.ebi.ac.uk/ — >200M predicted structures
- **UniProt:** https://www.uniprot.org/ — 250M protein sequences
- **Protein Data Bank (PDB):** https://www.rcsb.org/ — 200k+ experimental structures
- **1000 Genomes Project:** https://www.internationalgenome.org/ — Human genomic variation
- **CELLxGENE:** https://cellxgene.cziscience.com/ — 50M+ single-cell transcriptomes
- **OpenGenome:** Prokaryotic genome corpus for Evo (accessible via Arc Institute)

**Model Servers & APIs:**
- **AlphaFold Server:** https://alphafoldserver.com/ — AlphaFold 3 predictions (free academic use)
- **ESMFold:** https://esmatlas.com/ — Fast structure prediction via ESM-2
- **RoseTTAFold Server:** https://robetta.bakerlab.org/ — Baker Lab structure prediction
- **ColabFold:** https://github.com/sokrypton/ColabFold — Colab notebooks for AlphaFold
- **EvolutionaryScale API:** https://www.evolutionaryscale.ai/ — ESM-3 access (7B-parameter open model)
- **Hugging Face Bio Models:** https://huggingface.co/models?pipeline_tag=biology — scGPT, Nucleotide Transformer, ESM models

**Code Repositories:**
- **scGPT:** https://github.com/bowang-lab/scGPT (MIT License)
- **Geneformer:** https://huggingface.co/ctheodoris/Geneformer (Apache 2.0)
- **RoseTTAFold All-Atom:** https://github.com/baker-laboratory/RoseTTAFold-All-Atom (open weights)
- **ESM:** https://github.com/facebookresearch/esm (MIT License)
- **Evo:** https://github.com/evo-design/evo (Arc Institute)

**Tutorials & Courses:**
- **DeepLearning.AI Protein Folding Course:** https://www.deeplearning.ai/ (AlphaFold tutorial)
- **Single-cell best practices:** https://www.sc-best-practices.org/ — Scanpy, scVI, foundation models
- **CASP Methods Papers:** Detailed descriptions of top-performing structure-prediction methods

---

### Where Evidence Would Clarify Disagreements

1. **Hallucination rates:** Systematic experimental campaigns testing 100+ generated sequences from ESM-3, Evo, RFdiffusion across diverse tasks (enzyme design, membrane proteins, regulatory elements)

2. **Cross-species generalization:** Benchmarks on non-model organisms (zebrafish, Arabidopsis, C. elegans) using models pretrained on human/mouse/E. coli

3. **Conformational dynamics:** Comparisons of AlphaFold/RoseTTAFold predictions to NMR ensembles, MD simulations, and experimentally determined alternative conformations

4. **Interpretability:** Causal intervention experiments (e.g., ablating specific attention heads or layers) measuring impact on downstream task performance

5. **Data-efficiency limits:** Ablation studies varying pretraining corpus size (1M, 10M, 100M, 1B sequences) to identify diminishing returns

---

## Practical Questions BioAtlas Can Now Answer

With this overview and connected content, BioAtlas enables readers to answer:

1. **Should I use AlphaFold, RoseTTAFold, or ESMFold for my protein structure prediction?**
   - Answer: AlphaFold 2 for highest accuracy (if MSAs available); ESMFold for speed; RoseTTAFold All-Atom if ligands/modifications needed

2. **Can I trust a predicted structure for drug discovery?**
   - Answer: Check pLDDT >70 for binding pocket; validate predictions with experimental data (X-ray, cryo-EM) before high-throughput screening

3. **What foundation model should I use for single-cell analysis?**
   - Answer: scGPT if multi-omic integration needed; Geneformer if interpretability and gene-network inference are priorities; both require fine-tuning on your dataset

4. **Can I design a novel enzyme with desired function?**
   - Answer: Generative models (ESM-3, RFdiffusion) can propose designs, but experimental validation is essential; published success rates vary widely by task complexity (some motif-scaffolding tasks >50%, others much lower); always validate

5. **Are genomic foundation models useful for plant/non-human genomes?**
   - Answer: Nucleotide Transformer multi-species model (850 genomes) may transfer; Evo is prokaryote-only; eukaryotic-specific models needed for intron splicing, distal enhancers

6. **How much does it cost to run these models?**
   - Answer: AlphaFold Server / ESMFold: free for academic use; large models on cloud GPUs: costs vary widely by provider, model size, and job length (check provider pricing); precomputed databases (AlphaFold DB): free download

---

**End of State-of-the-Field Overview**
