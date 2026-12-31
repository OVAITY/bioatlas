# Primer: Protein Structure Prediction

**Audience:** Newcomers to structural biology and computational biology  
**Prerequisites:** Amino acids, proteins, and the idea of a 3D fold  
**Reading Time:** ~15 minutes  
**Date Created:** 2026-12-31

---

## Why does protein structure matter?

A protein is a chain of amino acids. In the cell, that chain usually folds into a three-dimensional shape. The shape helps determine what the protein can bind, where it sits, and how it works.

Experimental methods such as X-ray crystallography and cryo-electron microscopy can determine structures, but they take time, specialised equipment, and a sample that behaves well in the experiment. **Protein structure prediction** asks a computer to propose that shape from the amino-acid sequence.

A prediction is a model. It is useful when its confidence is high and when the biological question matches what the method can actually do. It is not automatically the same thing as an experimental structure.

---

## A short history in four steps

1. **Homology modelling.** If a related protein already has an experimental structure, copy and adjust that fold. MODELLER is a classic tool for this [Šali & Blundell, J Mol Biol 1993, DOI: 10.1006/jmbi.1993.1626].
2. **CASP.** Since 1994, the Critical Assessment of Structure Prediction has asked groups to model structures before the experimental answers are public. That blind test is how the field measures progress ([Prediction Center](https://predictioncenter.org/)).
3. **AlphaFold 2 (2020–2021).** DeepMind’s system reached accuracy competitive with experiment for many single protein chains in CASP14 [Jumper et al., Nature 2021, DOI: 10.1038/s41586-021-03819-2].
4. **Complexes and other molecules.** Later methods, including AlphaFold 3 and RoseTTAFold All-Atom, try to model proteins together with other proteins, RNA, DNA, and small molecules [Abramson et al., Nature 2024, DOI: 10.1038/s41586-024-07487-w; Krishna et al., Science 2024, DOI: 10.1126/science.adl2528].

---

## How do the main methods differ?

### Homology modelling
Use this when a close experimental template exists. The model is only as good as the template and the alignment.

### AlphaFold 2
AlphaFold 2 reads the sequence, builds a multiple sequence alignment of related proteins, and predicts coordinates plus confidence scores. It is the method behind most of the models in the AlphaFold Protein Structure Database [Varadi et al., Nucleic Acids Res 2024, DOI: 10.1093/nar/gkad1011].

### ColabFold
ColabFold is a practical way to run AlphaFold 2 or RoseTTAFold. It speeds up the search for related sequences [Mirdita et al., Nat Methods 2022, DOI: 10.1038/s41592-022-01488-1]. It is an access tool, not a separate theory of folding.

### RoseTTAFold
RoseTTAFold is an open academic network that also reached high accuracy after CASP14 and can model some protein complexes [Baek et al., Science 2021, DOI: 10.1126/science.abj8754].

### ESMFold
ESMFold predicts a structure from one sequence, without building an external alignment at prediction time. That makes it fast enough to fold huge metagenomic collections [Lin et al., Science 2023, DOI: 10.1126/science.ade2574]. Faster is not always more accurate.

### AlphaFold 3
AlphaFold 3 predicts complexes of proteins with nucleic acids, ligands, ions, and chemical modifications [Abramson et al., Nature 2024]. Independent tests still find mistakes on new ligand poses [Morehead et al., Nat Mach Intell 2026, DOI: 10.1038/s42256-025-01160-1].

---

## How to read a prediction

AlphaFold reports **pLDDT**, a per-residue confidence score from 0 to 100.

- **Above 90:** high local confidence
- **Above 70:** generally a correct backbone
- **Below 50:** often disorder, or a region you should not interpret as a fixed fold

These cut-offs come from the human-proteome AlphaFold study [Tunyasuvunakool et al., Nature 2021, DOI: 10.1038/s41586-021-03828-1]. High confidence is helpful. It is not proof. In one comparison with crystal maps, about 10% of residues scored above 90 still differed from the deposited structure by more than 2 Å [Terwilliger et al., Nat Methods 2024, DOI: 10.1038/s41592-023-02087-4].

Also look at **PAE**, which estimates whether two parts of the model are placed correctly relative to each other. Two confident domains can still be packed in the wrong orientation.

---

## When predictions are reliable, and when they are not

**More reliable:**
- Compact, folded domains
- Proteins with many related sequences
- High local confidence
- Questions about overall fold, domain boundaries, or a starting model for an experiment

**Less reliable:**
- **Orphan proteins** with few or no homologues
- **Intrinsically disordered regions**, which do not have one stable shape [Ruff & Pappu, J Mol Biol 2021, DOI: 10.1016/j.jmb.2021.167208]
- **Moving parts:** alternative conformations and dynamics
- **Complexes**, especially antibody–antigen complexes
- **Ligands and RNA**, especially when no similar experimental structure exists

CASP16, assessed in papers published in 2025–2026, found that single-domain protein folds are largely solved, while complexes, ligands, RNA, and ensembles remain harder [Kryshtafovych et al., Proteins 2026, DOI: 10.1002/prot.70076; Yuan et al., Proteins 2026, DOI: 10.1002/prot.70031].

---

## What researchers actually do with predictions

- Propose a fold or domain layout
- Help solve an experimental structure by molecular replacement or map fitting [Akdel et al., Nat Struct Mol Biol 2022, DOI: 10.1038/s41594-022-00849-w]
- Choose mutations or constructs
- Generate pose hypotheses for ligands, then test them

The safe habit is: **predict, read the confidence, then check against experiment or a functional assay when the decision matters.**

---

## Where to go next

1. Expert overview: [State of the Field: Protein Structure Prediction](/structures/protein-structure-prediction-overview)
2. Related overview: [Foundation Models for Biology](/models/foundation-models-overview)
3. Glossary: Protein structure, Protein folding, Protein domain, Ligand
4. Explore: [Structures](/#/structures), [Models](/#/models), [Atlas](/#/glossary)
5. Try a public resource: [AlphaFold DB](https://alphafold.ebi.ac.uk/), [ColabFold](https://github.com/sokrypton/ColabFold), [PDB](https://www.rcsb.org/)

This primer is educational. It is not medical, diagnostic, or laboratory-safety advice.

---

**Next:** Read the [State of the Field overview](/structures/protein-structure-prediction-overview) for method comparisons, CASP evidence, and open questions.
