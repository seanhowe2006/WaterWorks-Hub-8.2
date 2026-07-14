(function () {
  "use strict";

  function list() {
    return WaterWorksKnowledge.getCollection("manufacturers");
  }

  function get(id) {
    return WaterWorksKnowledge.getById("manufacturers", id);
  }

  function productsFor(id) {
    const maker = get(id);
    if (!maker) return [];
    return WaterWorksKnowledge.getCollection("products").filter(function (product) {
      return product.manufacturerId === id || WWUtils.normalizeText(product.manufacturer) === WWUtils.normalizeText(maker.name);
    });
  }

  function catalogsFor(id) {
    const maker = get(id);
    if (!maker) return [];
    return WaterWorksCatalogService.list().filter(function (catalog) {
      return catalog.manufacturerId === id || WWUtils.normalizeText(catalog.manufacturer) === WWUtils.normalizeText(maker.name);
    });
  }

  function filter(query) {
    const normalized = WWUtils.normalizeText(query || "");
    return list().filter(function (maker) {
      return !normalized || WWUtils.normalizeText(WWModels.entityText(maker)).includes(normalized);
    }).sort(function (a, b) {
      return b.catalogCount - a.catalogCount || a.name.localeCompare(b.name);
    });
  }

  function stats() {
    const makers = list();
    return {
      manufacturerCount: makers.length,
      productCount: makers.reduce(function (sum, maker) { return sum + Number(maker.productCount || 0); }, 0),
      catalogCount: makers.reduce(function (sum, maker) { return sum + Number(maker.catalogCount || 0); }, 0),
      specCount: makers.reduce(function (sum, maker) { return sum + (maker.specifications || []).length; }, 0)
    };
  }

  window.WaterWorksManufacturerService = {
    list,
    get,
    productsFor,
    catalogsFor,
    filter,
    stats
  };
})();
