import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postgres from "postgres";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadEnv() {
  for (const file of [".env.local", ".env"]) {
    const fullPath = path.join(root, file);
    if (!existsSync(fullPath)) continue;
    for (const line of readFileSync(fullPath, "utf8").split("\n")) {
      const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (match && !process.env[match[1]]) {
        process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, "");
      }
    }
  }
}

loadEnv();
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  console.error("DATABASE_URL is not set");
  process.exit(1);
}

const sql = postgres(databaseUrl, { max: 1 });

function slugify(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

async function findByName(type, name) {
  const rows = await sql`
    SELECT id FROM entities
    WHERE entity_type = ${type} AND lower(name) = ${name.toLowerCase()}
    LIMIT 1
  `;
  return rows[0]?.id || null;
}

async function ensureEntity(row) {
  const existing = await findByName(row.entityType, row.name);
  if (existing) return existing;
  const [entity] = await sql`
    INSERT INTO entities (
      entity_type, slug, name, summary, status, visibility,
      published_at, created_by, updated_by, reviewed_by, reviewed_at
    ) VALUES (
      ${row.entityType}, ${row.slug || slugify(row.name)}, ${row.name}, ${row.summary},
      'published', 'public', now(), 'bioatlas-editorial', 'bioatlas-editorial',
      'bioatlas-editorial', now()
    )
    ON CONFLICT (slug) DO UPDATE SET 
      summary = EXCLUDED.summary,
      updated_by = 'bioatlas-editorial'
    RETURNING id
  `;
  return entity.id;
}

async function relate(fromId, toId, type) {
  if (!fromId || !toId || fromId === toId) return;
  await sql`
    INSERT INTO entity_relations (from_entity_id, to_entity_id, relation_type, status)
    VALUES (${fromId}, ${toId}, ${type}, 'published')
    ON CONFLICT (from_entity_id, to_entity_id, relation_type) DO NOTHING
  `;
}

async function addExternalId(entityId, scheme, value) {
  await sql`
    INSERT INTO entity_external_ids (entity_id, scheme, value)
    VALUES (${entityId}, ${scheme}, ${value})
    ON CONFLICT (scheme, value) DO NOTHING
  `;
}

try {
  console.log("Seeding foundation models overview content...");

  // Create the biological domain if it doesn't exist
  const aiDomainId = await ensureEntity({
    entityType: "biological_domain",
    name: "AI & Computational Research",
    summary: "Artificial intelligence, machine learning, and computational methods applied to biological research.",
    slug: "ai-computational-research",
  });
  await sql`
    INSERT INTO biological_domains (entity_id)
    VALUES (${aiDomainId})
    ON CONFLICT (entity_id) DO NOTHING
  `;

  // Create key concepts for foundation models
  const concepts = [
    {
      name: "Foundation Model",
      summary: "Large-scale neural network pretrained on vast corpora using self-supervised learning, serving as a foundation for diverse downstream tasks.",
      definition: "A large-scale machine learning model trained on broad data at scale (typically using self-supervised learning) that can be adapted to a wide range of downstream tasks through fine-tuning or transfer learning. In biology, foundation models are trained on protein sequences, DNA sequences, single-cell transcriptomes, or protein structures to learn generalizable biological representations.",
      whyItMatters: "Foundation models enable transfer learning to data-scarce tasks, learn rich representations of biological entities without manual annotation, and can generalize across modalities (sequence, structure, function) and organisms when pretrained on sufficiently diverse data.",
      example: "AlphaFold 2 is pretrained on protein sequences and structures to learn protein folding; scGPT is pretrained on 33 million single cells to learn gene–gene and cell–cell relationships.",
      commonConfusion: "Foundation models are not task-specific models trained only on labeled data. They use self-supervised pretraining on unlabeled data before optional fine-tuning on specific tasks.",
      level: "Advanced",
      priority: "Essential",
      domain: aiDomainId,
    },
    {
      name: "Transfer Learning",
      summary: "Machine learning technique where a model pretrained on one task is adapted to a different but related task.",
      definition: "A machine learning approach that leverages knowledge gained from training on a large general dataset (pretraining) and applies it to solve a specific task with limited task-specific data (fine-tuning). Transfer learning is the core mechanism enabling foundation models to work in data-scarce settings.",
      whyItMatters: "Most biological tasks have limited labeled data (e.g., rare protein functions, disease-specific cell states). Transfer learning from foundation models trained on millions of sequences or cells enables accurate predictions with hundreds or thousands of examples instead of millions.",
      example: "Geneformer pretrained on 30 million cells can be fine-tuned on 500 labeled cells from a rare disease to predict cell types with >90% accuracy.",
      commonConfusion: "Transfer learning is not simply training a model on one dataset and testing on another. It specifically involves pretraining on a large general dataset followed by fine-tuning on task-specific data.",
      level: "Core",
      priority: "Essential",
      domain: aiDomainId,
    },
    {
      name: "Self-Supervised Learning",
      summary: "Training paradigm that generates supervisory signals from the data itself without manual annotation.",
      definition: "A training objective where labels are automatically generated from the input data rather than provided by human annotators. Common self-supervised tasks include predicting masked tokens (e.g., masked amino acids in a protein sequence) or next-token prediction (e.g., predicting the next nucleotide in a genome).",
      whyItMatters: "Biological sequence data (DNA, RNA, proteins) and expression data (single-cell transcriptomes) are abundant but mostly unlabeled. Self-supervised learning enables models to learn from billions of sequences without requiring functional annotations, then transfer that knowledge to annotated tasks.",
      example: "ESM-2 learns protein representations by predicting masked amino acids in protein sequences from UniProt; no functional labels needed during pretraining.",
      commonConfusion: "Self-supervised learning is not unsupervised learning (which finds patterns without any labels). Self-supervision generates labels from data structure; e.g., 'What amino acid was masked?' has a correct answer.",
      level: "Advanced",
      priority: "Core",
      domain: aiDomainId,
    },
    {
      name: "Protein Language Model",
      summary: "Neural network trained on protein sequences using language-modeling objectives to learn representations of protein structure and function.",
      definition: "A transformer-based model pretrained on large protein sequence databases (e.g., UniProt) using masked language modeling or next-token prediction. These models learn to encode evolutionary, structural, and functional information into sequence embeddings that can be used for structure prediction, function annotation, fitness prediction, and protein design.",
      whyItMatters: "Protein language models have enabled zero-shot structure prediction (ESMFold), improved function annotation (ESM-2 embeddings), and generative protein design (ESM-3). They capture evolutionary constraints learned from billions of natural protein sequences.",
      example: "ESM-2 (650M parameters) trained on 250 million UniProt sequences achieves state-of-the-art on protein function annotation tasks without task-specific training.",
      commonConfusion: "Protein language models encode sequence information and evolutionary patterns, but do not explicitly model 3D atomic coordinates unless coupled with a structure module (like ESMFold or AlphaFold).",
      level: "Advanced",
      priority: "Core",
      domain: aiDomainId,
    },
    {
      name: "Embedding",
      summary: "Learned numerical vector representation of a biological entity (gene, protein, cell) that encodes its properties in a continuous space.",
      definition: "A dense, low-dimensional vector representation of a high-dimensional input (e.g., a gene represented as a 256-dimensional vector instead of a 20,000-dimensional one-hot encoding across all genes). Embeddings are learned by neural networks to capture semantic or functional relationships: entities with similar embeddings have similar properties.",
      whyItMatters: "Embeddings enable transfer learning, visualization (e.g., UMAP of cell embeddings), and similarity search (finding proteins with similar function). Foundation models produce embeddings that capture complex biological relationships learned from large-scale pretraining data.",
      example: "Geneformer produces gene embeddings where genes with similar regulatory roles have similar embeddings; scGPT produces cell embeddings where cells of the same type cluster together.",
      commonConfusion: "Embeddings are learned representations, not hand-crafted features. The same gene will have different embeddings in different foundation models depending on what the model learned during pretraining.",
      level: "Advanced",
      priority: "Core",
      domain: aiDomainId,
    },
  ];

  const conceptIds = {};
  for (const concept of concepts) {
    const id = await ensureEntity({
      entityType: "concept",
      name: concept.name,
      summary: concept.summary,
      slug: slugify(concept.name),
    });
    await sql`
      INSERT INTO concepts (
        entity_id, concept_kind, level, priority, definition, why_it_matters,
        example, common_confusion
      ) VALUES (
        ${id}, 'technology', ${concept.level}, ${concept.priority},
        ${concept.definition}, ${concept.whyItMatters}, ${concept.example},
        ${concept.commonConfusion}
      )
      ON CONFLICT (entity_id) DO UPDATE SET
        definition = EXCLUDED.definition,
        why_it_matters = EXCLUDED.why_it_matters,
        example = EXCLUDED.example
    `;
    conceptIds[concept.name] = id;
    if (concept.domain) {
      await relate(id, concept.domain, "in_domain");
    }
  }

  // Create key datasets referenced in overview
  const datasets = [
    {
      name: "CASP (Critical Assessment of Structure Prediction)",
      summary: "Biennial blind protein structure prediction assessment; independent benchmark for evaluating structure-prediction methods.",
      accessUrl: "https://predictioncenter.org/",
      version: "CASP15 (2022)",
    },
    {
      name: "UniProt",
      summary: "Comprehensive protein sequence and functional annotation database with >250 million sequences.",
      accessUrl: "https://www.uniprot.org/",
    },
    {
      name: "Protein Data Bank (PDB)",
      summary: "Global archive of experimentally determined 3D structures of proteins, nucleic acids, and complex assemblies.",
      accessUrl: "https://www.rcsb.org/",
    },
    {
      name: "CELLxGENE",
      summary: "Single-cell data portal with >50 million annotated cells from human and model organisms.",
      accessUrl: "https://cellxgene.cziscience.com/",
    },
    {
      name: "Genecorpus-30M",
      summary: "Pretraining corpus of 29.9 million human single-cell transcriptomes used to train Geneformer.",
      accessUrl: "https://huggingface.co/datasets/ctheodoris/Genecorpus-30M",
    },
  ];

  const datasetIds = {};
  for (const dataset of datasets) {
    const id = await ensureEntity({
      entityType: "dataset",
      name: dataset.name,
      summary: dataset.summary,
      slug: slugify(dataset.name),
    });
    await sql`
      INSERT INTO datasets (entity_id, access_url, version)
      VALUES (${id}, ${dataset.accessUrl}, ${dataset.version || null})
      ON CONFLICT (entity_id) DO UPDATE SET access_url = EXCLUDED.access_url
    `;
    datasetIds[dataset.name] = id;
  }

  // Create key publications (DOIs from overview)
  const publications = [
    {
      name: "Accurate structure prediction of biomolecular interactions with AlphaFold 3",
      venue: "Nature",
      publishedOn: "2024-05-08",
      doi: "10.1038/s41586-024-07487-w",
      summary: "AlphaFold 3 extends structure prediction to protein–nucleic acid, protein–ligand, and modified protein complexes.",
    },
    {
      name: "Simulating 500 million years of evolution with a language model",
      venue: "Science",
      publishedOn: "2025-01-01",
      doi: "10.1126/science.ads0018",
      summary: "ESM-3: 98-billion-parameter multimodal protein foundation model that generated a novel fluorescent protein.",
    },
    {
      name: "Sequence modeling and design from molecular to genome scale with Evo",
      venue: "Science",
      publishedOn: "2024-11-15",
      doi: "10.1126/science.ado9336",
      summary: "Evo: 7-billion-parameter genomic foundation model with 131k-nucleotide context; generates functional CRISPR systems.",
    },
    {
      name: "scGPT: toward building a foundation model for single-cell multi-omics using generative AI",
      venue: "Nature Methods",
      publishedOn: "2024-02-26",
      doi: "10.1038/s41592-024-02201-0",
      summary: "scGPT: Transformer foundation model pretrained on 33 million cells for cell-type annotation and perturbation prediction.",
    },
    {
      name: "Transfer learning enables predictions in network biology",
      venue: "Nature",
      publishedOn: "2023-05-31",
      doi: "10.1038/s41586-023-06139-9",
      summary: "Geneformer: Context-aware transformer pretrained on 30 million single-cell transcriptomes for gene network inference.",
    },
    {
      name: "Generalized biomolecular modeling and design with RoseTTAFold All-Atom",
      venue: "Science",
      publishedOn: "2024-03-07",
      doi: "10.1126/science.adl2528",
      summary: "RoseTTAFold All-Atom: Unified structure prediction for proteins, nucleic acids, small molecules, and modifications.",
    },
    {
      name: "Critical assessment of methods of protein structure prediction (CASP)—Round XV",
      venue: "Proteins",
      publishedOn: "2023-12-01",
      doi: "10.1002/prot.26617",
      summary: "CASP15 assessment: AlphaFold 2–based methods achieved <3 Å Cα RMSD for >90% of single-protein targets.",
    },
    {
      name: "Progress and opportunities of foundation models in bioinformatics",
      venue: "Briefings in Bioinformatics",
      publishedOn: "2024-10-26",
      doi: "10.1093/bib/bbae548",
      summary: "Comprehensive survey of foundation models for sequence, structure, and function in bioinformatics.",
    },
    {
      name: "The Nucleotide Transformer: Building and Evaluating Robust Foundation Models for Human Genomics",
      venue: "Nature Methods",
      publishedOn: "2024-11-28",
      doi: "10.1038/s41592-024-02523-z",
      summary: "Nucleotide Transformer: Up to 2.5B-parameter DNA foundation models for variant prioritization and regulatory-element prediction.",
    },
  ];

  const publicationIds = {};
  for (const paper of publications) {
    const id = await ensureEntity({
      entityType: "publication",
      name: paper.name,
      summary: paper.summary,
      slug: slugify(paper.name),
    });
    await sql`
      INSERT INTO publications (entity_id, publication_type, published_on, venue, doi)
      VALUES (
        ${id}, 
        ${paper.venue === "bioRxiv" ? "preprint" : "journal"}, 
        ${paper.publishedOn}, 
        ${paper.venue}, 
        ${paper.doi}
      )
      ON CONFLICT (entity_id) DO UPDATE SET doi = EXCLUDED.doi
    `;
    await addExternalId(id, "doi", paper.doi);
    publicationIds[paper.name] = id;
  }

  // Create the overview document as a source/reference
  const overviewId = await ensureEntity({
    entityType: "source",
    name: "State of the Field: Foundation Models for Biology (2026-12-02)",
    summary: "Comprehensive editorial overview of foundation models in biology: protein, genomic, and single-cell models through late 2024. Reviews capabilities, comparisons, limitations, recent developments, and open questions.",
    slug: "foundation-models-biology-overview-2026-12",
  });
  await sql`
    INSERT INTO sources (entity_id, source_kind, url, title, accessed_at, reliability)
    VALUES (
      ${overviewId},
      'other',
      'https://github.com/ovaity/bioatlas/blob/main/editorial/foundation-models-biology-state-of-field-2026-12-02.md',
      'State of the Field: Foundation Models for Biology',
      now(),
      'primary'
    )
    ON CONFLICT (entity_id) DO UPDATE SET url = EXCLUDED.url
  `;

  // Link overview to domain
  await relate(overviewId, aiDomainId, "in_domain");

  // Link overview to key publications it cites
  for (const paperId of Object.values(publicationIds)) {
    await relate(overviewId, paperId, "describes");
  }

  // Link overview to concepts it explains
  for (const conceptId of Object.values(conceptIds)) {
    await relate(overviewId, conceptId, "describes");
  }

  // Link overview to datasets it references
  for (const datasetId of Object.values(datasetIds)) {
    await relate(overviewId, datasetId, "describes");
  }

  // Create relationships between concepts
  await relate(conceptIds["Foundation Model"], conceptIds["Transfer Learning"], "enables");
  await relate(conceptIds["Foundation Model"], conceptIds["Self-Supervised Learning"], "uses");
  await relate(conceptIds["Foundation Model"], conceptIds["Embedding"], "uses");
  await relate(conceptIds["Protein Language Model"], conceptIds["Foundation Model"], "part_of");
  await relate(conceptIds["Transfer Learning"], conceptIds["Embedding"], "uses");

  console.log("✅ Foundation models overview content seeded successfully");
  console.log(`   - Created/updated ${Object.keys(conceptIds).length} concepts`);
  console.log(`   - Created/updated ${Object.keys(datasetIds).length} datasets`);
  console.log(`   - Created/updated ${Object.keys(publicationIds).length} publications`);
  console.log(`   - Created overview source entity: ${overviewId}`);
  
} catch (error) {
  console.error("Error seeding foundation models overview:", error);
  process.exit(1);
} finally {
  await sql.end();
}
