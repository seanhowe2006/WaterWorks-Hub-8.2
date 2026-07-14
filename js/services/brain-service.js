(function () {
  "use strict";

  const promptLibrary = [
    "Cross reference an 8 inch gate valve",
    "Build a hydrant branch assembly",
    "Compare Mueller and Kennedy gate valves",
    "Find standards for C900 PVC pipe",
    "Generate a water main material list",
    "Find compatible products for an 8x6 MJ tee",
    "Search catalogs for repair clamps",
    "Explain AWWA C153 compact fittings",
    "Show alternates for ADS N-12 pipe",
    "Prepare a submittal review checklist"
  ];

  function detectIntent(prompt) {
    const text = WWUtils.normalizeText(prompt);
    if (/cross|reference|alternate|equivalent|substitute/.test(text)) return "crossReference";
    if (/compare|versus| vs /.test(" " + text + " ")) return "compare";
    if (/municipal|municipality|city|approved municipal|approved municipalities|restriction|drawing/.test(text)) return "municipal";
    if (/standard|spec|awwa|astm|aashto|approved/.test(text)) return "standards";
    if (/assembly|bom|bill|material|materials|quantity|list|build|quote/.test(text)) return "workflow";
    if (/catalog|page|source|submittal|download/.test(text)) return "catalog";
    if (/supplier|distributor|branch|counter|sales|pricing|inventory/.test(text)) return "suppliers";
    if (/compatible|fits|related|accessory/.test(text)) return "compatibility";
    return "productIntelligence";
  }

  function markdownTable(headers, rows) {
    if (!rows.length) return "No matching records were found yet.";
    return [
      "| " + headers.join(" | ") + " |",
      "| " + headers.map(function () { return "---"; }).join(" | ") + " |"
    ].concat(rows.map(function (row) {
      return "| " + row.map(function (cell) { return String(cell || "Review").replace(/\|/g, "/"); }).join(" | ") + " |";
    })).join("\n");
  }

  function searchType(prompt, type, limit) {
    if (!window.WaterWorksSearchService) return [];
    return WaterWorksSearchService.search(prompt, { types: [type], limit: limit || 6 });
  }

  function runSearch(prompt) {
    return {
      products: searchType(prompt, "product", 8),
      manufacturers: searchType(prompt, "manufacturer", 5),
      catalogs: searchType(prompt, "catalog", 5),
      suppliers: searchType(prompt, "supplier", 5),
      municipalities: searchType(prompt, "municipality", 5),
      standards: searchType(prompt, "standard", 5),
      specifications: searchType(prompt, "specification", 5),
      crossreferences: window.CrossReferenceService ? CrossReferenceService.search(prompt, { limit: 6 }) : searchType(prompt, "crossreference", 6).map(function (entry) { return entry.item; }),
      universal: window.WaterWorksSearchService ? WaterWorksSearchService.search(prompt, { limit: 16 }) : []
    };
  }

  function buildContext(prompt, extraContext) {
    const selectedProduct = extraContext && extraContext.productId && WaterWorksData.byId ? WaterWorksData.byId[extraContext.productId] : null;
    const searchPrompt = selectedProduct ? [prompt, selectedProduct.name, selectedProduct.partNumber, selectedProduct.manufacturer, selectedProduct.category, selectedProduct.material, selectedProduct.connectionType].join(" ") : prompt;
    const intent = detectIntent(prompt);
    const results = runSearch(searchPrompt);
    const topProducts = results.products.map(function (entry) { return entry.item; });
    const topCatalogs = results.catalogs.map(function (entry) { return entry.item; });
    const topStandards = results.standards.concat(results.specifications).map(function (entry) { return entry.item; });
    return {
      prompt,
      searchPrompt,
      intent,
      selectedProduct,
      results,
      topProducts: selectedProduct ? [selectedProduct].concat(topProducts.filter(function (product) { return product.id !== selectedProduct.id; })) : topProducts,
      topCatalogs,
      topSuppliers: results.suppliers.map(function (entry) { return entry.item; }),
      topMunicipalities: results.municipalities.map(function (entry) { return entry.item; }),
      topStandards,
      topCrossReferences: selectedProduct && window.CrossReferenceService ? CrossReferenceService.byProduct(selectedProduct.id).concat(results.crossreferences.filter(function (entry) { return entry.originalProductId !== selectedProduct.id && entry.equivalentProductId !== selectedProduct.id; })) : results.crossreferences,
      extraContext: extraContext || {},
      timestamp: WWUtils.formatDateTime(new Date())
    };
  }

  function sourceFromEntry(entry) {
    if (!entry) return null;
    const item = entry.item || entry;
    return {
      type: entry.type || item.category || "Source",
      title: item.name || item.title || item.id,
      subtitle: entry.subtitle || item.catalogSource || item.manufacturer || item.owner || item.verificationStatus || "Indexed knowledge",
      path: entry.path || (item.id ? "/crossreferences" : "/dashboard")
    };
  }

  function sourcesFromContext(context) {
    const sourceRows = []
      .concat(context.results.products.slice(0, 3).map(sourceFromEntry))
      .concat(context.results.catalogs.slice(0, 2).map(sourceFromEntry))
      .concat(context.results.suppliers.slice(0, 2).map(sourceFromEntry))
      .concat(context.results.municipalities.slice(0, 2).map(sourceFromEntry))
      .concat(context.results.standards.slice(0, 2).map(sourceFromEntry))
      .concat(context.results.specifications.slice(0, 2).map(sourceFromEntry))
      .concat(context.topCrossReferences.slice(0, 3).map(sourceFromEntry))
      .filter(Boolean);
    const seen = {};
    return sourceRows.filter(function (source) {
      const key = source.type + ":" + source.title;
      if (seen[key]) return false;
      seen[key] = true;
      return true;
    }).slice(0, 8);
  }

  function workflowSteps(context) {
    const results = context.results;
    return [
      { label: "Understand request", detail: context.intent, status: "complete" },
      { label: "Search Products", detail: results.products.length + " matches", status: "complete" },
      { label: "Search Manufacturers", detail: results.manufacturers.length + " matches", status: "complete" },
      { label: "Search Cross References", detail: context.topCrossReferences.length + " matches", status: "complete" },
      { label: "Search Catalogs", detail: results.catalogs.length + " matches", status: "complete" },
      { label: "Search Suppliers", detail: results.suppliers.length + " matches", status: "complete" },
      { label: "Search Municipal Data", detail: results.municipalities.length + " matches", status: "complete" },
      { label: "Search Standards", detail: (results.standards.length + results.specifications.length) + " matches", status: "complete" },
      { label: "Evaluate confidence", detail: confidenceForContext(context) + "%", status: "complete" },
      { label: "Prepare response", detail: "Ready", status: "complete" }
    ];
  }

  function productRows(products) {
    return products.slice(0, 6).map(function (product) {
      return [
        product.name,
        product.manufacturer,
        product.partNumber,
        product.material,
        product.pressureClass,
        product.catalog + " p. " + product.catalogPage
      ];
    });
  }

  function crossReferenceRows(entries) {
    return entries.slice(0, 6).map(function (entry) {
      return [
        entry.originalManufacturer + " " + entry.originalPartNumber,
        entry.equivalentManufacturer + " " + entry.equivalentPartNumber,
        (entry.confidenceScore || entry.confidence || 0) + "%",
        entry.reason,
        entry.catalogSource + " p. " + entry.catalogPage
      ];
    });
  }

  function standardsRows(entries) {
    return entries.slice(0, 6).map(function (item) {
      return [item.name || item.title, item.owner || item.manufacturer || "Knowledge", item.topic || item.status || item.description || "Indexed"];
    });
  }

  function confidenceForContext(context) {
    const productSignal = Math.min(context.results.products.length * 8, 32);
    const sourceSignal = Math.min(context.results.catalogs.length * 6 + context.results.standards.length * 5 + context.results.specifications.length * 5, 28);
    const crossSignal = Math.min(context.topCrossReferences.reduce(function (sum, entry) { return sum + Number(entry.confidenceScore || 0); }, 0) / Math.max(context.topCrossReferences.length || 1, 1) / 3, 32);
    return Math.round(Math.min(98, 42 + productSignal + sourceSignal + crossSignal));
  }

  function renderProductIntelligence(context) {
    const products = context.topProducts.length ? context.topProducts : WaterWorksData.products.slice(0, 5);
    return [
      "### Product Intelligence",
      context.selectedProduct ? "Current product context: **" + context.selectedProduct.name + "** (" + context.selectedProduct.partNumber + ")." : "",
      "I searched Products, Manufacturers, Cross References, Catalogs, Standards, and Specifications at **" + context.timestamp + "**.",
      "",
      markdownTable(["Product", "Manufacturer", "Part", "Material", "Pressure", "Catalog"], productRows(products)),
      "",
      "Recommended next step: open the strongest product record and verify source catalog, compatible products, and municipal requirements before adding it to a quote or submittal."
    ].join("\n");
  }

  function renderCrossReference(context) {
    const refs = context.topCrossReferences.length ? context.topCrossReferences : (window.CrossReferenceService ? CrossReferenceService.search(context.prompt, { limit: 6 }) : []);
    return [
      "### Cross Reference Results",
      context.selectedProduct ? "Current product context: **" + context.selectedProduct.name + "** (" + context.selectedProduct.partNumber + ")." : "",
      "The engine matched candidate equivalents by manufacturer, part number, description, category, material, size, pressure class, connection type, catalog source, and verification status.",
      "",
      markdownTable(["Original", "Equivalent", "Confidence", "Reason", "Source"], crossReferenceRows(refs)),
      "",
      "Do not auto-approve substitutions from confidence alone. Confirm dimensional data, coatings, approved manufacturer lists, and project specifications."
    ].join("\n");
  }

  function renderWorkflow(context) {
    const products = context.topProducts.length ? context.topProducts : WaterWorksData.products.filter(function (product) {
      return ["Pipe", "Fittings", "Valves", "Hydrants", "Supplies"].indexOf(product.category) !== -1;
    }).slice(0, 6);
    return [
      "### Assembly Workflow",
      context.selectedProduct ? "Current product context: **" + context.selectedProduct.name + "**." : "",
      "1. Confirm pipe material, diameter, pressure class, joint type, and owner standard.",
      "2. Add fittings, valves, hydrants, restraints, gaskets, bolts, tracer wire, boxes, and appurtenances.",
      "3. Check cross references and approved alternates before quoting.",
      "4. Attach catalog pages and specification references for submittal review.",
      "",
      markdownTable(["Product", "Manufacturer", "Part", "Material", "Pressure", "Catalog"], productRows(products))
    ].join("\n");
  }

  function renderStandards(context) {
    const standards = context.topStandards.length ? context.topStandards : WaterWorksData.standards.concat(WaterWorksData.specifications).slice(0, 6);
    return [
      "### Standards and Specifications",
      "I found these indexed standards/specification records related to the request.",
      "",
      markdownTable(["Record", "Owner", "Context"], standardsRows(standards)),
      "",
      "Future provider integration can attach exact PDF clauses, jurisdiction revisions, source snippets, and approval history."
    ].join("\n");
  }

  function renderCompare(context) {
    const products = context.topProducts.length ? context.topProducts : WaterWorksData.products.slice(0, 6);
    const makers = WWUtils.unique(products.map(function (product) { return product.manufacturer; }));
    return [
      "### Comparison",
      "The current comparison set includes " + makers.join(", ") + ".",
      "",
      markdownTable(["Product", "Manufacturer", "Part", "Material", "Pressure", "Catalog"], productRows(products)),
      "",
      "For commercial release, this response can become a structured comparison workflow with locked specs, alternates, notes, and approval status."
    ].join("\n");
  }

  function renderCatalog(context) {
    const catalogs = context.topCatalogs.length ? context.topCatalogs : WaterWorksData.catalogs.slice(0, 5);
    return [
      "### Catalog Sources",
      "These catalog records can support review, submittals, OCR extraction, and future PDF parsing.",
      "",
      markdownTable(["Catalog", "Manufacturer", "Category", "Pages", "Status"], catalogs.map(function (catalog) {
        return [catalog.title, catalog.manufacturer, catalog.category, catalog.pageCount, catalog.status];
      }))
    ].join("\n");
  }

  function renderCompatibility(context) {
    const product = context.selectedProduct || context.topProducts[0] || WaterWorksData.products[0];
    const compatible = (product.compatible || []).map(function (id) { return WaterWorksData.byId[id]; }).filter(Boolean);
    return [
      "### Compatibility Check",
      "Base product: **" + product.name + "**.",
      "",
      markdownTable(["Product", "Manufacturer", "Part", "Material", "Pressure", "Catalog"], productRows(compatible.length ? compatible : context.topProducts)),
      "",
      "Compatibility should validate OD, restraint type, joint, pressure class, gasket, coating, and owner standards before field use."
    ].join("\n");
  }

  function renderSuppliers(context) {
    const product = context.selectedProduct || context.topProducts[0] || WaterWorksData.products[0];
    const suppliers = window.SupplierIntelligenceService ? SupplierIntelligenceService.suppliersForProduct(product) : [];
    return [
      "### Supplier Intelligence",
      "Current product context: **" + product.name + "** (" + product.partNumber + ").",
      "",
      markdownTable(["Supplier", "Branch", "Phone", "Outside Sales", "Counter Sales", "Future Inventory"], suppliers.map(function (supplier) {
        return [supplier.name, supplier.branchLocation, supplier.phone, supplier.outsideSalesContact, supplier.counterSalesContact, supplier.futureInventory];
      })),
      "",
      "Next step: contact the branch, confirm stock, then move the product into Quote Builder."
    ].join("\n");
  }

  function renderMunicipal(context) {
    const product = context.selectedProduct || context.topProducts[0] || WaterWorksData.products[0];
    const records = window.MunicipalIntelligenceService ? MunicipalIntelligenceService.forProduct(product) : [];
    return [
      "### Municipal Information",
      "Current product context: **" + product.name + "** (" + product.partNumber + ").",
      "",
      markdownTable(["Municipality", "Restrictions", "Required Specs", "Required Materials", "Future Drawings"], records.map(function (record) {
        return [record.name, (record.restrictions || []).join("; "), (record.requiredSpecifications || []).join(", "), (record.requiredMaterials || []).join(", "), (record.futureStandardDrawings || []).join(", ")];
      })),
      "",
      "Next step: confirm the authority having jurisdiction and attach required specification/source documents to the submittal."
    ].join("\n");
  }

  function renderMarkdown(context) {
    if (context.intent === "crossReference") return renderCrossReference(context);
    if (context.intent === "workflow") return renderWorkflow(context);
    if (context.intent === "standards") return renderStandards(context);
    if (context.intent === "compare") return renderCompare(context);
    if (context.intent === "catalog") return renderCatalog(context);
    if (context.intent === "suppliers") return renderSuppliers(context);
    if (context.intent === "municipal") return renderMunicipal(context);
    if (context.intent === "compatibility") return renderCompatibility(context);
    return renderProductIntelligence(context);
  }

  function titleFor(context) {
    const map = {
      crossReference: "Cross reference analysis",
      workflow: "Assembly workflow",
      standards: "Standards lookup",
      compare: "Product comparison",
      catalog: "Catalog source lookup",
      suppliers: "Supplier intelligence",
      municipal: "Municipal information",
      compatibility: "Compatibility check",
      productIntelligence: "Product intelligence"
    };
    return map[context.intent] || "WaterWorks Hub AI";
  }

  function recentPrompts() {
    return WWUtils.getStored("brain-recent-prompts", []);
  }

  function rememberPrompt(prompt) {
    const clean = (prompt || "").trim();
    if (!clean) return recentPrompts();
    return WWUtils.pushRecent("brain-recent-prompts", {
      id: WWUtils.slug(clean),
      title: clean,
      createdAt: WWUtils.formatDateTime(new Date())
    }, "id", 12);
  }

  function recordHistory(prompt, response) {
    return WWUtils.pushRecent("brain-service-history", {
      id: "brain-" + Date.now(),
      title: response.title,
      prompt,
      confidence: response.confidence,
      createdAt: WWUtils.formatDateTime(new Date())
    }, "id", 25);
  }

  function ask(prompt, extraContext) {
    const context = buildContext(prompt, extraContext);
    const markdown = renderMarkdown(context);
    const sources = sourcesFromContext(context);
    const response = {
      title: titleFor(context),
      markdown,
      sources,
      activity: workflowSteps(context),
      confidence: confidenceForContext(context),
      context
    };
    rememberPrompt(prompt);
    recordHistory(prompt, response);
    return response;
  }

  function stream(prompt, onStep, onDone, extraContext) {
    const response = ask(prompt, extraContext);
    response.activity.forEach(function (step, index) {
      window.setTimeout(function () {
        if (onStep) onStep(step, index, response.activity);
      }, index * 90);
    });
    window.setTimeout(function () {
      if (onDone) onDone(response);
    }, Math.max(response.activity.length * 90, 420));
    return response;
  }

  const BrainSuggestions = {
    prompts: promptLibrary,
    recent: recentPrompts
  };

  const BrainMemory = {
    recentPrompts,
    rememberPrompt
  };

  const BrainHistory = {
    all: function () { return WWUtils.getStored("brain-service-history", []); },
    record: recordHistory
  };

  const BrainSearch = {
    run: runSearch
  };

  const BrainContext = {
    build: buildContext
  };

  const BrainSources = {
    fromContext: sourcesFromContext
  };

  const BrainWorkflow = {
    steps: workflowSteps
  };

  const BrainRenderer = {
    markdown: renderMarkdown,
    table: markdownTable
  };

  const BrainService = {
    ask,
    stream,
    detectIntent,
    confidenceForContext
  };

  window.BrainService = BrainService;
  window.BrainSearch = BrainSearch;
  window.BrainHistory = BrainHistory;
  window.BrainContext = BrainContext;
  window.BrainSources = BrainSources;
  window.BrainRenderer = BrainRenderer;
  window.BrainSuggestions = BrainSuggestions;
  window.BrainMemory = BrainMemory;
  window.BrainWorkflow = BrainWorkflow;
})();
