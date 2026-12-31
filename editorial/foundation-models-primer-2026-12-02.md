# Primer: Foundation Models in Biology

**Audience:** Newcomers to AI in biology  
**Prerequisites:** Basic biology (DNA, proteins, cells), introductory machine learning concepts  
**Reading Time:** ~15 minutes  
**Date Created:** 2026-12-02

---

## What Are Foundation Models?

Imagine you want to teach a computer to understand biology. Traditionally, you'd need thousands of carefully labeled examples for every specific task: "This protein is an enzyme," "This cell is a neuron," "This DNA mutation causes disease."

**Foundation models** flip this approach. Instead of training separate models for each task, we train one large model on massive amounts of *unlabeled* biological data—millions of protein sequences, billions of DNA bases, tens of millions of cells—and let it learn the underlying patterns and rules of biology on its own.

Once trained, this single "foundation" model can then be quickly adapted to many different tasks with far less labeled data. It's like learning the grammar and vocabulary of a language (pretraining) before learning to write poetry, news articles, or technical manuals (fine-tuning).

### Why "Foundation"?

The term comes from the idea that these models serve as a **foundation** for many applications, just like foundation models in natural language (like GPT) or computer vision (like CLIP) can be adapted to countless downstream tasks.

In biology, foundation models learn from:
- **Protein sequences:** 250+ million sequences from UniProt
- **DNA genomes:** Millions of bacterial, human, and other genomes
- **Single-cell transcriptomes:** Tens of millions of cells showing which genes are active
- **Protein structures:** Hundreds of thousands of experimental 3D structures

---

## Why Do We Need Foundation Models in Biology?

### Problem 1: Limited Labeled Data

Most biological questions have few labeled examples:
- **Rare disease genes:** Only dozens of known disease-causing variants for most rare conditions
- **Novel protein functions:** New enzymes or drug targets with no prior functional data
- **Specific cell types:** Rare immune cells representing <0.1% of blood samples

Traditional machine learning needs thousands to millions of labeled examples to work well. Foundation models solve this by learning general biological knowledge from unlabeled data, then adapting to specific tasks with far fewer labeled examples.

### Problem 2: Expensive Experiments

Experimentally determining a protein structure used to take months or years and cost $100,000+ per structure using X-ray crystallography or cryo-electron microscopy.

Foundation models like **AlphaFold** can now predict protein structures from sequence alone in minutes at near-experimental accuracy—enabling structure-guided drug discovery at scale.

### Problem 3: Connecting Modalities

Biology involves multiple interconnected layers:
- **DNA sequence** → encodes genes
- **RNA transcription** → shows which genes are active
- **Proteins** → carry out cellular functions
- **3D structures** → determine how proteins work

Foundation models can learn relationships *across* these modalities, connecting sequence to structure to function without being explicitly taught the rules.

---

## How Do Foundation Models Learn?

Foundation models use **self-supervised learning**: they create their own training tasks from the structure of the data, without needing human labels.

### Example: Protein Language Models

Imagine you have this protein sequence:

```
M E T H I O N I N E – K I N A S E
```

The model's training task is simple: **mask random amino acids and predict what's missing:**

```
M E T H ? O N ? N E – K I N ? S E
       ↑       ↑           ↑
   Predict these!
```

By doing this billions of times across 250 million proteins, the model learns:
- Which amino acids appear together (local patterns)
- Which combinations are evolutionarily conserved (functional constraints)
- Which sequences fold into similar structures (structural relationships)

**Crucially:** No one told the model about enzyme function, protein folding, or evolution. It learned these patterns from the data itself.

### Example: Genomic Models

For DNA, models like **Evo** train on whole bacterial and viral genomes (billions of nucleotides) and learn to predict the next nucleotide:

```
A T G C G T A A C ? ? ?
              ↓
         Predict next bases
```

This teaches the model about:
- Gene structure (start codons, stop codons, promoters)
- DNA → RNA → protein relationships
- Regulatory elements (enhancers, silencers)
- Evolutionary constraints

### Example: Single-Cell Models

For single-cell data, models like **scGPT** see which genes are expressed in millions of cells and learn patterns like:
- Genes that are co-expressed (work together)
- Genes that define cell types (markers)
- Gene regulatory relationships (which genes control others)

The training task: **predict masked gene expression** from other genes in the same cell.

---

## What Can Foundation Models Do Today?

### 1. Protein Structure Prediction ⭐

**Before foundation models:** Determining a protein structure experimentally took months/years.

**With AlphaFold (2020-2024):**
- Predict 3D structure from sequence in minutes
- Accuracy near experimental methods (<1.5 Å error for well-folded proteins)
- 200+ million protein structures now predicted and freely accessible

