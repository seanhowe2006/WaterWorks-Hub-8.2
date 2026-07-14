(function () {
  "use strict";

  function list() {
    return WaterWorksKnowledge ? WaterWorksKnowledge.getCollection("municipalities") : (WaterWorksData.municipalities || []);
  }

  function appliesToProduct(record, product) {
    if (!record || !product) return false;
    if ((record.approvedProductIds || []).indexOf(product.id) !== -1) return true;
    if ((record.categories || []).indexOf(product.category) !== -1 && (record.approvedManufacturers || []).indexOf(product.manufacturer) !== -1) return true;
    if ((record.requiredMaterials || []).indexOf(product.material) !== -1 && (record.categories || []).indexOf(product.category) !== -1) return true;
    return false;
  }

  function forProduct(product) {
    const matches = list().filter(function (record) { return appliesToProduct(record, product); });
    return matches.length ? matches : list().slice(0, 1);
  }

  function approvedMunicipalities(product) {
    return forProduct(product).map(function (record) { return record.name; });
  }

  window.MunicipalIntelligenceService = {
    list,
    forProduct,
    approvedMunicipalities
  };
})();
