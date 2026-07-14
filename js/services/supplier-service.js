(function () {
  "use strict";

  function list() {
    return WaterWorksKnowledge ? WaterWorksKnowledge.getCollection("suppliers") : (WaterWorksData.suppliers || []);
  }

  function matchesProduct(supplier, product) {
    if (!supplier || !product) return false;
    if ((supplier.servedProductIds || []).indexOf(product.id) !== -1) return true;
    if ((supplier.servedCategories || []).indexOf(product.category) !== -1) return true;
    if ((supplier.servedManufacturers || []).indexOf(product.manufacturer) !== -1) return true;
    return false;
  }

  function suppliersForProduct(product) {
    const matches = list().filter(function (supplier) { return matchesProduct(supplier, product); });
    return matches.length ? matches : list().slice(0, 2);
  }

  function get(id) {
    return list().find(function (supplier) { return supplier.id === id; });
  }

  function search(query, options) {
    const normalized = WWUtils.normalizeText(query || "");
    return list()
      .map(function (supplier) {
        const text = WWUtils.normalizeText([
          supplier.name,
          supplier.branchLocation,
          supplier.phone,
          supplier.email,
          supplier.outsideSalesContact,
          supplier.counterSalesContact,
          supplier.technicalSupport,
          (supplier.servedCategories || []).join(" "),
          (supplier.servedManufacturers || []).join(" ")
        ].join(" "));
        let score = normalized && text.includes(normalized) ? 120 : 0;
        WWUtils.tokenize(normalized).forEach(function (term) {
          if (text.includes(term)) score += 36;
        });
        return Object.assign({}, supplier, { score: score });
      })
      .filter(function (supplier) { return !normalized || supplier.score > 0; })
      .sort(function (a, b) { return b.score - a.score || a.name.localeCompare(b.name); })
      .slice(0, (options && options.limit) || 20);
  }

  window.SupplierIntelligenceService = {
    list,
    get,
    suppliersForProduct,
    search
  };
})();