**Real-world impact:**
- Drug discovery: Predict drug-binding pockets to guide experimental validation
- Structural biology: Provide models for proteins that resist crystallization
- Synthetic biology: Design proteins with desired shapes

**Limitations:**
- Less accurate for proteins without evolutionary relatives (orphan proteins with shallow sequence alignments)
- Outputs single static structures; doesn't explicitly model conformational dynamics
- Protein–ligand predictions must be validated experimentally before high-throughput use

---

### 2. Protein Design

**What foundation models enable:**
- Generate entirely new protein sequences that fold into desired structures
- Design proteins with specified functions (enzyme activity, binding specificity)
- Create proteins far from any natural sequence (>50% different from known proteins)

**Example: ESM-3 (2024)**
Generated a novel fluorescent protein 58% identical to known fluorescent proteins—equivalent to simulating 500 million years of evolution—and experimentally validated it works.

**How it works:**
- Model learns patterns of protein folding and function from millions of natural examples
- Given a desired property (e.g., "binds this molecule"), generates sequences predicted to have that property
- Experimental validation is essential; success rates vary widely by task complexity

---

### 3. Single-Cell Analysis

**Problem:** You have 100,000 cells from a tissue sample. What cell types are present? How do they respond to a drug?

**Foundation models like Geneformer and scGPT:**
- Classify cell types with >90% accuracy using only 500-1,000 labeled examples (vs. needing 10,000+ without pretraining)
- Predict how cells will respond to genetic or drug perturbations
- Discover gene regulatory networks (which genes control which others)

**Real-world impact:**
- Disease research: Identify rare disease-causing cell states
- Drug discovery: Predict which cell types will respond to a drug
- Developmental biology: Map how cell types emerge during development

---

### 4. Genomic Variant Interpretation

**Problem:** A patient has a DNA mutation. Is it harmless or disease-causing?

**Foundation models like Nucleotide Transformer:**
- Predict whether a genetic variant affects gene regulation
- Prioritize disease-causing variants for follow-up
- Work even when the variant occurs in a gene with no prior disease associations

**How:** Models learn what "normal" genomic sequences look like across millions of genomes, then flag variants that disrupt functional patterns (promoters, enhancers, splice sites).

---

## Key Models to Know (2024)

### Protein Models

| Model | Developer | What It Does | Status |
|-------|-----------|--------------|--------|
| **AlphaFold 2** | Google DeepMind | Protein structure prediction (single chains) | Open, >200M predictions available |
| **AlphaFold 3** | Google DeepMind | Protein–ligand, protein–RNA complexes | Server access only |
| **ESM-2** | Meta FAIR | Protein language model, function prediction | Open (GitHub) |
| **ESM-3** | EvolutionaryScale | Generative protein design | 7B-parameter model open, 98B via API |
| **RoseTTAFold All-Atom** | Baker Lab | Structure prediction + ligand docking | Open (GitHub) |

### Genomic Models

| Model | Developer | What It Does | Status |
|-------|-----------|--------------|--------|
| **Evo** | Arc Institute | DNA/RNA/protein modeling, genome generation | Open (GitHub) |
| **Nucleotide Transformer** | InstaDeep | Variant effects, regulatory elements | Open (Hugging Face) |
| **Enformer** | Google | Gene expression prediction from DNA | Open (GitHub) |

### Single-Cell Models

| Model | Developer | What It Does | Status |
|-------|-----------|--------------|--------|
| **scGPT** | U. Toronto | Cell-type annotation, perturbation prediction | Open (GitHub) |
| **Geneformer** | Broad Institute | Gene networks, therapeutic target discovery | Open (Hugging Face) |

---

## Key Concepts to Understand

### 1. **Pretraining vs Fine-Tuning**

- **Pretraining:** Train on massive unlabeled data (months, millions of GPU hours)  
  *Example:* ESM-2 pretrained on 250M protein sequences
  
- **Fine-tuning:** Adapt to specific task with labeled data (hours to days, modest compute)  
  *Example:* Fine-tune ESM-2 on 1,000 labeled enzymes to classify enzyme functions

### 2. **Embeddings**

An **embedding** is a numerical representation (vector) of a biological entity that encodes its properties:
- A protein sequence → 256-dimensional vector
- A cell's transcriptome → 512-dimensional vector
- A DNA variant → 1024-dimensional vector

Embeddings with similar vectors represent biologically similar entities. This enables:
- **Clustering:** Group similar proteins or cells
- **Search:** Find proteins with similar functions
- **Transfer learning:** Use embeddings as features for downstream tasks

### 3. **Zero-Shot vs Few-Shot Learning**

