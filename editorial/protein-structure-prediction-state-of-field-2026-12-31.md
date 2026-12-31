# State of the Field: Protein Structure Prediction

**Field:** Structural biology / Computational biology  
**Review Date:** 2026-12-31  
**Last Updated:** 2026-12-31  
**Reviewer:** BioAtlas Editorial Team

---

## Changelog

- **2026-12-31:** Initial state-of-the-field overview. Covers homology modelling, AlphaFold 2 and 3, RoseTTAFold and RoseTTAFold All-Atom, ESMFold, ColabFold, CASP14–CASP16 published assessments, and CASP17 official numerical results posted before the Rome conference. Assessment papers for CASP17 were not published as of this review.

---

## 1. What Protein Structure Prediction Studies and Why It Matters

### Field Definition

**Protein structure prediction** estimates the three-dimensional arrangement of a protein, and sometimes of its complexes with other proteins, nucleic acids, ions, or small molecules, from sequence and related evidence. The field sits between experimental structural biology and computational biology.

It includes:
1. **Template-based or homology modelling:** building a model from experimentally determined structures of related proteins
2. **Deep-learning structure prediction:** AlphaFold 2 and 3, RoseTTAFold, ESMFold, and related systems
3. **Complex and cofolding methods:** protein–protein, protein–nucleic acid, and protein–ligand assemblies
4. **Independent assessment:** CASP blind experiments, plus later community evaluations of applications

A predicted coordinate file is a model. Experimental structures in the Protein Data Bank remain the reference for atomic detail, ligands, and condition-specific conformations.

### Why It Matters

- **Hypothesis generation:** A confident fold model can suggest domains, interfaces, and mutagenesis sites before a structure is solved [Terwilliger et al., Nat Methods 2024, DOI: 10.1038/s41592-023-02087-4].
- **Experimental structure determination:** Predicted models are widely used as search models for molecular replacement and as starting points for cryo-EM model building [Akdel et al., Nat Struct Mol Biol 2022, DOI: 10.1038/s41594-022-00849-w; Terwilliger et al., Nat Methods 2022, DOI: 10.1038/s41592-022-01645-6].
- **Proteome-scale coverage:** AlphaFold was applied to 98.5% of human proteins, with 58.0% of residues in a confident band (pLDDT > 70) [Tunyasuvunakool et al., Nature 2021, DOI: 10.1038/s41586-021-03828-1]. The AlphaFold Protein Structure Database later held over 214 million predicted structures [Varadi et al., Nucleic Acids Res 2024, DOI: 10.1093/nar/gkad1011].
- **Drug discovery and design:** Ligand-aware predictors are now used as pose hypotheses, but independent benchmarks still find failures on novel binding poses [Morehead et al., Nat Mach Intell 2026, DOI: 10.1038/s42256-025-01160-1].

Related BioAtlas overviews: [Foundation Models for Biology](/models/foundation-models-overview) and the [protein structure prediction primer](/learn/protein-structure-prediction).

### Prerequisites & Vocabulary

**Essential concepts:**
- **Primary, secondary, tertiary, quaternary structure:** sequence, local backbone patterns, fold of one chain, and assembly of chains
- **Homology / template:** a related protein whose experimental structure can guide modelling
- **Multiple sequence alignment (MSA):** aligned homologues used to detect evolutionary covariation
- **Orphan protein:** a sequence with few or no detectable homologues
- **Intrinsically disordered region (IDR):** a segment that does not adopt one stable fold in isolation
- **pLDDT:** AlphaFold’s per-residue confidence score, 0–100. Values above 90 are treated as high local accuracy; values above 70 as a generally correct backbone [Tunyasuvunakool et al., Nature 2021]
- **PAE (predicted aligned error):** estimated error in the relative position of residue pairs; useful for domain packing and interfaces
- **GDT_TS, TM-score, lDDT, RMSD:** common agreement metrics between a model and a reference structure
- **DockQ:** a protein–protein interface quality score
- **CASP:** Critical Assessment of Structure Prediction, a biennial blind community experiment

