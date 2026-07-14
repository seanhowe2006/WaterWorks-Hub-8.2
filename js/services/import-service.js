(function () {
  "use strict";

  const supportedFormats = [
    { extension: "pdf", type: "PDF Catalog", service: "Text stream extraction and product detection" },
    { extension: "csv", type: "CSV File", service: "Table row extraction and product detection" },
    { extension: "xlsx", type: "Excel Workbook", service: "Limited binary scan until workbook parser is connected" },
    { extension: "json", type: "JSON Data", service: "Structured data extraction and product detection" },
    { extension: "xml", type: "XML Data", service: "Structured document extraction and product detection" },
    { extension: "txt", type: "Text File", service: "Plain text extraction and product detection" }
  ];

  function createJob(fileLike) {
    const name = fileLike && fileLike.name ? fileLike.name : "future-import.pdf";
    const extension = name.split(".").pop().toLowerCase();
    const format = supportedFormats.find(function (item) { return item.extension.split(",").indexOf(extension) !== -1; });
    return {
      id: "import-" + Date.now(),
      name: name,
      extension: extension,
      status: format ? "Ready for Knowledge Center import" : "Unsupported format",
      format: format || null,
      steps: ["Upload", "Queued", "Waiting", "Ready for Processing", "Processing", "Verification", "Database Updated", "Knowledge Updated", "Completed"],
      createdAt: WWUtils.formatDateTime(new Date())
    };
  }

  window.WaterWorksImportService = {
    supportedFormats,
    createJob,
    queue: function (files) { return window.KnowledgeCenterService ? KnowledgeCenterService.queueFiles(files) : []; },
    validate: function (fileLike) { return createJob(fileLike); },
    rebuildIndex: function () { return WaterWorksSearchService.rebuild(); }
  };
})();