- **Zero-shot:** Use a pretrained model for a task without any task-specific training  
  *Example:* ESM-2 embeddings used directly to cluster proteins by function
  
- **Few-shot:** Fine-tune on a small number of labeled examples (10-1,000)  
  *Example:* Fine-tune scGPT on 500 labeled cells to classify a new cell type

---

## Limitations and Challenges

Foundation models are powerful but not magic. Key limitations:

### 1. **Hallucination**
Generative models (ESM-3, RFdiffusion) sometimes produce sequences that don't fold or lack the intended function. Experimental validation is required; success rates vary widely depending on task complexity.

### 2. **Data Bias**
Models reflect biases in training data:
- Most models trained on human, mouse, E. coli → less accurate for rare species
- Proteins from thermophiles or extremophiles underrepresented

### 3. **Interpretability**
Models are "black boxes"—we don't fully understand *why* they make predictions. This complicates:
- Trust in clinical settings
- Mechanistic biological insights
- Debugging failures

### 4. **Computational Cost**
Large models require expensive GPUs:
- AlphaFold 2: Minutes on a single GPU
- ESM-3 (98B parameters): Hours on multi-GPU clusters
- Evo (7B parameters): Hours to generate megabase genomes

**Mitigation:** Use smaller models (ESMFold, distilled versions), precomputed databases (AlphaFold DB), or cloud APIs.

### 5. **Validation Needed**
Computational predictions must be validated experimentally:
- AlphaFold structures: Confirm binding pockets before drug screening
- Designed proteins: Synthesize and test in vitro before scaling
- Cell-type predictions: Validate with marker genes or functional assays

---

## How to Get Started

### For Experimentalists (Using Models)

1. **Protein structure prediction:**
   - Try [AlphaFold Server](https://alphafoldserver.com/) (free, no coding)
   - Or [ColabFold notebooks](https://github.com/sokrypton/ColabFold) (Google Colab)

2. **Single-cell analysis:**
   - Install [scGPT from GitHub](https://github.com/bowang-lab/scGPT)
   - Follow tutorials for cell-type annotation on your data

3. **Variant interpretation:**
   - Use [Nucleotide Transformer on Hugging Face](https://huggingface.co/InstaDeepAI) with example notebooks

### For Computational Biologists (Building on Models)

1. **Learn transformer basics:**
   - [Attention Is All You Need](https://arxiv.org/abs/1706.03762) (original transformer paper)
   - [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) (visual guide)

2. **Experiment with pretrained models:**
   - ESM-2: Protein embeddings for function prediction
   - Geneformer: Single-cell analysis
   - Evo: Genomic sequence modeling

3. **Read primary literature:**
   - AlphaFold 2: [Nature 2021, DOI: 10.1038/s41586-021-03819-2](https://doi.org/10.1038/s41586-021-03819-2)
   - scGPT: [Nature Methods 2024, DOI: 10.1038/s41592-024-02201-0](https://doi.org/10.1038/s41592-024-02201-0)
   - Evo: [Science 2024, DOI: 10.1126/science.ado9336](https://doi.org/10.1126/science.ado9336)

---

## Next Steps

After this primer, explore:

1. **[State of the Field: Foundation Models for Biology](/models/foundation-models-overview)** — Comprehensive overview of capabilities, comparisons, limitations, and open questions
2. **[Protein structure prediction primer](/learn/protein-structure-prediction)** and **[overview](/structures/protein-structure-prediction-overview)** — AlphaFold, CASP, and when predictions are reliable

3. **BioAtlas Concepts:**
   - Foundation Model
   - Transfer Learning
   - Self-Supervised Learning
   - Protein Language Model
   - Embedding

4. **BioAtlas Explore:**
   - Browse 2,565 AI foundation models for biology
   - Explore datasets (UniProt, PDB, CELLxGENE)
   - Review methods (Protein Structure Prediction, Single-Cell RNA-seq)

5. **Hands-on Tutorials:**
   - AlphaFold Colab notebooks
   - scGPT documentation and examples
   - Hugging Face model cards for Nucleotide Transformer, ESM-2

---

## Questions This Primer Answers

✅ What is a foundation model and how is it different from traditional ML?  
✅ Why do we need foundation models in biology?  
✅ How do foundation models learn without labeled data?  
✅ What can foundation models do today in protein biology, genomics, and single-cell analysis?  
✅ What are the key models I should know about (AlphaFold, ESM, scGPT, Evo)?  
✅ What are the limitations and when should I validate predictions experimentally?  
✅ How do I get started using foundation models in my research?

---

**Next:** Read the [State of the Field overview](foundation-models-biology-state-of-field-2026-12-02.md) for detailed comparisons, recent developments, open questions, and expert-level synthesis.
