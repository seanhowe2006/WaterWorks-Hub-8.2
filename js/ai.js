(function () {
  "use strict";

  const knowledge = {
    standards: {
      "awwa c151": {
        title: "AWWA C151",
        summary: "Covers ductile-iron pipe, centrifugally cast, for water and other liquids.",
        bullets: ["Commonly paired with AWWA C104 cement lining.", "Used for pressure classes such as 350 psi in common distribution sizes.", "Project review should confirm thickness class, lining, coating, joint type, and local owner requirements."]
      },
      "awwa c153": {
        title: "AWWA C153",
        summary: "Covers compact ductile-iron fittings for water service.",
        bullets: ["Applies to many MJ tees, bends, reducers, caps, sleeves, and crosses.", "Often reviewed with AWWA C111 gaskets and mechanical joint accessories.", "Pressure rating and restraint requirements should be checked by project conditions."]
      },
      "awwa c509": {
        title: "AWWA C509",
        summary: "Covers resilient-seated gate valves for water supply service.",
        bullets: ["Common for resilient wedge gate valves.", "Verify end connections, coatings, operating nut, opening direction, and pressure rating.", "Municipal standards may restrict approved manufacturers."]
      },
      "awwa c900": {
        title: "AWWA C900",
        summary: "Covers PVC pressure pipe and fabricated fittings for water transmission and distribution.",
        bullets: ["Common dimensions include DR18 and DR14.", "Confirm pressure class, color, joint, tracer wire, bedding, and restrained joint requirements.", "Compatibility should be checked by pipe OD and fitting restraint method."]
      }
    },
    manufacturers: {
      mueller: "Mueller is commonly specified for hydrants, resilient wedge gate valves, butterfly valves, and waterworks appurtenances.",
      "tyler union": "Tyler Union is commonly used for ductile iron mechanical joint fittings, compact fittings, restraints, and water main assemblies.",
      romac: "Romac is often used for repair clamps, wide range couplings, flange adapters, service saddles, and transition products.",
      "ford meter box": "Ford Meter Box is frequently specified for service brass, meter setting equipment, saddles, couplings, and meter boxes."
    },
    workflows: {
      bom: ["Define pipe material and diameter.", "Add fittings and valves at each branch or connection.", "Add restraints, glands, gaskets, bolts, tracer wire, valve boxes, and appurtenances.", "Validate standards and approved manufacturers.", "Send items to quote builder or submittal package."],
      troubleshooting: ["Identify pipe material and outside diameter.", "Confirm pressure and service type.", "Inspect leak type and joint condition.", "Select repair clamp, coupling, or sleeve based on OD and pressure.", "Check local approval and emergency stock availability."]
    }
  };

  const suggestedPrompts = [
    "Find an 8 inch MJ Tee",
    "Compare Mueller and Tyler Union",
    "Build a BOM",
    "Explain AWWA C151",
    "Find compatible fittings",
    "Find municipal standards",
    "Estimate quantities",
    "Generate material list",
    "Find repair clamp",
    "Cross reference valve"
  ];

  function detectIntent(prompt) {
    const text = WWUtils.normalizeText(prompt);
    if (/compare|versus|vs/.test(text)) return "compare";
    if (/awwa|standard|spec/.test(text)) return "standard";
    if (/bom|bill|material list|materials|assembly|build|estimate/.test(text)) return "bom";
    if (/cross|reference|alternate|equivalent/.test(text)) return "crossReference";
    if (/repair|leak|clamp|troubleshoot|fix/.test(text)) return "troubleshooting";
    if (/compatible|fits|fittings/.test(text)) return "compatibility";
    if (/project|plan|submittal/.test(text)) return "project";
    return "findProducts";
  }

  function markdownTable(headers, rows) {
    return [
      "| " + headers.join(" | ") + " |",
      "| " + headers.map(function () { return "---"; }).join(" | ") + " |"
    ].concat(rows.map(function (row) {
      return "| " + row.join(" | ") + " |";
    })).join("\n");
  }

  function productRows(products) {
    return products.slice(0, 5).map(function (product) {
      const related = (product.related || product.relatedProducts || []).slice(0, 2).map(function (id) {
        return WaterWorksData.byId[id] ? WaterWorksData.byId[id].name : id;
      }).join(", ") || "Review";
      return [
        product.name,
        product.manufacturer,
        product.description,
        product.catalog || "Catalog pending",
        product.catalogPage ? "Page " + product.catalogPage : "Page review",
        related
      ];
    });
  }

  function knowledgeProducts(prompt, limit) {
    if (window.WaterWorksSearchService) {
      return WaterWorksSearchService.search(prompt, { types: ["product"], limit: limit || 8 }).map(function (entry) { return entry.item; });
    }
    return WaterWorksSearch.searchProducts(prompt, { limit: limit || 8 }).map(function (entry) { return entry.item; });
  }

  function knowledgeResults(prompt, types, limit) {
    if (window.WaterWorksSearchService) return WaterWorksSearchService.search(prompt, { types: types, limit: limit || 8 });
    return WaterWorksKnowledge ? WaterWorksKnowledge.search(prompt, { types: types, limit: limit || 8 }) : [];
  }

  function respond(prompt, context) {
    const intent = detectIntent(prompt);
    const searchResults = knowledgeProducts(prompt, 8);
    const lower = WWUtils.normalizeText(prompt);
    const now = WWUtils.formatDateTime(new Date());

    if (intent === "standard") {
      const matched = Object.keys(knowledge.standards).find(function (key) { return lower.includes(key.replace(" ", " ")); });
      const standard = matched ? knowledge.standards[matched] : knowledge.standards["awwa c153"];
      const standards = knowledgeResults(prompt, ["standard", "specification"], 4);
      const relatedProducts = searchResults.length ? searchResults : knowledgeProducts(standard.title, 4);
      return {
        title: "Standards lookup",
        markdown: [
          "### " + standard.title,
          standard.summary,
          "",
          standard.bullets.map(function (item) { return "- " + item; }).join("\n"),
          "",
          "#### Indexed knowledge sources",
          standards.length ? markdownTable(["Source", "Type", "Context"], standards.map(function (entry) {
            return [entry.title, entry.type, entry.subtitle || "Indexed"];
          })) : "No structured standard record matched yet.",
          "",
          "#### Related products",
          markdownTable(["Product", "Manufacturer", "Description", "Source Catalog", "Catalog Page", "Related"], productRows(relatedProducts)),
          "",
          "**Alpha note:** this response is powered by the local Knowledge Engine. Future provider integration can attach source PDFs, revision dates, and jurisdiction-specific clauses."
        ].join("\n")
      };
    }

    if (intent === "compare") {
      const comparedProducts = searchResults.length ? searchResults : knowledgeProducts("Mueller gate valve Tyler Union fitting", 8);
      const manufacturers = WWUtils.unique(comparedProducts.map(function (product) { return product.manufacturer; })).slice(0, 4);
      return {
        title: "Manufacturer comparison",
        markdown: [
          "### Knowledge comparison",
          "The Knowledge Engine found " + comparedProducts.length + " product records across " + manufacturers.join(", ") + ".",
          "",
          markdownTable(["Product", "Manufacturer", "Description", "Source Catalog", "Catalog Page", "Related"], productRows(comparedProducts)),
          "",
          "For a submittal package, validate pressure class, coating, joint type, opening direction, approved manufacturer status, and municipal standards before approving an alternate."
        ].join("\n")
      };
    }

    if (intent === "bom") {
      const candidates = searchResults.length ? searchResults : WaterWorksData.products.filter(function (product) {
        return ["Fittings", "Valves", "Supplies"].indexOf(product.category) !== -1;
      }).slice(0, 6);
      return {
        title: "Material list draft",
        markdown: [
          "### Draft BOM workflow",
          knowledge.workflows.bom.map(function (item, index) { return (index + 1) + ". " + item; }).join("\n"),
          "",
          "#### Candidate line items",
          markdownTable(["Product", "Manufacturer", "Description", "Source Catalog", "Catalog Page", "Related"], productRows(candidates)),
          "",
          "Next Alpha module: send this table into Quote Builder with quantities, alternates, and submittal attachments."
        ].join("\n")
      };
    }

    if (intent === "crossReference") {
      const product = searchResults[0] || WaterWorksData.products.find(function (item) { return /gate valve/i.test(item.name); });
      return {
        title: "Cross reference placeholder",
        markdown: [
          "### Cross reference candidates for " + product.name,
          markdownTable(["Manufacturer", "Confidence", "Review note"], product.crossReferences.map(function (xref) {
            return [xref.manufacturer, xref.confidence + "%", xref.note];
          })),
          "",
          "Source catalog: " + (product.catalog || "Catalog pending") + ", page " + (product.catalogPage || "review") + ".",
          "",
          "I would not auto-approve these yet. Cross references need dimensional, pressure, coating, standard, and municipal approval checks."
        ].join("\n")
      };
    }

    if (intent === "compatibility") {
      const product = searchResults[0] || WaterWorksData.products[0];
      const compatible = (product.compatible || []).map(function (id) { return WaterWorksData.byId[id]; }).filter(Boolean);
      return {
        title: "Compatibility check",
        markdown: [
          "### Compatible items for " + product.name,
          "Source catalog: " + (product.catalog || "Catalog pending") + ", page " + (product.catalogPage || "review") + ".",
          "",
          markdownTable(["Product", "Manufacturer", "Description", "Source Catalog", "Catalog Page", "Related"], productRows(compatible)),
          "",
          "Compatibility is a placeholder based on diameter and product family. Future logic should validate OD, joint type, restraint, pressure class, and owner standards."
        ].join("\n")
      };
    }

    if (intent === "troubleshooting") {
      const repair = WaterWorksData.products.filter(function (product) {
        return product.category === "Repair" || /clamp|coupling|sleeve/i.test(product.name);
      });
      return {
        title: "Troubleshooting guide",
        markdown: [
          "### Field troubleshooting sequence",
          knowledge.workflows.troubleshooting.map(function (item) { return "- " + item; }).join("\n"),
          "",
          "#### Likely repair products",
          markdownTable(["Product", "Manufacturer", "Description", "Source Catalog", "Catalog Page", "Related"], productRows(repair)),
          "",
          "Escalate engineering review when pipe condition, restraint, or pressure class is uncertain."
        ].join("\n")
      };
    }

    const products = searchResults.length ? searchResults : WaterWorksData.products.slice(0, 5);
    return {
      title: "Product discovery",
      markdown: [
        "### Product matches",
        "I searched the WaterWorks Hub Knowledge Engine at **" + now + "** and found these strong candidates:",
        "",
        markdownTable(["Product", "Manufacturer", "Description", "Source Catalog", "Catalog Page", "Related"], productRows(products)),
        "",
        "Use the product detail page or catalog viewer to review specifications, related products, compatible items, cross references, downloads, availability, source catalog, and source page."
      ].join("\n")
    };
  }

  function seedConversations() {
    return [
      {
        id: "conv-start",
        title: "Hydrant branch assembly",
        pinned: true,
        updated: "Today",
        messages: [
          { role: "assistant", content: "Ask about products, assemblies, standards, cross references, project planning, or troubleshooting." }
        ]
      },
      {
        id: "conv-standards",
        title: "AWWA C151 explanation",
        pinned: false,
        updated: "Yesterday",
        messages: [
          { role: "user", content: "Explain AWWA C151" },
          { role: "assistant", content: respond("Explain AWWA C151").markdown }
        ]
      }
    ];
  }

  window.WaterWorksBrain = {
    knowledge,
    suggestedPrompts,
    respond,
    seedConversations
  };
})();
