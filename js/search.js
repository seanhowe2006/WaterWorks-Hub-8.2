(function () {
  "use strict";

  const abbreviations = {
    di: ["ductile iron", "dip"],
    dip: ["ductile iron pipe"],
    pvc: ["c900", "sdr35", "polyvinyl chloride"],
    hdpe: ["polyethylene", "poly pipe"],
    mj: ["mechanical joint"],
    mech: ["mechanical"],
    mechanical: ["mj"],
    flg: ["flange", "flanged"],
    inch: ["in"],
    inches: ["in"],
    in: ["inch"],
    tee: ["t", "branch"],
    tees: ["tee"],
    red: ["reducing", "reducer"],
    reducing: ["reducer"],
    hydrant: ["hydr"],
    rwgv: ["resilient wedge gate valve"],
    gv: ["gate valve"],
    bfv: ["butterfly valve"],
    ss: ["stainless steel", "service saddle"],
    tw: ["tracer wire"],
    hydr: ["hydrant"],
    assy: ["assembly"],
    bom: ["bill of materials", "material list"],
    awaa: ["awwa"],
    awaw: ["awwa"],
    muelar: ["mueller"],
    tylar: ["tyler"],
    ducktle: ["ductile"],
    mecanical: ["mechanical"],
    valv: ["valve"]
  };

  function expandTerms(query) {
    const normalizedQuery = String(query || "")
      .replace(/(\d)\s*"/g, "$1 inch")
      .replace(/\b(\d{1,3})\s*[xX]\s*(\d{1,3})\b/g, "$1 x $2 $1x$2");
    const base = WWUtils.tokenize(normalizedQuery);
    const expanded = [];
    base.forEach(function (term) {
      expanded.push(term);
      (abbreviations[term] || []).forEach(function (phrase) {
        WWUtils.tokenize(phrase).forEach(function (token) {
          expanded.push(token);
        });
      });
    });
    return WWUtils.unique(expanded);
  }

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (!a) return b.length;
    if (!b) return a.length;
    const rows = Array.from({ length: b.length + 1 }, function (_, row) { return [row]; });
    for (let col = 0; col <= a.length; col += 1) rows[0][col] = col;
    for (let row = 1; row <= b.length; row += 1) {
      for (let col = 1; col <= a.length; col += 1) {
        const cost = b[row - 1] === a[col - 1] ? 0 : 1;
        rows[row][col] = Math.min(rows[row - 1][col - 1] + cost, rows[row][col - 1] + 1, rows[row - 1][col] + 1);
      }
    }
    return rows[b.length][a.length];
  }

  function tokenScore(term, token) {
    if (!term || !token) return 0;
    if (term === token) return 100;
    if (token.startsWith(term)) return 84;
    if (token.includes(term)) return 68;
    if (term.length >= 4) {
      const distance = levenshtein(term, token);
      if (distance === 1) return 62;
      if (distance === 2 && term.length >= 6) return 44;
    }
    return 0;
  }

  function productText(product) {
    return [
      product.name,
      product.description,
      product.manufacturer,
      product.partNumber,
      product.sku,
      product.category,
      product.subcategory,
      product.material,
      product.diameter,
      product.pressureClass,
      product.pressureRating,
      product.connectionType,
      product.catalog,
      product.catalogPage,
      product.catalogSource,
      product.weight,
      (product.sizes || []).join(" "),
      (product.availableSizes || []).join(" "),
      (product.standards || []).join(" "),
      (product.specifications || []).join(" "),
      (product.installationNotes || []).join(" "),
      (product.applications || []).join(" "),
      (product.futureMunicipalStandards || []).join(" "),
      (product.tags || []).join(" "),
      product.futureAiMetadata ? (product.futureAiMetadata.aliases || []).join(" ") + " " + (product.futureAiMetadata.intentTags || []).join(" ") : ""
    ].join(" ");
  }

  function makeIndex(items, type, projector) {
    return items.map(function (item) {
      const projected = projector(item);
      const raw = projected.text;
      return {
        type,
        item,
        title: projected.title,
        subtitle: projected.subtitle,
        path: projected.path,
        icon: projected.icon,
        raw,
        normalized: WWUtils.normalizeText(raw),
        tokens: WWUtils.unique(WWUtils.tokenize(raw)),
        weighted: {
          title: WWUtils.normalizeText(projected.title),
          subtitle: WWUtils.normalizeText(projected.subtitle),
          path: WWUtils.normalizeText(projected.path),
          text: WWUtils.normalizeText(raw)
        }
      };
    });
  }

  function createIndexes() {
    const productIndex = makeIndex(WaterWorksData.products, "product", function (product) {
      return {
        title: product.name,
        subtitle: product.manufacturer + " - " + product.partNumber + " - " + product.category,
        path: "/products/" + product.id,
        icon: "package",
        text: productText(product)
      };
    });

    const pageIndex = makeIndex(WaterWorksData.pages, "page", function (page) {
      return {
        title: page.label,
        subtitle: "Open " + page.label,
        path: page.path,
        icon: page.icon,
        text: [page.label, page.path, (page.keywords || []).join(" ")].join(" ")
      };
    });

    const manufacturerIndex = makeIndex(WaterWorksData.manufacturers, "manufacturer", function (maker) {
      return {
        title: maker.name,
        subtitle: [maker.status, maker.focus || maker.description || "Manufacturer"].filter(Boolean).join(" - "),
        path: "/manufacturers/" + maker.id,
        icon: "factory",
        text: [maker.name, maker.status, maker.focus, maker.region, maker.description, maker.website, (maker.specifications || []).join(" "), (maker.downloads || []).join(" ")].join(" ")
      };
    });

    const catalogIndex = makeIndex(WaterWorksData.catalogs || [], "catalog", function (catalog) {
      return {
        title: catalog.title,
        subtitle: catalog.manufacturer + " - " + catalog.category + " - " + catalog.pageCount + " pages",
        path: "/catalogs/" + catalog.id,
        icon: "archive",
        text: [catalog.title, catalog.manufacturer, catalog.category, catalog.version, catalog.status, catalog.ocrStatus, catalog.pageCount, catalog.productCount, (catalog.bookmarks || []).map(function (bookmark) { return bookmark.label; }).join(" ")].join(" ")
      };
    });

    const projectIndex = makeIndex(WaterWorksData.projects, "project", function (project) {
      return {
        title: project.name,
        subtitle: project.owner + " - " + project.status,
        path: "/projects",
        icon: "folder-kanban",
        text: [project.name, project.owner, project.status, project.value, project.due].join(" ")
      };
    });

    const standardsIndex = makeIndex(WaterWorksData.standards, "standard", function (standard) {
      return {
        title: standard.name,
        subtitle: standard.owner + " - " + standard.topic,
        path: "/standards",
        icon: "book-open",
        text: [standard.name, standard.owner, standard.topic, standard.status].join(" ")
      };
    });

    const specsIndex = makeIndex(WaterWorksData.specifications, "specification", function (spec) {
      return {
        title: spec.name,
        subtitle: spec.owner + " - " + spec.status,
        path: "/specifications",
        icon: "file-text",
        text: [spec.name, spec.owner, spec.status].join(" ")
      };
    });

    const supplierIndex = makeIndex(WaterWorksData.suppliers || [], "supplier", function (supplier) {
      return {
        title: supplier.name,
        subtitle: supplier.branchLocation + " - " + supplier.phone,
        path: "/companies",
        icon: "factory",
        text: [supplier.name, supplier.branchLocation, supplier.phone, supplier.email, supplier.outsideSalesContact, supplier.counterSalesContact, supplier.technicalSupport, (supplier.servedCategories || []).join(" "), (supplier.servedManufacturers || []).join(" ")].join(" ")
      };
    });

    const municipalityIndex = makeIndex(WaterWorksData.municipalities || [], "municipality", function (record) {
      return {
        title: record.name,
        subtitle: "Municipal standards - " + (record.requiredSpecifications || []).slice(0, 2).join(", "),
        path: "/standards",
        icon: "building-2",
        text: [record.name, (record.approvedManufacturers || []).join(" "), (record.categories || []).join(" "), (record.restrictions || []).join(" "), (record.requiredSpecifications || []).join(" "), (record.requiredMaterials || []).join(" ")].join(" ")
      };
    });

    const crossReferenceIndex = makeIndex(WaterWorksData.crossreferences || [], "crossreference", function (xref) {
      return {
        title: xref.name,
        subtitle: xref.originalManufacturer + " " + xref.originalPartNumber + " to " + xref.equivalentManufacturer + " " + xref.equivalentPartNumber,
        path: "/crossreferences",
        icon: "shuffle",
        text: WWModels.entityText(xref)
      };
    });

    const commandsIndex = makeIndex(WaterWorksData.commands, "command", function (command) {
      return {
        title: command.label,
        subtitle: "Command",
        path: "command:" + command.command,
        icon: command.icon,
        text: [command.label, command.command, (command.keywords || []).join(" ")].join(" ")
      };
    });

    return {
      products: productIndex,
      command: productIndex.concat(pageIndex, manufacturerIndex, catalogIndex, supplierIndex, municipalityIndex, projectIndex, standardsIndex, specsIndex, crossReferenceIndex, commandsIndex),
      all: productIndex.concat(pageIndex, manufacturerIndex, catalogIndex, supplierIndex, municipalityIndex, projectIndex, standardsIndex, specsIndex, crossReferenceIndex, commandsIndex)
    };
  }

  function score(query, entry) {
    const normalized = WWUtils.normalizeText(query);
    if (!normalized) return 10;

    const baseTerms = WWUtils.tokenize(query);
    const terms = expandTerms(query);
    let total = 0;
    let matchedBase = 0;

    if (entry.normalized.includes(normalized)) total += 170;
    if (entry.weighted.title.includes(normalized)) total += 220;

    baseTerms.forEach(function (baseTerm) {
      let matched = false;
      expandTerms(baseTerm).forEach(function (term) {
        let best = 0;
        entry.tokens.forEach(function (token) {
          best = Math.max(best, tokenScore(term, token));
        });
        const originalWeight = term === baseTerm ? 1 : 0.35;
        if (entry.weighted.title.includes(term)) best += 70;
        if (entry.weighted.subtitle.includes(term)) best += 32;
        if (entry.weighted.path.includes(term)) best += 18;
        total += best * originalWeight;
        if (best > 0) matched = true;
      });
      if (matched) matchedBase += 1;
    });

    terms.forEach(function (term) {
      if (entry.weighted.title.includes(term)) total += 12;
    });

    total += (matchedBase / Math.max(baseTerms.length, 1)) * 120;
    if (entry.type === "product" && entry.item.favorite) total += 8;
    return total;
  }

  function searchIndex(query, index, options) {
    const opts = options || {};
    const limit = opts.limit || 25;
    const normalized = WWUtils.normalizeText(query);
    return index
      .map(function (entry) {
        return Object.assign({}, entry, { score: score(query, entry) });
      })
      .filter(function (entry) {
        return !normalized || entry.score > 40;
      })
      .sort(function (a, b) {
        return b.score - a.score || a.title.localeCompare(b.title);
      })
      .slice(0, limit);
  }

  function searchProducts(query, options) {
    const opts = options || {};
    const filters = opts.filters || {};
    const index = WaterWorksSearch.indexes.products.filter(function (entry) {
      const product = entry.item;
      if (filters.category && filters.category !== "All" && product.category !== filters.category) return false;
      if (filters.favorite && !window.WWState.isFavorite(product.id)) return false;
      if (filters.manufacturer && product.manufacturer !== filters.manufacturer) return false;
      if (filters.material && product.material !== filters.material) return false;
      if (filters.diameter && product.diameter !== filters.diameter) return false;
      if (filters.pressureClass && product.pressureClass !== filters.pressureClass) return false;
      return true;
    });
    return searchIndex(query, index, { limit: opts.limit || 200 });
  }

  function highlight(text, query) {
    const safe = WWUtils.escapeHtml(text);
    const terms = expandTerms(query).filter(function (term) { return term.length > 1; }).sort(function (a, b) { return b.length - a.length; });
    if (!terms.length) return safe;
    return terms.reduce(function (html, term) {
      const pattern = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return html.replace(new RegExp("(" + pattern + ")", "ig"), "<mark>$1</mark>");
    }, safe);
  }

  const WaterWorksSearch = {
    indexes: createIndexes(),
    rebuild: function () {
      WaterWorksSearch.indexes = createIndexes();
    },
    searchProducts,
    searchUniversal: function (query, options) {
      if (window.WaterWorksSearchService) return WaterWorksSearchService.search(query, options || {});
      return searchIndex(query, WaterWorksSearch.indexes.all, { limit: (options && options.limit) || 25 });
    },
    searchCommand: function (query, extraEntries) {
      const serviceEntries = window.KnowledgeCenterService ? KnowledgeCenterService.commandEntries() : [];
      const extra = makeIndex((extraEntries || []).concat(serviceEntries), "recent", function (entry) {
        return {
          title: entry.title || entry.label || entry.name,
          subtitle: entry.subtitle || entry.type || "Recent",
          path: entry.path || "/dashboard",
          icon: entry.icon || "clock",
          text: [entry.title, entry.label, entry.name, entry.subtitle, entry.type].join(" ")
        };
      });
      return searchIndex(query, extra.concat(WaterWorksSearch.indexes.command), { limit: 18 });
    },
    highlight,
    expandTerms
  };

  window.WaterWorksSearch = WaterWorksSearch;
})();
