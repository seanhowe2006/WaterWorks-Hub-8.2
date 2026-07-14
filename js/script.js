(function () {
  "use strict";

  function boot() {
    const start = window.WaterWorksKnowledge ? WaterWorksKnowledge.init() : Promise.resolve();
    start
      .then(function () {
        if (window.KnowledgeCenterService) KnowledgeCenterService.init();
        if (window.WaterWorksSearch) WaterWorksSearch.rebuild();
        if (window.WaterWorksSearchService) WaterWorksSearchService.rebuild();
        WWUI.initShell();
        WWRouter.init();
      })
      .catch(function () {
        WWUI.initShell();
        WWRouter.init();
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