**Recommended background:**
- Amino acids, protein folding, and domains ([glossary: Protein structure](/#/glossary), [Protein folding](/#/glossary))
- Experimental methods: [X-ray crystallography](/#/glossary) and [cryo-EM](/#/glossary)
- The Explore method entry [Protein structure prediction](/#/glossary)

---

## 2. What Researchers Can Reliably Do Today

### Established Capabilities

#### **Single-chain folds for many well-behaved proteins**

**What works:**
- AlphaFold 2, assessed as the AlphaFold2 team at CASP14, produced a median backbone accuracy of 0.96 Å Cα r.m.s.d. at 95% coverage, versus 2.8 Å for the next-best method, on CASP14 domains [Jumper et al., Nature 2021, DOI: 10.1038/s41586-021-03819-2]. **Evidence label:** peer-reviewed; independently assessed in CASP14.
- The companion CASP14 methods paper reports a median domain GDT_TS of 92.4 for those submissions [Jumper et al., Proteins 2021, DOI: 10.1002/prot.26257]. **Evidence label:** peer-reviewed.
- In CASP15, Cα RMSD of the best models was below 3 Å for over 90% of targets and below 1 Å for 40%. These figures describe the best submitted models, not a default AlphaFold 2 run. The same overview states that standard AlphaFold 2 with default parameters produced the highest-quality result for about two-thirds of targets, and that more extensive sampling was required for the others [Kryshtafovych et al., Proteins 2023, DOI: 10.1002/prot.26617]. **Evidence label:** independently replicated / independent benchmark.
- CASP16 monomer assessment concluded that single-domain fold prediction is nearly solved: no target folds were incorrectly predicted across evaluation units. Remaining difficulties included truncated sequences, irregular secondary structure, and interaction-induced conformational change [Yuan et al., Proteins 2026, DOI: 10.1002/prot.70031]. The CASP16 overview likewise reported no significant further gain in monomer agreement versus experiment, consistent with a plateau near experimental uncertainty [Kryshtafovych et al., Proteins 2026, DOI: 10.1002/prot.70076]. **Evidence label:** independent benchmark; peer-reviewed.

**When a prediction is more reliable:**
- The chain has a usable MSA or a close structural relative
- The region is compact and folded
- Local confidence is high (pLDDT > 70 for backbone; pLDDT > 90 for higher local accuracy) [Tunyasuvunakool et al., Nature 2021]
- Domain packing is supported by low PAE, not only by high local pLDDT

**Routine use:** Predicted models are routine inputs to molecular replacement, cryo-EM docking, and structure-guided experiment design, provided confidence and experimental data are inspected [Akdel et al., Nat Struct Mol Biol 2022; Terwilliger et al., Nat Methods 2024]. **Evidence label:** routine use, with the caveat that predictions remain hypotheses.

#### **Confidence estimates for local accuracy**

pLDDT is calibrated against local accuracy and is useful for filtering. It is not a substitute for experimental density. In a crystallographic comparison, residues with pLDDT > 90 were generally accurate (median Cα difference 0.6 Å), but about 10% of those very-high-confidence residues still differed from the deposited model by more than 2 Å [Terwilliger et al., Nat Methods 2024, DOI: 10.1038/s41592-023-02087-4]. **Evidence label:** peer-reviewed.

CASP15 found that deep-learning estimates of local and global accuracy were of high quality for single proteins and complexes, while interface estimates were slightly less reliable [Kryshtafovych et al., Proteins 2023].

#### **Access and proteome coverage**

- ColabFold made AlphaFold 2 and RoseTTAFold practical for many labs by accelerating homology search with MMseqs2 [Mirdita et al., Nat Methods 2022, DOI: 10.1038/s41592-022-01488-1]. **Evidence label:** peer-reviewed; routine use.
- ESMFold predicts structure from a single sequence, without an external MSA at inference, and was reported as up to about 60-fold faster than then-standard high-resolution pipelines, enabling the ESM Metagenomic Atlas of more than 617 million metagenomic proteins [Lin et al., Science 2023, DOI: 10.1126/science.ade2574]. **Evidence label:** peer-reviewed. Speed is not the same as equal accuracy on every target; CASP16 monomer assessment noted that groups using only protein language models, rather than AlphaFold-like networks, usually performed worse [Yuan et al., Proteins 2026].

### Where predictions are unreliable

#### **Orphan proteins and shallow alignments**

Accuracy depends on evolutionary information for MSA-based methods. CASP16 still treated viral proteins and shallow alignments as harder cases, and viral proteins were excluded from the original AlphaFold DB proteome sets discussed in the monomer assessment [Yuan et al., Proteins 2026]. ESMFold reduces the inference-time dependence on an external MSA, but language-model-only pipelines did not match AlphaFold-like methods in CASP16 [Yuan et al., Proteins 2026; Lin et al., Science 2023].

#### **Intrinsically disordered regions**

Low pLDDT often marks disorder rather than a failed prediction of a hidden fold. Roughly 30% of residues in human proteome predictions had pLDDT below 50, consistent with disorder estimates. Ribbon-like drawings of low-confidence regions should not be read as physical ensembles [Ruff & Pappu, J Mol Biol 2021, DOI: 10.1016/j.jmb.2021.167208]. **Evidence label:** peer-reviewed perspective, grounded in AlphaFold confidence statistics.

#### **Conformational dynamics and alternative states**

Current widely used predictors typically emit one or a few static models. CASP16 reported that, without structural templates, ensemble predictions tended to be poor and alternative conformations were usually of relatively low accuracy [Kryshtafovych et al., Proteins 2026, DOI: 10.1002/prot.70076]. AlphaFold 2 predictions also omit ligands, covalent modifications, and experimental conditions, so even high-confidence models can disagree with a crystal map in domain orientation or local conformation [Terwilliger et al., Nat Methods 2024].

#### **Protein complexes, especially immune complexes**

CASP15 recorded a large jump in complex accuracy from deep learning, without matching single-chain performance [Kryshtafovych et al., Proteins 2023]. CASP16 complex assessment found that even leading groups predicted only slightly more than half of targets to high accuracy, and that antibody–antigen modelling remained difficult [Zhang et al., Proteins 2026, DOI: 10.1002/prot.70068]. AlphaFold-Multimer itself was described in a bioRxiv preprint, not a journal article [Evans et al., bioRxiv 2021, DOI: 10.1101/2021.10.04.463034]. **Evidence label:** preprint for the method paper; independent benchmark for later CASP assessments.

#### **Ligands, nucleic acids, and modifications**

- AlphaFold 3 extended prediction to complexes containing proteins, nucleic acids, ligands, ions, and modified residues [Abramson et al., Nature 2024, DOI: 10.1038/s41586-024-07487-w]. On PoseBusters, the authors reported that AF3 outperformed classical docking tools such as AutoDock Vina. **Evidence label:** peer-reviewed developer evaluation.
- RoseTTAFold All-Atom is an open academic system for proteins, nucleic acids, small molecules, metals, and covalent modifications [Krishna et al., Science 2024, DOI: 10.1126/science.adl2528]. **Evidence label:** peer-reviewed.
- CASP16 ligand assessment: among submitted groups, template-based pose methods did well, and an AlphaFold 3 baseline outscored the best CASP16 participant on mean LDDT-PLI. Affinity predictions correlated only modestly with experiment (maximum Kendall’s τ = 0.42) [Gilson et al., Proteins 2026, DOI: 10.1002/prot.70061]. The CASP16 overview concluded that deep-learning ligand poses were substantially more successful than traditional methods on that target set, yet often fell short of experimental accuracy [Kryshtafovych et al., Proteins 2026, DOI: 10.1002/prot.70076].
- Independent PoseBench evaluation found that cofolding methods generally beat conventional docking, but AlphaFold 3 remained challenged by new protein–ligand binding poses, and some cofolding methods were highly sensitive to the input MSA [Morehead et al., Nat Mach Intell 2026, DOI: 10.1038/s42256-025-01160-1]. **Evidence label:** peer-reviewed; independent evaluation.
- CASP16 nucleic-acid assessment: performance was generally poor. No prediction of a previously unseen natural RNA reached TM-score above 0.8, and deep-learning methods were not superior to traditional approaches in the absence of structural homology [Kretsch et al., Proteins 2026, DOI: 10.1002/prot.70072].

---

## 3. Leading Approaches: Methods Compared

### Homology modelling

**Method:** Align the query to related experimental structures and build coordinates that satisfy spatial restraints from that alignment. MODELLER is the classic implementation [Šali & Blundell, J Mol Biol 1993, DOI: 10.1006/jmbi.1993.1626]. **Evidence label:** peer-reviewed; long-standing routine use when a close template exists.

**Strengths:** Interpretable; can be accurate when a close template exists; useful for rebuilding a known fold with a small sequence change.  
**Limitations:** Fails or degrades without a detectable template; alignment errors propagate into the model; loops and insertions are the usual weak points.  
**When comparisons are unreliable:** After CASP14, deep-learning models often exceeded classical homology modelling even with templates, but a close experimental template can still outperform a low-confidence prediction for local details. Compare using the same metric and the same experimental reference.

### AlphaFold 2

**Developer:** Google DeepMind  
**Reference:** [Jumper et al., Nature 2021, DOI: 10.1038/s41586-021-03819-2]

**Use:** Single-chain prediction; widely run through local installs, ColabFold, and precomputed databases.  
**Strengths:** CASP14-level accuracy on many domains; calibrated pLDDT; open AlphaFold 2 code and weights for academic use.  
**Limitations:** MSA-dependent; static models; weak on disorder, some orphans, and complexes unless a multimer system is used.  
**Evidence:** CASP14 independent assessment; later CASP rounds used AlphaFold 2 as the core of most successful pipelines [Kryshtafovych et al., Proteins 2023].

### AlphaFold 3

**Developer:** Google DeepMind and Isomorphic Labs  
**Reference:** [Abramson et al., Nature 2024, DOI: 10.1038/s41586-024-07487-w]

**Use:** Joint prediction of biomolecular complexes, including ligands and nucleic acids.  
**Strengths:** Broader molecular scope than AlphaFold 2; CASP16 ligand baseline outperformed participating groups on the reported pose metric [Gilson et al., Proteins 2026].  
**Limitations:** Novel ligand poses remain hard [Morehead et al., Nat Mach Intell 2026]; nucleic-acid accuracy remains poor without templates [Kretsch et al., Proteins 2026]; chirality violations were reported by the authors (4.4% on their PoseBusters analysis) [Abramson et al., Nature 2024].  
**Access (verified 2026-12-31):** Inference code is Apache 2.0 as of release v3.0.3 (9 June 2026). Model parameters remain under separate non-commercial terms. Academic users can request weights; commercial use is a separate licensed route. Source: [AlphaFold 3 repository](https://github.com/google-deepmind/alphafold3) and [v3.0.3 release notes](https://github.com/google-deepmind/alphafold3/releases/tag/v3.0.3).  
**Evidence label:** peer-reviewed method paper; licensing is a software release fact, not a scientific replication.

### RoseTTAFold and RoseTTAFold All-Atom

**RoseTTAFold:** three-track network over sequence, pairwise features, and coordinates; accuracy approached AlphaFold 2 in the authors’ CASP14 comparison, and the method predicted some protein–protein complexes from sequence [Baek et al., Science 2021, DOI: 10.1126/science.abj8754]. **Evidence label:** peer-reviewed.

**RoseTTAFold All-Atom:** unified modelling of proteins, nucleic acids, small molecules, metals, and modifications [Krishna et al., Science 2024, DOI: 10.1126/science.adl2528]. **Evidence label:** peer-reviewed. Independent ligand comparisons should use the same benchmark and training cut-offs as AlphaFold 3; do not treat unmatched paper tables as a ranking.

### ESMFold

**Reference:** [Lin et al., Science 2023, DOI: 10.1126/science.ade2574]

**Strengths:** Single-sequence inference; large speed gain; useful for metagenomic scale.  
**Limitations:** Not the top CASP strategy when high accuracy is required; language-model-only entries lagged AlphaFold-like networks in CASP16 [Yuan et al., Proteins 2026].  
**When comparisons are unreliable:** Atlas coverage numbers are not accuracy numbers. High-confidence ESMFold models still need the same confidence and experimental checks as AlphaFold models.

### ColabFold

**Reference:** [Mirdita et al., Nat Methods 2022, DOI: 10.1038/s41592-022-01488-1]

ColabFold is an access and acceleration layer around AlphaFold 2 or RoseTTAFold, not a separate folding theory. Its contribution is faster homology search and practical notebooks. CASP16 used ColabFold MSAs as a controlled input in a special “model 6” experiment so assessors could separate MSA construction from network architecture [Yuan et al., Proteins 2026].

### Where method comparisons are unreliable

- **Best-of-CASP versus default server runs:** CASP15 best models are not the same as a single default AlphaFold job [Kryshtafovych et al., Proteins 2023].
- **Different metrics:** GDT_TS, TM-score, lDDT, RMSD, DockQ, and LDDT-PLI are not interchangeable.
- **Different inputs:** MSA depth, templates, stoichiometry, and sampling change outcomes. CASP16 Phase 0 withheld stoichiometry; many groups still recovered it for about 70% of targets [Kryshtafovych et al., Proteins 2026, DOI: 10.1002/prot.70076].
- **Ligand benchmarks with leaked pocket or holo structures:** classical docking often receives the experimental protein structure; blind cofolding does not. Rankings reverse if that difference is ignored [Abramson et al., Nature 2024].
- **Paper-versus-paper ligand tables** without a shared test set and training cut-off.

---

## 4. Recent Developments and Validation Status

### Published assessments through CASP16

CASP16 took place in 2024. Assessment papers appeared online in 2025 and in *Proteins* volume 94 in January 2026. They were already public before this 2026-12-31 review.

- Monomers: plateau near experimental agreement; remaining errors concentrated in large, truncated, or complex-derived chains [Yuan et al., Proteins 2026; Kryshtafovych et al., Proteins 2026].
- Complexes: moderate further progress after CASP15; ranking and stoichiometry remain bottlenecks; immune complexes remain hard [Zhang et al., Proteins 2026].
- Ligands: deep learning ahead of classical docking on the CASP16 set, affinity prediction still weak [Gilson et al., Proteins 2026].
- RNA: no notable accuracy jump versus earlier blind challenges after accounting for templates [Kretsch et al., Proteins 2026].

**Validation status:** independent benchmark; peer-reviewed.

### CASP17 (2026): results posted, assessment papers not yet published

The Prediction Center states that CASP17 modelling ended in August 2026, numerical results were posted, and the conference was held in Rome on 1–5 December 2026 ([CASP17 home](https://predictioncenter.org/casp17/), accessed 2026-12-31). Official monomer and multimer leaderboards are online.

On the default monomer leaderboard view (human targets; sum of z-scores with outliers below −2 removed), Zheng-ICFold ranked first by sum z-score among groups scored on 39 targets. On the overall multimer leaderboard, Zheng-Server ranked first by the same sum-z-score criterion among groups scored on 114 targets. These are official numerical rankings, **not** peer-reviewed assessment papers. Rank order changes with the z-score filter, target subset, and category. CASP17 assessment papers were not published as of 2026-12-31.

**Validation status:** official independent numerical results posted; peer-reviewed assessment pending. Do not treat news reports of category winners as a substitute for the assessors’ papers.

The CASP17 organizers’ own description of the experiment states that CASP16 suggested a performance plateau for some protein tasks, and that CASP17 therefore emphasized immune complexes, ligands, nucleic acids, ensembles, and difficult proteins with weak evolutionary information ([CASP17 home](https://predictioncenter.org/casp17/)).

### What still needs validation

1. CASP17 assessor papers, including whether immune-complex and ligand categories moved beyond CASP16.
2. Whether ligand pose success transfers to novel chemotypes outside PoseBusters-like sets [Morehead et al., Nat Mach Intell 2026].
3. Ensemble and dynamics methods against NMR, SAXS, and multiple experimental conformations.
4. Nucleic-acid prediction without homologous templates.
5. Prospective experimental tests of design and drug-discovery claims, not only retrospective PDB recovery.

---

## 5. Open Questions, Disagreements, and Adoption Barriers

### Open questions

1. **Has monomer prediction reached the experimental ceiling?** CASP16 assessors argued that further gains are hard to measure because agreement is already near experimental uncertainty for most monomers [Kryshtafovych et al., Proteins 2026]. Hard subsets remain.
2. **Can immune complexes be predicted without extensive sampling and human intervention?** CASP16 success was partial and method-dependent [Zhang et al., Proteins 2026].
3. **Do cofolding models learn binding physics or training-set pose statistics?** PoseBench found a gap between structural pose accuracy and chemically specific interactions on new targets [Morehead et al., Nat Mach Intell 2026].
4. **How should disordered and multi-state proteins be represented?** A single PDB-like model is the wrong object for many IDRs [Ruff & Pappu, J Mol Biol 2021].

### Reproducibility gaps

- Predictions vary with random seed, MSA, and recycling. CASP pipelines that sample thousands of models are not the same experiment as one Colab notebook.
- Training-set date cut-offs change ligand and complex scores. AlphaFold 3 PoseBusters numbers used an earlier training cut-off than the main model [Abramson et al., Nature 2024].
- Database versions of AlphaFold DB lag UniProt; some sequences are omitted by length or chemistry filters [Varadi et al., Nucleic Acids Res 2024].

### Adoption barriers

- **Compute and access:** local AlphaFold 2/ColabFold is routine for many academic labs; AlphaFold 3 weights remain under non-commercial terms.
- **Interpretation:** users still over-read low-confidence coordinates and under-use PAE.
- **Licences:** code licences and weight licences differ. Check the current terms before commercial use.
- **Experimental follow-up:** predictions accelerate structure determination; they do not replace maps, ligands, or functional assays [Terwilliger et al., Nat Methods 2024].

This overview is educational. It is not clinical, diagnostic, or regulatory guidance.

---

## 6. Where to Go Next

### Learn

1. Primer: [Protein structure prediction](/learn/protein-structure-prediction)
2. Related primer: [Foundation models in biology](/learn/foundation-models)
3. Glossary concepts: Protein structure, Protein folding, Protein domain, Ligand
4. Learning Hub: [/#/learn](/#/learn)

### Explore

- Method: [Protein structure prediction](/#/glossary) (methodology ID 44)
- Experimental methods: X-ray crystallography; Cryogenic electron microscopy
- Datasets: [CASP / Prediction Center](https://predictioncenter.org/); [UniProt](https://www.uniprot.org/); [PDB](https://www.rcsb.org/); [AlphaFold DB](https://alphafold.ebi.ac.uk/)
- Structures catalogue: [/#/structures](/#/structures)
- Models catalogue: [/#/models](/#/models) — search AlphaFold, RoseTTAFold, ESMFold
- Tools: [ColabFold](https://github.com/sokrypton/ColabFold); [AlphaFold 3 code](https://github.com/google-deepmind/alphafold3); [RoseTTAFold All-Atom](https://github.com/baker-laboratory/RoseTTAFold-All-Atom)

### Discover

- Developments feed: [/#/intelligence](/#/intelligence)
- Watch CASP17 assessment papers when they appear in *Proteins*

### Primary literature

1. Jumper et al., Nature 2021, DOI: 10.1038/s41586-021-03819-2 — AlphaFold 2
2. Tunyasuvunakool et al., Nature 2021, DOI: 10.1038/s41586-021-03828-1 — human proteome predictions and pLDDT bands
3. Baek et al., Science 2021, DOI: 10.1126/science.abj8754 — RoseTTAFold
4. Evans et al., bioRxiv 2021, DOI: 10.1101/2021.10.04.463034 — AlphaFold-Multimer (**preprint**)
5. Mirdita et al., Nat Methods 2022, DOI: 10.1038/s41592-022-01488-1 — ColabFold
6. Akdel et al., Nat Struct Mol Biol 2022, DOI: 10.1038/s41594-022-00849-w — community assessment of AlphaFold 2 applications
7. Lin et al., Science 2023, DOI: 10.1126/science.ade2574 — ESMFold
8. Kryshtafovych et al., Proteins 2023, DOI: 10.1002/prot.26617 — CASP15
9. Abramson et al., Nature 2024, DOI: 10.1038/s41586-024-07487-w — AlphaFold 3
10. Krishna et al., Science 2024, DOI: 10.1126/science.adl2528 — RoseTTAFold All-Atom
11. Terwilliger et al., Nat Methods 2024, DOI: 10.1038/s41592-023-02087-4 — predictions as hypotheses
12. Varadi et al., Nucleic Acids Res 2024, DOI: 10.1093/nar/gkad1011 — AlphaFold DB
13. Kryshtafovych et al., Proteins 2026, DOI: 10.1002/prot.70076 — CASP16 overview
14. Yuan et al., Proteins 2026, DOI: 10.1002/prot.70031 — CASP16 monomers
15. Zhang et al., Proteins 2026, DOI: 10.1002/prot.70068 — CASP16 complexes
16. Gilson et al., Proteins 2026, DOI: 10.1002/prot.70061 — CASP16 ligands
17. Kretsch et al., Proteins 2026, DOI: 10.1002/prot.70072 — CASP16 nucleic acids
18. Morehead et al., Nat Mach Intell 2026, DOI: 10.1038/s42256-025-01160-1 — PoseBench
19. Ruff & Pappu, J Mol Biol 2021, DOI: 10.1016/j.jmb.2021.167208 — disorder
20. Šali & Blundell, J Mol Biol 1993, DOI: 10.1006/jmbi.1993.1626 — comparative modelling
21. Jumper et al., Proteins 2021, DOI: 10.1002/prot.26257 — AlphaFold at CASP14
22. Terwilliger et al., Nat Methods 2022, DOI: 10.1038/s41592-022-01645-6 — prediction with density maps

### Practical questions

- **Should I trust this AlphaFold model?** Inspect pLDDT and PAE, check whether the region is disordered, and compare with any experimental data. Treat the coordinates as a hypothesis.
- **AlphaFold, ESMFold, or homology modelling?** Use a close experimental template when one exists and local detail matters. Use AlphaFold 2 or ColabFold for routine monomer models. Use ESMFold when throughput matters more than matching the best CASP pipelines. Use AlphaFold 3 or RoseTTAFold All-Atom only when the question is a complex, and then check independent ligand or nucleic-acid caveats.
- **Can I dock a drug into an apo AlphaFold model?** Sometimes as a hypothesis. Ligand-aware cofolding is stronger on many benchmarks, but novel poses and affinity ranking remain unreliable.

---

**End of State-of-the-Field Overview**
