import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

async function loadProductionSearch() {
  const [app, dataSource] = await Promise.all([
    readFile(new URL("../public/app.js", import.meta.url), "utf8"),
    readFile(new URL("../public/data/data.js", import.meta.url), "utf8"),
  ]);
  const startMarker = "  function normalizeSearchText(value) {";
  const endMarker = "  function renderGrid() {";
  const start = app.indexOf(startMarker);
  const end = app.indexOf(endMarker, start);
  assert.notEqual(start, -1, "could not find the production search helper");
  assert.notEqual(end, -1, "could not find the end of the production search block");
  assert.ok(end > start, "production search block markers are out of order");

  const dataStart = dataSource.indexOf("window.DATA =");
  assert.ok(dataStart >= 0, "could not find the packaged atlas data");
  let json = dataSource.slice(dataStart + "window.DATA =".length).trim();
  if (json.endsWith(";")) json = json.slice(0, -1);
  const data = JSON.parse(json);

  const context = {
    allEntries: [
      ...data.glossary.map((entry) => ({ ...entry, kind: "term" })),
      ...data.methodologies.map((entry) => ({ ...entry, kind: "method" })),
    ],
    glossaryState: { q: "", type: "", level: "", priority: "", domain: "", video: "" },
    videos: {},
    idFor: (entry) => entry.ID,
  };
  vm.runInNewContext(
    `${app.slice(start, end)}\nthis.search = { normalizeSearchText, matchesQuery, filteredEntries };`,
    context,
    { filename: "public/app.js" },
  );

  return { data, context, search: context.search };
}

test("normalizes glossary queries and searchable values consistently", async () => {
  const { data, search } = await loadProductionSearch();
  const method = data.methodologies.find((entry) => entry.ID === 16);
  assert.ok(method, "expected packaged methodology ID 16");
  const originalName = method.Methodology;
  const methodEntry = { ...method, kind: "method" };

  for (const query of [
    "single cell RNA sequencing",
    "SINGLE-CELL RNA SEQUENCING",
    "single‐cell RNA sequencing",
    "single‑cell RNA sequencing",
    "single - cell RNA sequencing",
    " single  \tcell  RNA\n sequencing ",
  ]) {
    assert.equal(search.matchesQuery(methodEntry, query), true, query);
  }
  assert.equal(search.matchesQuery(methodEntry, "cell RNA"), true);

  const mixedWhitespace = {
    kind: "method",
    Methodology: "Single‑ cell\r\nRNA\tsequencing",
  };
  const fixtureSnapshot = structuredClone(mixedWhitespace);
  assert.equal(search.matchesQuery(mixedWhitespace, " single   cell RNA sequencing "), true);
  assert.equal(mixedWhitespace.Methodology, fixtureSnapshot.Methodology);
  assert.equal(method.Methodology, originalName);

  for (const query of ["", " \t\u00a0\n", "---", " \u2010\u2011 "]) {
    assert.equal(search.matchesQuery({ kind: "method" }, query), true, JSON.stringify(query));
  }
  assert.equal(search.normalizeSearchText("single--cell"), "single cell");
  assert.equal(search.normalizeSearchText("single - cell"), "single cell");
});

