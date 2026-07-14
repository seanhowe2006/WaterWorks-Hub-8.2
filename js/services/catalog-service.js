(function () {
  "use strict";

  function list() {
    return WaterWorksKnowledge.getCollection("catalogs");
  }

  function get(id) {
    return WaterWorksKnowledge.getById("catalogs", id);
  }

  function favoriteIds() {
    return WWUtils.getStored("favorite-catalogs", list().filter(function (catalog) { return catalog.favorite; }).map(function (catalog) { return catalog.id; }));
  }

  function isFavorite(id) {
    return favoriteIds().indexOf(id) !== -1;
  }

  function toggleFavorite(id) {
    const current = favoriteIds();
    const next = current.indexOf(id) === -1 ? current.concat(id) : current.filter(function (item) { return item !== id; });
    WWUtils.setStored("favorite-catalogs", next);
    return next;
  }

  function stats() {
    const catalogs = list();
    return {
      catalogCount: catalogs.length,
      productCount: catalogs.reduce(function (sum, catalog) { return sum + Number(catalog.productCount || 0); }, 0),
      pageCount: catalogs.reduce(function (sum, catalog) { return sum + Number(catalog.pageCount || 0); }, 0),
      manufacturerCount: WWUtils.unique(catalogs.map(function (catalog) { return catalog.manufacturer; })).length
    };
  }

  function filter(options) {
    const opts = options || {};
    const query = WWUtils.normalizeText(opts.query || "");
    let records = list().filter(function (catalog) {
      if (opts.category && opts.category !== "All" && catalog.category !== opts.category) return false;
      if (opts.favoritesOnly && !isFavorite(catalog.id)) return false;
      if (!query) return true;
      return WWUtils.normalizeText(WWModels.entityText(catalog)).includes(query);
    });
    if (opts.sort === "manufacturer") records.sort(function (a, b) { return a.manufacturer.localeCompare(b.manufacturer); });
    else if (opts.sort === "pages") records.sort(function (a, b) { return b.pageCount - a.pageCount; });
    else if (opts.sort === "products") records.sort(function (a, b) { return b.productCount - a.productCount; });
    else records.sort(function (a, b) { return String(b.lastUpdated).localeCompare(String(a.lastUpdated)); });
    return records;
  }

  function recent() {
    const stored = WWUtils.getStored("recent-catalogs", []);
    return stored.map(function (entry) { return get(entry.id); }).filter(Boolean).concat(list().slice(0, 3)).slice(0, 3);
  }

  function recordView(catalog, page) {
    if (!catalog) return;
    WWUtils.pushRecent("recent-catalogs", {
      id: catalog.id,
      title: catalog.title,
      page: page || catalog.recentPages[0] || 1,
      path: "/catalogs/" + catalog.id,
      icon: "archive",
      type: "Catalog"
    }, "id", 8);
  }

  function searchInsideCatalog(catalog, query) {
    const normalized = WWUtils.normalizeText(query || "");
    if (!catalog || !normalized) return [];
    const seedPages = WWUtils.unique([].concat(catalog.recentPages || [], (catalog.bookmarks || []).map(function (bookmark) { return bookmark.page; }), [catalog.catalogPage || 1, 1, Math.min(catalog.pageCount, 10)]));
    return seedPages.map(function (page, index) {
      const title = (catalog.bookmarks || []).find(function (bookmark) { return bookmark.page === page; });
      const text = [catalog.title, catalog.manufacturer, catalog.category, title && title.label, "products specifications downloads OCR metadata"].join(" ");
      return {
        page: page,
        title: title ? title.label : "Catalog page " + page,
        snippet: "Matched " + query + " in " + catalog.title + " metadata, product tables, or future OCR text.",
        score: WWUtils.normalizeText(text).includes(normalized) ? 100 - index : 60 - index
      };
    }).sort(function (a, b) { return b.score - a.score; });
  }

  window.WaterWorksCatalogService = {
    list,
    get,
    stats,
    filter,
    recent,
    recordView,
    isFavorite,
    toggleFavorite,
    searchInsideCatalog
  };
})();
