(function () {
  "use strict";

  const sources = {
    products: "data/products/products.json",
    manufacturers: "data/manufacturers/manufacturers.json",
    catalogs: "data/catalogs/catalogs.json",
    standards: "data/standards/standards.json",
    specifications: "data/specifications/specifications.json",
    crossreferences: "data/crossreferences/crossreferences.json",
    suppliers: "data/suppliers/suppliers.json",
    municipalities: "data/municipalities/municipalities.json",
    notifications: "data/notifications/notifications.json",
    projects: "data/projects/projects.json",
    settings: "data/settings/settings.json",
    favorites: "data/favorites/favorites.json",
    history: "data/history/history.json"
  };

  const store = {
    products: [],
    manufacturers: [],
    catalogs: [],
    standards: [],
    specifications: [],
    crossreferences: [],
    suppliers: [],
    municipalities: [],
    notifications: [],
    projects: [],
    settings: {},
    favorites: [],
    history: [],
    loaded: false,
    errors: []
  };

  let readyPromise;

  function records(payload) {
    if (Array.isArray(payload)) return payload;
    if (payload && Array.isArray(payload.records)) return payload.records;
    return [];
  }

  function fetchJson(path) {
    return window.fetch(path, { cache: "no-cache" })
      .then(function (response) {
        if (!response.ok) throw new Error(path + " returned " + response.status);
        return response.json();
      });
  }

  function byId(list) {
    return Object.fromEntries((list || []).map(function (item) { return [item.id, item]; }));
  }

  function fallbackCatalogs() {
    const makers = WaterWorksData.manufacturers || [];
    return makers.slice(0, 8).map(function (maker, index) {
      const name = maker.name || maker;
      return WWModels.normalizeCatalog({
        id: WWModels.slug(name + " catalog"),
        title: name + " Product Catalog",
        manufacturer: name,
        category: maker.focus || "Waterworks",
        status: "Fallback indexed",
        productCount: (WaterWorksData.products || []).filter(function (product) { return product.manufacturer === name; }).length,
        pageCount: 64 + index * 8
      }, index);
    });
  }

  function mergeProducts(seedProducts) {
    const extensionById = byId(seedProducts);
    const merged = (WaterWorksData.products || []).map(function (product, index) {
      return WWModels.normalizeProduct(product, extensionById[product.id], index);
    });
    seedProducts.forEach(function (product, index) {
      if (!merged.some(function (item) { return item.id === product.id; })) {
        merged.push(WWModels.normalizeProduct({}, product, merged.length + index));
      }
    });
    const productById = byId(merged);
    merged.forEach(function (product) {
      if (!product.related.length) {
        product.related = merged.filter(function (item) {
          return item.id !== product.id && item.category === product.category;
        }).slice(0, 4).map(function (item) { return item.id; });
        product.relatedProducts = product.related;
      }
      if (!product.compatible.length) {
        product.compatible = merged.filter(function (item) {
          return item.id !== product.id && item.diameter === product.diameter;
        }).slice(0, 5).map(function (item) { return item.id; });
        product.compatibleProducts = product.compatible;
      }
      if (!Array.isArray(product.crossReferences) || product.crossReferences.some(function (item) { return typeof item === "string"; })) {
        product.crossReferences = (product.crossReferenceIds || []).map(function (id, index) {
          return { manufacturer: id.split("-").slice(0, 2).join(" "), confidence: 82 - index * 4, note: "Knowledge engine candidate pending review" };
        });
      }
      product.catalogProduct = productById[product.id];
    });
    return merged;
  }

  function mergeManufacturers(seedManufacturers) {
    const seeded = seedManufacturers.map(WWModels.normalizeManufacturer);
    const byName = Object.fromEntries(seeded.map(function (maker) { return [WWUtils.normalizeText(maker.name), maker]; }));
    (WaterWorksData.manufacturers || []).forEach(function (maker, index) {
      const key = WWUtils.normalizeText(maker.name);
      if (!byName[key]) seeded.push(WWModels.normalizeManufacturer(maker, seeded.length + index));
    });
    return seeded;
  }

  function mergeProjects(seedProjects) {
    const extensionById = byId(seedProjects);
    const merged = (WaterWorksData.projects || []).map(function (project) {
      return Object.assign({}, project, extensionById[project.id] || {});
    });
    seedProjects.forEach(function (project) {
      if (!merged.some(function (item) { return item.id === project.id; })) merged.push(project);
    });
    return merged;
  }

  function hydrateData(payloads) {
    store.products = mergeProducts(records(payloads.products));
    store.manufacturers = mergeManufacturers(records(payloads.manufacturers));
    store.catalogs = records(payloads.catalogs).map(WWModels.normalizeCatalog);
    if (!store.catalogs.length) store.catalogs = fallbackCatalogs();
    store.standards = records(payloads.standards).length ? records(payloads.standards) : WaterWorksData.standards;
    store.specifications = records(payloads.specifications).length ? records(payloads.specifications) : WaterWorksData.specifications;
    store.crossreferences = records(payloads.crossreferences).map(WWModels.normalizeCrossReference);
    store.suppliers = records(payloads.suppliers);
    store.municipalities = records(payloads.municipalities);
    store.notifications = records(payloads.notifications);
    store.projects = mergeProjects(records(payloads.projects));
    store.settings = payloads.settings || {};
    store.favorites = records(payloads.favorites);
    store.history = records(payloads.history);
    store.loaded = true;

    WaterWorksData.products = store.products;
    WaterWorksData.byId = byId(store.products);
    WaterWorksData.manufacturers = store.manufacturers;
    WaterWorksData.catalogs = store.catalogs;
    WaterWorksData.standards = store.standards;
    WaterWorksData.specifications = store.specifications;
    WaterWorksData.crossreferences = store.crossreferences;
    WaterWorksData.suppliers = store.suppliers;
    WaterWorksData.municipalities = store.municipalities;
    WaterWorksData.notifications = store.notifications;
    WaterWorksData.projects = store.projects.length ? store.projects : WaterWorksData.projects;
  }

  function init() {
    if (readyPromise) return readyPromise;
    readyPromise = Promise.all(Object.keys(sources).map(function (key) {
      return fetchJson(sources[key])
        .then(function (payload) { return [key, payload]; })
        .catch(function (error) {
          store.errors.push({ key, message: error.message });
          return [key, key === "settings" ? {} : { records: [] }];
        });
    })).then(function (pairs) {
      const payloads = {};
      pairs.forEach(function (pair) { payloads[pair[0]] = pair[1]; });
      hydrateData(payloads);
      return store;
    });
    return readyPromise;
  }

  function getCollection(type) {
    return store[type] || [];
  }

  function getById(type, id) {
    return getCollection(type).find(function (item) { return item.id === id; });
  }

  function allEntities() {
    const imported = window.KnowledgeCenterService ? KnowledgeCenterService.allEntities() : [];
    const base = []
      .concat(store.products.map(function (item) { return { type: "product", item: item }; }))
      .concat(store.manufacturers.map(function (item) { return { type: "manufacturer", item: item }; }))
      .concat(store.catalogs.map(function (item) { return { type: "catalog", item: item }; }))
      .concat(store.standards.map(function (item) { return { type: "standard", item: item }; }))
      .concat(store.specifications.map(function (item) { return { type: "specification", item: item }; }))
      .concat(store.projects.map(function (item) { return { type: "project", item: item }; }))
      .concat(store.crossreferences.map(function (item) { return { type: "crossreference", item: item }; }))
      .concat(store.suppliers.map(function (item) { return { type: "supplier", item: item }; }))
      .concat(store.municipalities.map(function (item) { return { type: "municipality", item: item }; }));
    const seen = {};
    base.forEach(function (entry) {
      seen[entry.type + ":" + entry.item.id] = true;
    });
    return base.concat(imported.filter(function (entry) {
      const key = entry.type + ":" + entry.item.id;
      if (seen[key]) return false;
      seen[key] = true;
      return true;
    }));
  }

  function simpleSearch(query, options) {
    const opts = options || {};
    const normalized = WWUtils.normalizeText(query);
    return allEntities()
      .filter(function (entry) { return !opts.types || opts.types.indexOf(entry.type) !== -1; })
      .map(function (entry) {
        const text = WWUtils.normalizeText(WWModels.entityText(entry.item));
        const title = entry.item.name || entry.item.title || entry.item.id;
        let score = normalized && text.includes(normalized) ? 100 : 0;
        WWUtils.tokenize(normalized).forEach(function (term) {
          if (text.includes(term)) score += 35;
          if (WWUtils.normalizeText(title).includes(term)) score += 65;
        });
        return Object.assign({}, entry, { title: title, score: score });
      })
      .filter(function (entry) { return !normalized || entry.score > 0; })
      .sort(function (a, b) { return b.score - a.score || a.title.localeCompare(b.title); })
      .slice(0, opts.limit || 25);
  }

  window.WaterWorksKnowledge = {
    init,
    ready: function () { return readyPromise || init(); },
    store,
    getCollection,
    getById,
    allEntities,
    search: simpleSearch,
    sources
  };
})();