test("preserves searchable fields, substring matching, filters, and scientific punctuation", async () => {
  const { data, context, search } = await loadProductionSearch();

  for (const field of ["Term", "Acronym", "Definition", "Domain", "Related concepts"]) {
    assert.equal(search.matchesQuery({ kind: "term", [field]: "A searchable Needle value" }, "needle"), true, field);
  }
  for (const field of ["Methodology", "Category", "Purpose", "Common tools / platforms"]) {
    assert.equal(search.matchesQuery({ kind: "method", [field]: "A searchable Needle value" }, "needle"), true, field);
  }
  assert.equal(search.matchesQuery({ kind: "term", Example: "needle" }, "needle"), false);
  assert.equal(search.matchesQuery({ kind: "term", Term: null, Acronym: "", Definition: undefined }, "needle"), false);

  assert.equal(search.matchesQuery({ kind: "term", Term: "CD4" }, "CD4+"), false);
  assert.equal(search.matchesQuery({ kind: "term", Term: "CD4+" }, "CD4"), true);
  assert.equal(search.matchesQuery({ kind: "term", Term: "p.His92Arg" }, "pHis92Arg"), false);
  assert.equal(search.matchesQuery({ kind: "term", Term: "α-synuclein" }, "α synuclein"), true);
  assert.equal(search.matchesQuery({ kind: "term", Term: "β-synuclein" }, "α synuclein"), false);
  for (const dash of ["−", "‒", "–", "—", "﹘", "－"]) {
    assert.equal(search.matchesQuery({ kind: "term", Term: `p.Thr${dash}42` }, "p.Thr 42"), false, dash);
    assert.equal(search.matchesQuery({ kind: "term", Term: `p.Thr${dash}42` }, "p.Thr42"), false, dash);
  }

  const methodCount = data.methodologies.length;
  context.glossaryState.q = "single cell RNA";
  context.glossaryState.type = "method";
  context.glossaryState.level = "Core";
  context.glossaryState.priority = "Essential";
  context.glossaryState.domain = "Single-cell";
  context.glossaryState.video = "curated";
  context.videos[16] = true;
  const isMethod16 = (entry) => entry.kind === "method" && entry.ID === 16;
  assert.equal(search.filteredEntries().filter(isMethod16).length, 1);
  for (const [filter, value] of [
    ["type", "term"],
    ["level", "Advanced"],
    ["priority", "Optional"],
    ["domain", "Not a domain"],
    ["video", "search"],
  ]) {
    const current = context.glossaryState[filter];
    context.glossaryState[filter] = value;
    assert.equal(search.filteredEntries().some(isMethod16), false, `${filter} filter`);
    context.glossaryState[filter] = current;
  }

  context.glossaryState.type = "term";
  assert.equal(search.filteredEntries().some(isMethod16), false);

  context.glossaryState.q = "---";
  context.glossaryState.type = "method";
  context.glossaryState.level = "";
  context.glossaryState.priority = "";
  context.glossaryState.domain = "";
  context.glossaryState.video = "";
  assert.equal(search.filteredEntries().length, methodCount);
});

test("uses the native Next.js build expected by Vercel", async () => {
  const [packageJson, layout, page] = await Promise.all([
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
  ]);

  const pkg = JSON.parse(packageJson);
  assert.equal(pkg.engines.node, "22.x");
  assert.equal(pkg.scripts.dev, "next dev");
  assert.equal(pkg.scripts.build, "next build");
  assert.equal(pkg.scripts.start, "next start");
  assert.equal(pkg.devDependencies.vinext, undefined);
  assert.equal(pkg.devDependencies.wrangler, undefined);

  assert.match(layout, /title: "BioAtlas \| OVAITY"/);
  assert.match(layout, /The OVAITY BioAtlas is a free, continuously expanding knowledge base/);
  assert.match(page, /Building or managing life-science research\?/);
  assert.match(page, /href="https:\/\/www\.ovaity\.com" className="brand"/);
  assert.match(page, /aria-label="Visit the OVAITY website"/);
  assert.match(page, /href="https:\/\/www\.ovaity\.com\/#waitlist"/);
  assert.match(page, /target="_blank"/);
  assert.match(page, /rel="noopener noreferrer"/);
  assert.match(page, /aria-label="Join the OVAITY waitlist \(opens in a new tab\)"/);
});

