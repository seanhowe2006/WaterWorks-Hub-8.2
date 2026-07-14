(function () {
  "use strict";

  let index = [];

  function pathFor(type, item) {
    if (type === "product") return "/products/" + item.id;
    if (type === "manufacturer") return "/manufacturers/" + item.id;
    if (type === "catalog") return "/catalogs/" + item.id;
    if (type === "supplier") return "/companies";
    if (type === "municipality") return "/standards";
    if (type === "standard") return "/standards";
    if (type === "specification") return "/specifications";
    if (type === "knowledgeDocument") return "/knowledge";
    if (type === "project") return "/projects";
    if (type === "crossreference") return "/crossreferences";
    return "/dashboard";
  }

  function iconFor(type) {
    return {
      product: "package",
      manufacturer: "factory",
      catalog: "archive",
      standard: "book-open",
      specification: "file-text",
      knowledgeDocument: "file-check",
      project: "folder-kanban",
      crossreference: "shuffle",
      supplier: "factory",
      municipality: "building-2",
      page: "external-link",
      command: "sparkles"
    }[type] || "search";
  }

  function subtitleFor(type, item) {
    if (type === "product") return [item.manufacturer, item.partNumber, item.catalog ? "Page " + item.catalogPage : ""].filter(Boolean).join(" - ");
    if (type === "manufacturer") return item.description || item.focus || "Manufacturer";
    if (type === "catalog") return [item.manufacturer, item.category, item.pageCount + " pages"].join(" - ");
    if (type === "standard") return [item.owner, item.topic].filter(Boolean).join(" - ");
    if (type === "specification") return [item.owner, item.status].filter(Boolean).join(" - ");
    if (type === "knowledgeDocument") return [item.manufacturer, item.type, item.status].filter(Boolean).join(" - ");
    if (type === "project") return [item.owner, item.status].filter(Boolean).join(" - ");
    if (type === "crossreference") return [item.originalManufacturer + " " + item.originalPartNumber, item.equivalentManufacturer + " " + item.equivalentPartNumber, (item.confidenceScore || item.confidence || 0) + "% confidence"].filter(Boolean).join(" - ");
    if (type === "supplier") return [item.branchLocation, item.phone, item.outsideSalesContact].filter(Boolean).join(" - ");
    if (type === "municipality") return [item.name, (item.requiredSpecifications || []).slice(0, 2).join(", ")].filter(Boolean).join(" - ");
    return item.status || item.type || "Knowledge";
  }

  function toEntry(entry) {
    const item = entry.item;
    const title = item.name || item.title || item.label || item.id;
    const text = WWModels.entityText(item);
    return {
      id: entry.type + ":" + item.id,
      type: entry.type,
      item: item,
      title: title,
      subtitle: subtitleFor(entry.type, item),
      path: pathFor(entry.type, item),
      icon: iconFor(entry.type),
      normalized: WWUtils.normalizeText([title, subtitleFor(entry.type, item), text].join(" ")),
      tokens: WWUtils.unique(WWUtils.tokenize([title, subtitleFor(entry.type, item), text].join(" ")))
    };
  }

  function rebuild() {
    index = WaterWorksKnowledge.allEntities().map(toEntry);
    return index;
  }

  function score(query, entry) {
    const normalized = WWUtils.normalizeText(query);
    if (!normalized) return 10;
    const terms = WaterWorksSearch && WaterWorksSearch.expandTerms ? WaterWorksSearch.expandTerms(query) : WWUtils.tokenize(query);
    let total = entry.normalized.includes(normalized) ? 180 : 0;
    const title = WWUtils.normalizeText(entry.title);
    if (title.includes(normalized)) total += 240;
    terms.forEach(function (term) {
      if (title.includes(term)) total += 90;
      if (entry.normalized.includes(term)) total += 42;
      entry.tokens.forEach(function (token) {
        if (token === term) total += 40;
        else if (token.indexOf(term) === 0) total += 24;
      });
    });
    if (entry.type === "product" && entry.item.favorite) total += 8;
    if (entry.type === "catalog" && WaterWorksCatalogService.isFavorite(entry.item.id)) total += 6;
    return total;
  }

  function search(query, options) {
    const opts = options || {};
    if (!index.length) rebuild();
    const normalized = WWUtils.normalizeText(query || "");
    return index
      .filter(function (entry) { return !opts.types || opts.types.indexOf(entry.type) !== -1; })
      .map(function (entry) { return Object.assign({}, entry, { score: score(query, entry) }); })
      .filter(function (entry) { return !normalized || entry.score > 34; })
      .sort(function (a, b) { return b.score - a.score || a.title.localeCompare(b.title); })
      .slice(0, opts.limit || 25);
  }

  function upsert(type, item) {
    const next = toEntry({ type: type, item: item });
    index = index.filter(function (entry) { return entry.id !== next.id; }).concat(next);
    return next;
  }

  function remove(type, id) {
    index = index.filter(function (entry) { return entry.id !== type + ":" + id; });
  }

  window.WaterWorksSearchService = {
    rebuild,
    search,
    upsert,
    remove,
    getIndex: function () { return index.slice(); }
  };
})();
