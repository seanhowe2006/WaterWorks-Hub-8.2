(function () {
  "use strict";

  function list() {
    return WaterWorksKnowledge ? WaterWorksKnowledge.getCollection("crossreferences") : [];
  }

  function get(id) {
    return list().find(function (entry) { return entry.id === id; });
  }

  function byProduct(productId) {
    return list().filter(function (entry) {
      return entry.originalProductId === productId ||
        entry.equivalentProductId === productId ||
        (entry.relatedProductIds || []).indexOf(productId) !== -1 ||
        (entry.compatibleProductIds || []).indexOf(productId) !== -1;
    });
  }

  function textFor(entry) {
    return WWModels.entityText(entry) + " " + [
      entry.originalManufacturer,
      entry.originalPartNumber,
      entry.equivalentManufacturer,
      entry.equivalentPartNumber,
      entry.description,
      entry.category,
      entry.material,
      entry.pressureClass,
      entry.connectionType,
      (entry.sizes || []).join(" "),
      (entry.tags || []).join(" ")
    ].join(" ");
  }

  function scoreEntry(query, entry) {
    const normalized = WWUtils.normalizeText(query);
    if (!normalized) return 20 + Number(entry.confidenceScore || entry.confidence || 0) / 10;
    const text = WWUtils.normalizeText(textFor(entry));
    const title = WWUtils.normalizeText(entry.name);
    const partText = WWUtils.normalizeText([entry.originalPartNumber, entry.equivalentPartNumber].join(" "));
    const terms = window.WaterWorksSearch && WaterWorksSearch.expandTerms ? WaterWorksSearch.expandTerms(query) : WWUtils.tokenize(query);
    let score = text.includes(normalized) ? 220 : 0;
    if (title.includes(normalized)) score += 260;
    if (partText.includes(normalized)) score += 210;
    terms.forEach(function (term) {
      if (title.includes(term)) score += 70;
      if (partText.includes(term)) score += 72;
      if (text.includes(term)) score += 42;
      (entry.sizes || []).forEach(function (size) {
        if (WWUtils.normalizeText(size).includes(term)) score += 35;
      });
    });
    score += Number(entry.confidenceScore || entry.confidence || 0) / 8;
    return score;
  }

  function passesFilters(entry, filters) {
    const opts = filters || {};
    if (opts.manufacturer && opts.manufacturer !== "All") {
      const maker = opts.manufacturer;
      if (entry.originalManufacturer !== maker && entry.equivalentManufacturer !== maker) return false;
    }
    if (opts.category && opts.category !== "All" && entry.category !== opts.category) return false;
    if (opts.verification && opts.verification !== "All" && entry.verificationStatus !== opts.verification) return false;
    if (opts.material && opts.material !== "All" && entry.material !== opts.material) return false;
    return true;
  }

  function search(query, options) {
    const opts = options || {};
    const normalized = WWUtils.normalizeText(query || "");
    return list()
      .filter(function (entry) { return passesFilters(entry, opts.filters || opts); })
      .map(function (entry) { return Object.assign({}, entry, { score: scoreEntry(query, entry) }); })
      .filter(function (entry) { return !normalized || entry.score > 38; })
      .sort(function (a, b) {
        return b.score - a.score ||
          Number(b.confidenceScore || 0) - Number(a.confidenceScore || 0) ||
          a.name.localeCompare(b.name);
      })
      .slice(0, opts.limit || 50);
  }

  function confidenceGrade(score) {
    const value = Number(score || 0);
    if (value >= 90) return "High";
    if (value >= 80) return "Strong";
    if (value >= 70) return "Review";
    return "Low";
  }

  function confidenceTone(score) {
    const value = Number(score || 0);
    if (value >= 90) return "high";
    if (value >= 80) return "strong";
    if (value >= 70) return "review";
    return "low";
  }

  function confidenceReasons(entry) {
    const reasons = [];
    if (entry.category) reasons.push("Category");
    if (entry.material) reasons.push("Material");
    if (entry.pressureClass) reasons.push("Pressure");
    if (entry.connectionType) reasons.push("Connection");
    if ((entry.sizes || []).length) reasons.push("Size");
    return reasons;
  }

  function matchProduct(product, options) {
    if (!product) return [];
    const direct = byProduct(product.id);
    if (direct.length) return direct.slice(0, (options && options.limit) || 8);
    return search([product.name, product.partNumber, product.category, product.material, product.diameter].join(" "), {
      limit: (options && options.limit) || 8,
      filters: { category: product.category }
    });
  }

  function escape(value) {
    return WWUtils.escapeHtml(value);
  }

  function logo(src, alt) {
    return '<img class="xref-logo" src="' + escape(src || "assets/images/logos/placeholder.svg") + '" alt="' + escape(alt || "Manufacturer logo") + '" loading="lazy">';
  }

  function card(entry, query) {
    const confidence = Number(entry.confidenceScore || entry.confidence || 0);
    const tone = confidenceTone(confidence);
    const related = (entry.relatedProductIds || []).map(function (id) { return WaterWorksData.byId[id]; }).filter(Boolean).slice(0, 3);
    const compatible = (entry.compatibleProductIds || []).map(function (id) { return WaterWorksData.byId[id]; }).filter(Boolean).slice(0, 3);
    return [
      '<article class="xref-card glass-panel" data-xref-id="' + escape(entry.id) + '">',
      '<header class="xref-card__header">',
      '<div><span class="category-pill">' + escape(entry.category) + '</span><h3>' + WaterWorksSearch.highlight(entry.name, query || "") + '</h3></div>',
      '<div class="confidence-badge confidence-badge--' + tone + '"><strong>' + confidence + '%</strong><span>' + confidenceGrade(confidence) + '</span></div>',
      '</header>',
      '<div class="xref-compare-row">',
      '<div class="xref-product-side">' + logo(entry.originalManufacturerLogo, entry.originalManufacturer) + '<span>Original</span><strong>' + escape(entry.originalManufacturer) + '</strong><em>' + WaterWorksSearch.highlight(entry.originalPartNumber, query || "") + '</em></div>',
      '<span class="xref-arrow" data-icon="shuffle"></span>',
      '<div class="xref-product-side">' + logo(entry.equivalentManufacturerLogo, entry.equivalentManufacturer) + '<span>Equivalent</span><strong>' + escape(entry.equivalentManufacturer) + '</strong><em>' + WaterWorksSearch.highlight(entry.equivalentPartNumber, query || "") + '</em></div>',
      '</div>',
      '<p>' + escape(entry.description) + '</p>',
      '<dl class="xref-meta">',
      '<div><dt>Material</dt><dd>' + escape(entry.material) + '</dd></div>',
      '<div><dt>Pressure</dt><dd>' + escape(entry.pressureClass) + '</dd></div>',
      '<div><dt>Connection</dt><dd>' + escape(entry.connectionType) + '</dd></div>',
      '<div><dt>Sizes</dt><dd>' + escape(WWUtils.formatList(entry.sizes)) + '</dd></div>',
      '</dl>',
      '<div class="xref-reason"><strong>Why this matched</strong><span>' + escape(entry.reason) + '</span></div>',
      '<div class="xref-source"><span data-icon="book-open"></span><span>' + escape(entry.catalogSource) + ' / Page ' + escape(entry.catalogPage) + '</span></div>',
      '<div class="xref-status-row"><span>' + escape(entry.verificationStatus) + '</span><span>Updated ' + escape(entry.updated) + '</span></div>',
      '<div class="xref-chip-row">' + confidenceReasons(entry).map(function (reason) { return '<span>' + escape(reason) + '</span>'; }).join("") + '</div>',
      '<div class="xref-linked-products">',
      (related.length ? '<small>Related: ' + related.map(function (item) { return escape(item.name); }).join(", ") + '</small>' : ""),
      (compatible.length ? '<small>Compatible: ' + compatible.map(function (item) { return escape(item.name); }).join(", ") + '</small>' : ""),
      '</div>',
      '<div class="product-card__actions"><button class="secondary-button" data-xref-action="copy" data-xref-id="' + escape(entry.id) + '"><span data-icon="copy"></span> Copy</button><button class="primary-button" data-xref-action="view" data-xref-id="' + escape(entry.id) + '"><span data-icon="external-link"></span> Review</button></div>',
      '</article>'
    ].join("");
  }

  function recordView(entry) {
    if (!entry) return [];
    return WWUtils.pushRecent("cross-reference-history", {
      id: entry.id,
      title: entry.name,
      subtitle: entry.originalManufacturer + " to " + entry.equivalentManufacturer,
      path: "/crossreferences",
      icon: "shuffle",
      viewedAt: WWUtils.formatDateTime(new Date())
    }, "id", 10);
  }

  function history() {
    return WWUtils.getStored("cross-reference-history", []);
  }

  function clearHistory() {
    WWUtils.setStored("cross-reference-history", []);
  }

  function stats() {
    const entries = list();
    return {
      total: entries.length,
      manufacturers: WWUtils.unique(entries.flatMap(function (entry) { return [entry.originalManufacturer, entry.equivalentManufacturer]; })).length,
      verified: entries.filter(function (entry) { return /verified|catalog/i.test(entry.verificationStatus); }).length,
      averageConfidence: entries.length ? Math.round(entries.reduce(function (sum, entry) { return sum + Number(entry.confidenceScore || 0); }, 0) / entries.length) : 0
    };
  }

  const CrossReferenceDatabase = {
    list,
    get,
    byProduct
  };

  const CrossReferenceSearch = {
    search,
    textFor,
    scoreEntry
  };

  const CrossReferenceMatcher = {
    matchProduct
  };

  const CrossReferenceConfidence = {
    grade: confidenceGrade,
    tone: confidenceTone,
    reasons: confidenceReasons
  };

  const CrossReferenceRenderer = {
    card
  };

  const CrossReferenceHistory = {
    record: recordView,
    all: history,
    clear: clearHistory
  };

  const CrossReferenceImporter = {
    supportedFormats: ["CSV", "XLSX", "PDF catalog table", "Manufacturer API feed"],
    describe: function () {
      return "Importer placeholder for OCR catalog rows, spreadsheet crosswalks, and manufacturer equivalency feeds.";
    }
  };

  const CrossReferenceService = {
    list,
    get,
    byProduct,
    search,
    stats,
    recordView,
    matchProduct,
    importer: CrossReferenceImporter
  };

  window.CrossReferenceDatabase = CrossReferenceDatabase;
  window.CrossReferenceSearch = CrossReferenceSearch;
  window.CrossReferenceMatcher = CrossReferenceMatcher;
  window.CrossReferenceConfidence = CrossReferenceConfidence;
  window.CrossReferenceRenderer = CrossReferenceRenderer;
  window.CrossReferenceHistory = CrossReferenceHistory;
  window.CrossReferenceImporter = CrossReferenceImporter;
  window.CrossReferenceService = CrossReferenceService;
})();