test("ships the full BioAtlas-to-OVAITY CTA with accessible external links", async () => {
  const [app, css, page, layout] = await Promise.all([
    readFile(new URL("../public/app.js", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(app, /Ready to put your knowledge to work\?/i);
  assert.match(app, /You&rsquo;ve learned the language\. Now connect the science\./);
  assert.match(app, /BioAtlas helps you understand life-science concepts and methods\./);
  assert.match(app, /https:\/\/www\.ovaity\.com\/#waitlist/);
  assert.match(app, /https:\/\/www\.ovaity\.com/);
  assert.match(app, /rel="noopener noreferrer"/);
  assert.match(app, /Learn with BioAtlas\. Work with OVAITY\./);

  assert.match(page, /className="sidebar-cta"/);
  assert.match(css, /\.sidebar-cta:focus-visible/);
  assert.match(css, /\.platform-cta-primary:focus-visible/);
  assert.match(css, /@media \(max-width: 760px\)/);

  assert.doesNotMatch(layout, /data\/data\.js/);
  assert.doesNotMatch(layout, /data\/videos\.js/);
  assert.match(page, /app\.js\?v=20260923-7" strategy="afterInteractive"/);
  assert.match(app, /visibleAtlasGraph/);
  assert.match(app, /atlasSpineSeeds/);
  assert.match(app, /openExplorerNode/);
  assert.match(app, /The live knowledge graph/);
  assert.match(app, /openProvidersModal/);
  assert.match(app, /open-run-providers/);
  assert.match(app, /openModelModal/);
  assert.match(app, /modal-wide/);
  assert.match(app, /provider-logo/);
  assert.match(app, /MODELS_PAGE_SIZE/);
  assert.match(app, /Where you can run them/);
  assert.match(app, /mountInteractiveGraph/);
  assert.match(app, /setScale/);
  assert.match(app, /graphWorldSize/);
  assert.match(app, /fitViewBox/);
  assert.match(app, /visibleLabels/);
  assert.match(app, /data-zoom/);
  assert.match(css, /\.graph-zoom/);
  assert.match(app, /filterModels/);
  assert.match(app, /Filtered knowledge graph/);
  assert.match(app, /All run providers/);
  assert.match(css, /\.graph-stage/);
  assert.match(css, /\.graph-tooltip/);
  assert.match(page, /href=\{`\/#\/\$\{item.route\}`\}/);
  assert.match(page, /label: "Home"/);
  assert.match(page, /label: "Learning Hub"/);
  assert.match(page, /label: "Atlas"/);
  assert.match(page, /label: "Learn"/);
  assert.match(page, /label: "Explore"/);
  assert.match(page, /label: "Discover"/);
  assert.match(page, /route: "overview"/);
  assert.match(page, /route: "learn"/);
  assert.match(page, /route: "glossary"/);
  assert.match(page, /route: "models"/);
  assert.match(page, /route: "structures"/);
  assert.match(page, /route: "intelligence"/);
  assert.doesNotMatch(page, /label: "Overview"/);
  assert.doesNotMatch(page, /label: "BioAtlas"/);
  assert.doesNotMatch(page, /route: "review"/);
  assert.match(app, /function renderLearningHub\(\)/);
  assert.match(app, /Eight stages, start to finish/);
  assert.match(app, /home-view/);
  assert.match(app, /One BioAtlas\. Three ways to explore life science\./);
  assert.match(app, /Why we built BioAtlas/);
  assert.match(app, /BioAtlas at a glance/);
  assert.match(app, /Continue learning/);
  assert.match(app, /Explore the Atlas/);
  assert.doesNotMatch(app, /Workbook Summary/);
  assert.match(css, /#app:has\(\.home-view\)/);
  assert.match(css, /\.home-modes/);
  assert.match(css, /\.home-spine/);
  assert.match(css, /\.nav-section-label/);
  assert.match(css, /\.nav-section \{ display: contents; \}/);
  assert.match(app, /function readSavedTheme\(\)/);
  assert.match(app, /window\.localStorage\.getItem/);
  assert.match(app, /catch \(error\)/);
  assert.match(app, /BioAtlas could not load this view\./);
  assert.match(app, /fetch\("\/api\/atlas"\)/);
  assert.match(app, /Connected in BioAtlas/);
  assert.match(app, /renderModels/);
  assert.match(app, /renderStructures/);
  assert.match(app, /Explore life by scale/);
  assert.match(app, /structures-view/);
  assert.match(app, /scale-atlas/);
  assert.doesNotMatch(app, /Start exploring/);
  assert.match(app, /collection: 10/);
  assert.match(app, /fetch\("\/api\/structures"\)/);
  assert.match(css, /\.structures-view/);
  assert.match(app, /species-chip/);
  assert.match(app, /Whole organism/);
  assert.match(app, /Search resources, structures, databases/);
  assert.match(app, /structure-filters-btn/);
  assert.match(app, /structuresQuery/);
  assert.match(css, /\.species-chip/);
  assert.match(css, /\.scale-filter-btn/);
  assert.doesNotMatch(css, /\.journey-grid/);
  assert.match(css, /\.graph-node-collection/);
  assert.match(app, /renderIntelligence/);
  assert.match(app, /renderEventsGraph/);
  assert.match(app, /Knowledge graph/);
  assert.doesNotMatch(app, /renderReview/);
  assert.match(app, /https:\/\/bio\.rodeo\/models/);
  assert.match(app, /Browse all models on bio\.rodeo/);
});

test("defines a Postgres kernel and compatibility APIs", async () => {
  const [schema, atlas, graph, models, events, structures, collectionsMigration, atlasMigration] = await Promise.all([
    readFile(new URL("../drizzle/0001_init.sql", import.meta.url), "utf8"),
    readFile(new URL("../app/api/atlas/route.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/api/graph/route.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/api/models/route.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/api/events/route.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/api/structures/route.ts", import.meta.url), "utf8"),
    readFile(new URL("../drizzle/0004_collections.sql", import.meta.url), "utf8"),
    readFile(new URL("../drizzle/0005_structure_atlas.sql", import.meta.url), "utf8"),
  ]);

  assert.match(schema, /CREATE TABLE entities/);
  assert.match(schema, /CREATE TABLE entity_relations/);
  assert.match(atlas, /getAtlasPayload/);
  const queries = await readFile(new URL("../lib/queries.ts", import.meta.url), "utf8");
  assert.match(queries, /modelCount/);
  assert.match(queries, /collectionCount/);
  assert.match(queries, /recentEvents/);
  assert.match(graph, /getNeighbors/);
  assert.match(graph, /getKnowledgeGraph/);
  assert.match(models, /getModelCatalogue/);
  assert.match(models, /hasBiorodeoCatalogue/);
  assert.match(events, /getEventFeed/);
  assert.match(structures, /getStructureCatalogue/);
  assert.match(structures, /getStructureAtlas/);
  assert.match(collectionsMigration, /CREATE TABLE collections/);
  assert.match(atlasMigration, /relevant_model/);
  assert.match(atlasMigration, /Organisms/);
});

test("includes the curated 3D structure portals", async () => {
  const catalogue = JSON.parse(await readFile(new URL("../data/structures/collections.json", import.meta.url), "utf8"));
  const collections = catalogue.collections;
  assert.ok(collections.length >= 70);
  const hubs = collections.filter((collection) => collection.isHub).map((collection) => collection.slug).sort();
  assert.deepEqual(hubs, ["morphosource", "nih-3d", "rcsb-pdb", "sketchfab"]);
  assert.ok(collections.some((collection) => collection.slug === "proteinbase"));
  assert.ok(catalogue.organizations.some((organization) => organization.slug === "adaptyv-bio"));
  for (const collection of collections) {
    assert.ok(collection.website.startsWith("http"), collection.slug);
    assert.ok(collection.summary.length > 40, collection.slug);
  }
  const scales = new Set(collections.map((collection) => collection.scale));
  assert.ok(scales.has("Molecules"));
  assert.ok(scales.has("Cells"));
  const atlas = await readFile(new URL("../lib/structures-atlas.ts", import.meta.url), "utf8");
  assert.match(atlas, /BIOLOGICAL_SCALES/);
  assert.match(atlas, /STRUCTURE_JOURNEYS/);
  assert.match(atlas, /relatedModels: STRUCTURE_MODELS/);
  assert.match(atlas, /id: "Organisms"/);
  assert.match(atlas, /label: "Whole organism"/);
  assert.match(atlas, /STRUCTURE_SPECIES/);
});

test("includes the scraped bio.rodeo foundation-model catalogue", async () => {
  const [modelsJson, providersJson, catalogue] = await Promise.all([
    readFile(new URL("../data/foundation models/models.json", import.meta.url), "utf8"),
    readFile(new URL("../data/foundation models/providers.json", import.meta.url), "utf8"),
    readFile(new URL("../lib/biorodeo-catalogue.ts", import.meta.url), "utf8"),
  ]);
  const models = JSON.parse(modelsJson);
  const providers = JSON.parse(providersJson);
  assert.ok(models.length > 2500);
  assert.equal(providers.length, 7);
  assert.match(catalogue, /foundation models/);
  assert.match(catalogue, /\/providers\/nvidia\.svg/);
  assert.match(catalogue, /\/providers\/huggingface\.svg/);
  const nvidia = await readFile(new URL("../public/providers/nvidia.svg", import.meta.url), "utf8");
  const aws = await readFile(new URL("../public/providers/aws.svg", import.meta.url), "utf8");
  const benchling = await readFile(new URL("../public/providers/benchling.svg", import.meta.url), "utf8");
  assert.match(nvidia, /NVIDIA/);
  assert.match(aws, /#FF9900/);
  assert.match(benchling, /#000650/);
});

test("serves packaged catalogues on Vercel without Postgres", async () => {
  const [atlasRoute, videosRoute, eventsRoute, graphRoute, queries, packaged] = await Promise.all([
    readFile(new URL("../app/api/atlas/route.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/api/videos/route.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/api/events/route.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/api/graph/route.ts", import.meta.url), "utf8"),
    readFile(new URL("../lib/queries.ts", import.meta.url), "utf8"),
    readFile(new URL("../lib/packaged-atlas.ts", import.meta.url), "utf8"),
  ]);
  assert.doesNotMatch(atlasRoute, /databaseUnavailable/);
  assert.doesNotMatch(videosRoute, /databaseUnavailable/);
  assert.doesNotMatch(eventsRoute, /databaseUnavailable/);
  assert.doesNotMatch(graphRoute, /databaseUnavailable/);
  assert.match(queries, /getPackagedAtlas/);
  assert.match(queries, /getPackagedVideos/);
  assert.match(packaged, /parseWindowAssign/);
  assert.match(packaged, /resolvePublicData\("data.js"\)/);
  assert.match(packaged, /resolvePublicData\("videos.js"\)/);
  const nextConfig = await readFile(new URL("../next.config.ts", import.meta.url), "utf8");
  assert.match(nextConfig, /outputFileTracingIncludes/);
  assert.match(nextConfig, /public\/data/);

  const dataJs = await readFile(new URL("../public/data/data.js", import.meta.url), "utf8");
  const start = dataJs.indexOf("window.DATA =");
  assert.ok(start >= 0);
  let json = dataJs.slice(start + "window.DATA =".length).trim();
  if (json.endsWith(";")) json = json.slice(0, -1);
  const data = JSON.parse(json);
  assert.ok(data.glossary.length > 300);
  assert.ok(data.methodologies.length > 50);
  assert.ok(data.learningPath.length >= 8);
});

test("includes CellGemma model node", async () => {
  const modelsJson = await readFile(new URL("../data/foundation models/models.json", import.meta.url), "utf8");
  const models = JSON.parse(modelsJson);
  
  const cellgemma = models.find((m) => m.slug === "cellgemma");
  assert.ok(cellgemma, "CellGemma model node should exist");
  assert.equal(cellgemma.name, "CellGemma (google/cellgemma-e4b)");
  assert.match(cellgemma.description, /Gemma 4 E4B/);
  assert.match(cellgemma.description, /4\.5B effective/);
  assert.equal(cellgemma.license, "Apache-2.0");
  assert.equal(cellgemma.openness_label, "open");
  assert.equal(cellgemma.category_primary, "Single-cell");
  
  const orgs = cellgemma.organizations || [];
  assert.ok(orgs.some((org) => org.name === "Google DeepMind"), "Should link to Google DeepMind org");
  
  const providers = cellgemma.providers || [];
  assert.ok(providers.some((p) => p.name === "Hugging Face"), "Should link to Hugging Face provider");
});

test("includes VirTues-M2 model node", async () => {
  const modelsJson = await readFile(new URL("../data/foundation models/models.json", import.meta.url), "utf8");
  const models = JSON.parse(modelsJson);
  
  const virtuesM2 = models.find((m) => m.slug === "virtues-m2");
  assert.ok(virtuesM2, "VirTues-M2 model node should exist");
  assert.equal(virtuesM2.license, "CC-BY-NC-4.0", "License should be CC-BY-NC-4.0 (weights are non-commercial)");
  assert.equal(virtuesM2.paper_url, "https://arxiv.org/abs/2611.31451", "Should link to arXiv preprint");
  
  const virtues = models.find((m) => m.slug === "virtues");
  assert.ok(virtues, "Original VirTues model should still be present");
});

async function withProductionServer(run) {
  const { spawn } = await import("node:child_process");
  const { fileURLToPath } = await import("node:url");
  const port = 3456;
  const child = spawn("npx", ["next", "start", "-p", String(port)], {
    cwd: fileURLToPath(new URL("..", import.meta.url)),
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, PORT: String(port) },
    detached: true,
  });
  let output = "";
  child.stdout.on("data", (chunk) => {
    output += chunk.toString();
  });
  child.stderr.on("data", (chunk) => {
    output += chunk.toString();
  });

  async function fetchRoute(pathname) {
    const started = Date.now();
    while (Date.now() - started < 30000) {
      try {
        const response = await fetch(`http://127.0.0.1:${port}${pathname}`);
        if (response.ok) return await response.text();
      } catch {
        // Server is still starting.
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
    throw new Error(`Timed out waiting for ${pathname}. Server output:\n${output}`);
  }

  try {
    await run(fetchRoute);
  } finally {
    if (child.pid) {
      try {
        process.kill(-child.pid, "SIGTERM");
      } catch {
        child.kill("SIGTERM");
      }
    }
  }
}

test("renders protein structure overview and primer routes with key headings", async () => {
  await withProductionServer(async (fetchRoute) => {
    const overview = await fetchRoute("/structures/protein-structure-prediction-overview");
    assert.match(overview, /State of the Field: Protein Structure Prediction/);
    assert.match(overview, /What Protein Structure Prediction Studies and Why It Matters/);
    assert.match(overview, /What Researchers Can Reliably Do Today/);
    assert.match(overview, /Leading Approaches: Methods Compared/);
    assert.match(overview, /Recent Developments and Validation Status/);
    assert.match(overview, /Open Questions, Disagreements, and Adoption Barriers/);
    assert.match(overview, /Where to Go Next/);
    assert.match(overview, /CASP16/);
    assert.match(overview, /intrinsically disordered/i);
    assert.doesNotMatch(overview, /Spotlight: CellGemma/);

    const primer = await fetchRoute("/learn/protein-structure-prediction");
    assert.match(primer, /Primer: Protein Structure Prediction/);
    assert.match(primer, /Why does protein structure matter/);
    assert.match(primer, /How to read a prediction/);
    assert.match(primer, /When predictions are reliable, and when they are not/);
    assert.doesNotMatch(primer, /Spotlight: CellGemma/);
  });
});

test("renders editorial markdown with h4-h6 headings and anchor IDs", async () => {
  const foundationModelsPage = await readFile(new URL("../app/models/foundation-models-overview/page.tsx", import.meta.url), "utf8");
  const foundationModelsMd = await readFile(new URL("../../editorial/foundation-models-biology-state-of-field-2026-12-02.md", import.meta.url), "utf8");
  
  assert.match(foundationModelsPage, /function slugify/, "Should have slugify function for auto-generating IDs");
  assert.match(foundationModelsPage, /function parseHeading/, "Should have parseHeading function");
  assert.match(foundationModelsPage, /\.replace\(\/\^#### /, "Should process h4 headings");
  assert.match(foundationModelsPage, /\.replace\(\/\^##### /, "Should process h5 headings");
  assert.match(foundationModelsPage, /\.replace\(\/\^###### /, "Should process h6 headings");
  assert.match(foundationModelsPage, /idMatch = text\.match/, "Should extract explicit {#id} from heading text");
  assert.match(foundationModelsPage, /cleanText = text\.replace/, "Should remove {#id} from heading text");
  assert.match(foundationModelsPage, /id="\$\{id\}"/, "Should output heading with id attribute");
  
  assert.match(foundationModelsMd, /#### \*\*Spotlight: CellGemma \(2026\)\*\* \{#cellgemma-spotlight\}/, "Markdown should have explicit anchor ID");
  assert.match(foundationModelsMd, /####/, "Markdown should contain h4 headings");
  
  const h4Count = (foundationModelsMd.match(/^####\s/gm) || []).length;
  assert.ok(h4Count >= 10, `Should have at least 10 h4 headings in markdown, found ${h4Count}`);
});
