(function () {
  "use strict";

  const DB_KEY = "global-knowledge-database-alpha-0-8";
  const LEGACY_KEYS = ["global-knowledge-database-alpha-0-7", "global-knowledge-database-alpha-0-6"];
  const ACTIVE_ORG_ID = "org-acme";

  const supportedFormats = [
    { extension: "pdf", label: "PDF", parser: "browser-pdf-text-extractor", publicKnowledge: true },
    { extension: "csv", label: "CSV", parser: "table-parser", publicKnowledge: true },
    { extension: "xlsx", label: "XLSX", parser: "spreadsheet-parser", publicKnowledge: true },
    { extension: "json", label: "JSON", parser: "structured-data-parser", publicKnowledge: true },
    { extension: "xml", label: "XML", parser: "structured-document-parser", publicKnowledge: true },
    { extension: "txt", label: "TXT", parser: "text-parser", publicKnowledge: true }
  ];

  const pipelineSteps = [
    { key: "uploading", label: "Uploading", progress: 8, detail: "Creating file envelope" },
    { key: "queued", label: "Queued", progress: 16, detail: "Added to import queue" },
    { key: "waiting", label: "Waiting", progress: 28, detail: "Waiting for parser capacity" },
    { key: "ready-processing", label: "Ready for Processing", progress: 40, detail: "Catalog extraction contract prepared" },
    { key: "processing", label: "Processing", progress: 58, detail: "Reading pages, text streams, tables, and product candidates" },
    { key: "verification", label: "Verification", progress: 72, detail: "Checking duplicates and version history" },
    { key: "database-updated", label: "Database Updated", progress: 84, detail: "Staging database updated" },
    { key: "knowledge-updated", label: "Knowledge Updated", progress: 94, detail: "Search and knowledge graph refreshed" },
    { key: "completed", label: "Completed", progress: 100, detail: "Ready for administrator review" }
  ];

  const priorityManufacturers = [
    "Tyler Union",
    "ADS",
    "Mueller",
    "Ford Meter Box",
    "Romac",
    "Star Pipe",
    "Sigma",
    "American Flow Control",
    "Kennedy",
    "Clow",
    "EJ",
    "EBAA Iron",
    "US Pipe"
  ];

  const categoryTerms = [
    "Pipe",
    "Fittings",
    "Valves",
    "Hydrants",
    "Storm",
    "Sewer",
    "Meters",
    "Repair",
    "Tools",
    "Supplies",
    "Service Brass",
    "Valve Boxes",
    "Meter Boxes",
    "Restraints",
    "Couplings",
    "Flanges",
    "Adapters",
    "Reducers",
    "Tees",
    "Caps",
    "Bends",
    "Crosses",
    "Sleeves"
  ];

  const materialTerms = [
    "Ductile Iron",
    "PVC",
    "HDPE",
    "Stainless Steel",
    "No-Lead Brass",
    "Cast Iron",
    "Steel",
    "Concrete",
    "Polymer Concrete",
    "Rubber"
  ];

  const productKeywords = [
    "pipe",
    "tee",
    "bend",
    "elbow",
    "reducer",
    "coupling",
    "sleeve",
    "cap",
    "plug",
    "cross",
    "adapter",
    "flange",
    "gland",
    "restraint",
    "valve",
    "hydrant",
    "saddle",
    "clamp",
    "box",
    "meter",
    "wire",
    "gasket",
    "fitting"
  ];

  const nonProductTerms = [
    "copyright",
    "terms",
    "warranty",
    "table of contents",
    "installation instructions",
    "notes:",
    "warning",
    "disclaimer"
  ];

  let database;
  const activeTimers = {};

  function now() {
    return new Date().toISOString();
  }

  function displayDate(value) {
    if (!value) return "Not recorded";
    return new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function bytes(value) {
    const size = Number(value || 0);
    if (size >= 1073741824) return (size / 1073741824).toFixed(2) + " GB";
    if (size >= 1048576) return (size / 1048576).toFixed(1) + " MB";
    if (size >= 1024) return Math.round(size / 1024) + " KB";
    return size + " B";
  }

  function records(value) {
    return Array.isArray(value) ? value : [];
  }

  function id(prefix, seed) {
    return prefix + "-" + WWUtils.slug(seed || "record") + "-" + Math.random().toString(36).slice(2, 7);
  }

  function formatOf(name) {
    const extension = String(name || "").split(".").pop().toLowerCase();
    return supportedFormats.find(function (format) { return format.extension === extension; }) || null;
  }

  function defaultDatabase() {
    const user = {
      id: "user-sean-admin",
      name: "Sean",
      email: "sean@example.com",
      role: "Platform Administrator",
      permissions: ["knowledge:import", "knowledge:review", "knowledge:approve", "admin:manage"]
    };
    return {
      schemaVersion: "alpha-0.8",
      productName: "WaterWorks Hub",
      createdAt: now(),
      updatedAt: now(),
      identity: {
        activeOrganizationId: ACTIVE_ORG_ID,
        activeUserId: user.id,
        users: [user],
        roles: [
          { id: "role-platform-admin", name: "Platform Administrator", scope: "global", permissions: user.permissions },
          { id: "role-org-admin", name: "Organization Administrator", scope: "organization", permissions: ["quotes:manage", "projects:manage", "users:manage"] },
          { id: "role-estimator", name: "Estimator", scope: "organization", permissions: ["products:read", "quotes:manage", "projects:read"] }
        ],
        teams: [
          { id: "team-knowledge", name: "Knowledge Operations", members: [user.id] },
          { id: "team-commercial", name: "Commercial Operations", members: [user.id] }
        ]
      },
      global: {
        manufacturers: [],
        products: [],
        categories: [],
        specifications: [],
        images: [],
        catalogs: [],
        documents: [],
        specSheets: [],
        installationGuides: [],
        crossReferences: [],
        relationships: [],
        searchKeywords: [],
        aliases: [],
        aiMetadata: [],
        searchIndexes: []
      },
      organizations: {
        "org-acme": {
          id: "org-acme",
          name: "Acme Construction Co.",
          plan: "Enterprise",
          privateData: {
            pricing: [],
            quotes: [],
            customers: [],
            inventory: [],
            purchaseOrders: [],
            projects: [],
            internalNotes: []
          }
        }
      },
      imports: [],
      reviewQueue: [],
      importLogs: [],
      conflicts: [],
      duplicateIndex: [],
      parserContracts: []
    };
  }

  function loadStoredDatabase() {
    const current = WWUtils.getStored(DB_KEY, null);
    if (current) return current;
    for (let index = 0; index < LEGACY_KEYS.length; index += 1) {
      const legacy = WWUtils.getStored(LEGACY_KEYS[index], null);
      if (legacy) return legacy;
    }
    return null;
  }

  function ensureDatabase() {
    if (!database) init();
    return database;
  }

  function normalizeDatabase(source) {
    const next = source && source.schemaVersion ? source : defaultDatabase();
    const fresh = defaultDatabase();
    next.schemaVersion = "alpha-0.8";
    next.productName = next.productName || "WaterWorks Hub";
    next.identity = next.identity || fresh.identity;
    next.organizations = next.organizations || fresh.organizations;
    next.global = Object.assign({}, fresh.global, next.global || {});
    Object.keys(fresh.global).forEach(function (key) {
      next.global[key] = records(next.global[key]);
    });
    next.imports = records(next.imports);
    next.reviewQueue = records(next.reviewQueue);
    next.importLogs = records(next.importLogs);
    next.conflicts = records(next.conflicts);
    next.duplicateIndex = records(next.duplicateIndex);
    next.parserContracts = records(next.parserContracts);
    return next;
  }

  function save(silent) {
    database.updatedAt = now();
    WWUtils.setStored(DB_KEY, database);
    hydrateRuntimeData();
    if (!silent) notify();
  }

  function notify() {
    window.dispatchEvent(new CustomEvent("knowledgecenter:updated", { detail: { stats: stats() } }));
  }

  function addLog(importId, level, message) {
    const db = ensureDatabase();
    db.importLogs.unshift({
      id: id("log", importId || "system"),
      importId: importId || "system",
      level: level || "info",
      message: message,
      createdAt: now()
    });
    db.importLogs = db.importLogs.slice(0, 260);
  }

  function mergeById(list, item, merge) {
    if (!item || !item.id) return null;
    const existing = list.find(function (candidate) { return candidate.id === item.id; });
    if (existing) {
      Object.assign(existing, merge ? merge(existing, item) : item, { updatedAt: now() });
      return existing;
    }
    list.push(Object.assign({}, item, { createdAt: item.createdAt || now(), updatedAt: now() }));
    return item;
  }

  function stripRuntimeLinks(record) {
    const clean = Object.assign({}, record || {});
    delete clean.catalogProduct;
    return clean;
  }

  function titleFromFile(name) {
    return String(name || "Imported Catalog")
      .replace(/\.[a-z0-9]+$/i, "")
      .replace(/[-_]+/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/\b\w/g, function (match) { return match.toUpperCase(); });
  }

  function inferManufacturer(name) {
    const normalized = WWUtils.normalizeText(name);
    const makers = (WaterWorksData.manufacturers || []).concat(priorityManufacturers.map(function (maker) {
      return { id: WWUtils.slug(maker), name: maker };
    }));
    return makers.find(function (maker) {
      const makerName = WWUtils.normalizeText(maker.name);
      return normalized.indexOf(makerName) !== -1 || normalized.indexOf(makerName.replace(/\s+/g, "")) !== -1;
    }) || { id: "unassigned-manufacturer", name: "Unassigned Manufacturer" };
  }

  function inferCategory(name) {
    const normalized = WWUtils.normalizeText(name);
    return categoryTerms.find(function (category) {
      return normalized.indexOf(WWUtils.normalizeText(category)) !== -1;
    }) || "Catalog";
  }

  function inferMaterials(name) {
    const normalized = WWUtils.normalizeText(name);
    return materialTerms.filter(function (material) {
      return normalized.indexOf(WWUtils.normalizeText(material)) !== -1;
    });
  }

  function inferStandards(name) {
    const standards = String(name || "").match(/\b(?:AWWA|ASTM|ANSI|AASHTO|NSF|UL|FM)\s?[A-Z]?\d{2,5}\b/gi);
    return WWUtils.unique(standards || []);
  }

  function relatedProductsFor(maker, category) {
    return (WaterWorksData.products || []).filter(function (product) {
      return WWUtils.normalizeText(product.manufacturer) === WWUtils.normalizeText(maker.name) ||
        product.manufacturerId === maker.id ||
        product.category === category;
    }).slice(0, 10).map(function (product) { return product.id; });
  }

  function createManifest(fileLike) {
    const title = titleFromFile(fileLike.name);
    const maker = inferManufacturer(fileLike.name);
    const category = inferCategory(fileLike.name);
    const relatedProductIds = relatedProductsFor(maker, category);
    const extension = String(fileLike.name || "").split(".").pop().toLowerCase();
    const catalogId = WWUtils.slug([maker.name, title, extension].join("-"));
    const keywords = WWUtils.unique(WWUtils.tokenize([title, maker.name, category, extension].join(" ")).concat(inferMaterials(title).map(WWUtils.normalizeText)));
    return {
      title: title,
      manufacturer: maker.name,
      manufacturerId: maker.id,
      catalogId: catalogId,
      category: category,
      version: "Pipeline import " + new Date().getFullYear(),
      materials: inferMaterials(title),
      standards: inferStandards(title),
      certifications: [],
      documentTypes: documentTypesFor(title, extension),
      relatedProductIds: relatedProductIds,
      extractedProductRecords: [],
      relationships: relatedProductIds.map(function (productId) {
        return { id: catalogId + "-" + productId, sourceId: catalogId, targetId: productId, type: "catalog-linked-product" };
      }),
      searchKeywords: keywords,
      aliases: aliasTerms(title, maker.name, category),
      aiMetadata: {
        retrievable: true,
        parserRequired: true,
        parserContract: "WaterWorksParserAdapter.v1",
        confidenceScore: relatedProductIds.length ? 76 : 58,
        knowledgeScore: relatedProductIds.length ? 82 : 62
      },
      searchableText: [title, maker.name, category, keywords.join(" ")].join(" ")
    };
  }

  function documentTypesFor(title, extension) {
    const normalized = WWUtils.normalizeText(title);
    const types = [];
    if (normalized.indexOf("spec") !== -1) types.push("Specification Sheet");
    if (normalized.indexOf("install") !== -1 || normalized.indexOf("manual") !== -1 || normalized.indexOf("guide") !== -1) types.push("Installation Guide");
    if (extension === "pdf" || normalized.indexOf("catalog") !== -1) types.push("Catalog");
    if (!types.length) types.push("Technical Document");
    return WWUtils.unique(types);
  }

  function aliasTerms(title, manufacturer, category) {
    const tokens = WWUtils.tokenize(title);
    return WWUtils.unique([
      title,
      manufacturer + " " + category,
      tokens.slice(0, 3).join(" "),
      tokens.filter(function (token) { return /\d/.test(token); }).join(" ")
    ].filter(Boolean));
  }

  function duplicateCandidates(manifest, upload) {
    const db = ensureDatabase();
    const catalogMatches = db.global.catalogs.filter(function (catalog) {
      return WWUtils.normalizeText(catalog.title) === WWUtils.normalizeText(manifest.title) ||
        WWUtils.normalizeText([catalog.manufacturer, catalog.title].join(" ")) === WWUtils.normalizeText([manifest.manufacturer, manifest.title].join(" "));
    });
    const importMatches = db.imports.filter(function (item) {
      return item.id !== upload.id && WWUtils.normalizeText(item.name) === WWUtils.normalizeText(upload.name) && Number(item.size) === Number(upload.size);
    });
    return catalogMatches.map(function (catalog) {
      return { type: "catalog", id: catalog.id, title: catalog.title, reason: "Matching catalog title or manufacturer" };
    }).concat(importMatches.map(function (item) {
      return { type: "upload", id: item.id, title: item.name, reason: "Matching file name and size" };
    }));
  }

  function createParserContract(upload, manifest) {
    return {
      id: id("parser-contract", upload.name),
      importId: upload.id,
      adapter: upload.format ? upload.format.parser : "unsupported-parser",
      version: "WaterWorksParserAdapter.v2",
      state: "ready-for-browser-extraction",
      heavyProcessingLocation: "browser-with-future-offline-cloud-fallback",
      browserExtractionDisabled: false,
      sourceEnvelope: {
        name: upload.name,
        extension: upload.extension,
        size: upload.size,
        type: upload.type,
        fingerprint: upload.fingerprint
      },
      expectedOutputs: [
        "searchableText",
        "manufacturer",
        "products",
        "partNumbers",
        "descriptions",
        "dimensions",
        "materials",
        "standards",
        "certifications",
        "tables",
        "images",
        "specSheets",
        "installationGuides",
        "alternatePartNumbers",
        "categories",
        "keywords"
      ],
      manifestPreview: manifest,
      createdAt: now(),
      updatedAt: now()
    };
  }

  function openFileStore() {
    return new Promise(function (resolve, reject) {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB is not available in this browser."));
        return;
      }
      const request = window.indexedDB.open("waterworks-hub-catalog-imports", 1);
      request.onupgradeneeded = function () {
        const db = request.result;
        if (!db.objectStoreNames.contains("files")) db.createObjectStore("files", { keyPath: "id" });
      };
      request.onerror = function () { reject(request.error || new Error("Unable to open import file store.")); };
      request.onsuccess = function () { resolve(request.result); };
    });
  }

  function preserveOriginalFile(upload, file) {
    return openFileStore().then(function (db) {
      return new Promise(function (resolve, reject) {
        const transaction = db.transaction("files", "readwrite");
        transaction.objectStore("files").put({
          id: upload.id,
          name: file.name,
          type: file.type || upload.type,
          size: file.size || 0,
          lastModified: file.lastModified || 0,
          file: file,
          storedAt: now()
        });
        transaction.oncomplete = function () {
          db.close();
          resolve({ mode: "indexeddb-original-object", preserved: true, storedAt: now() });
        };
        transaction.onerror = function () {
          db.close();
          reject(transaction.error || new Error("Unable to preserve original file."));
        };
      });
    });
  }

  function readFileAsText(file) {
    if (file && typeof file.text === "function") return file.text();
    return new Promise(function (resolve, reject) {
      if (!window.FileReader) {
        resolve("");
        return;
      }
      const reader = new FileReader();
      reader.onerror = function () { reject(reader.error || new Error("Unable to read file as text.")); };
      reader.onload = function () { resolve(String(reader.result || "")); };
      reader.readAsText(file);
    });
  }

  function readFileAsArrayBuffer(file) {
    if (file && typeof file.arrayBuffer === "function") return file.arrayBuffer();
    return new Promise(function (resolve, reject) {
      if (!window.FileReader) {
        resolve(new ArrayBuffer(0));
        return;
      }
      const reader = new FileReader();
      reader.onerror = function () { reject(reader.error || new Error("Unable to read file bytes.")); };
      reader.onload = function () { resolve(reader.result || new ArrayBuffer(0)); };
      reader.readAsArrayBuffer(file);
    });
  }

  function decodeBytes(bytes) {
    try {
      return new TextDecoder("windows-1252").decode(bytes);
    } catch (error) {
      try {
        return new TextDecoder("latin1").decode(bytes);
      } catch (fallbackError) {
        let text = "";
        for (let index = 0; index < bytes.length; index += 1) text += String.fromCharCode(bytes[index]);
        return text;
      }
    }
  }

  function stringToBytes(value) {
    const bytesArray = new Uint8Array(value.length);
    for (let index = 0; index < value.length; index += 1) bytesArray[index] = value.charCodeAt(index) & 255;
    return bytesArray;
  }

  function inflatePdfStream(bytesArray) {
    if (!window.DecompressionStream) return Promise.resolve("");
    const formats = ["deflate", "deflate-raw"];
    function attempt(index) {
      if (index >= formats.length) return Promise.resolve("");
      try {
        const stream = new Blob([bytesArray]).stream().pipeThrough(new DecompressionStream(formats[index]));
        return new Response(stream).arrayBuffer()
          .then(function (buffer) { return decodeBytes(new Uint8Array(buffer)); })
          .catch(function () { return attempt(index + 1); });
      } catch (error) {
        return attempt(index + 1);
      }
    }
    return attempt(0);
  }

  function decodePdfLiteral(value) {
    let output = "";
    for (let index = 0; index < value.length; index += 1) {
      const char = value.charAt(index);
      if (char !== "\\") {
        output += char;
        continue;
      }
      const next = value.charAt(index + 1);
      if (next === "n") output += "\n";
      else if (next === "r") output += "\r";
      else if (next === "t") output += "\t";
      else if (next === "b") output += "\b";
      else if (next === "f") output += "\f";
      else if (next === "(" || next === ")" || next === "\\") output += next;
      else if (/[0-7]/.test(next)) {
        const octal = value.slice(index + 1, index + 4).match(/^[0-7]{1,3}/);
        if (octal) {
          output += String.fromCharCode(parseInt(octal[0], 8));
          index += octal[0].length;
          continue;
        }
      } else if (next === "\n" || next === "\r") {
        index += next === "\r" && value.charAt(index + 2) === "\n" ? 2 : 1;
        continue;
      } else {
        output += next;
      }
      index += 1;
    }
    return output;
  }

  function decodePdfHex(value) {
    const hex = value.replace(/\s+/g, "");
    if (!hex || hex.length < 4) return "";
    const bytesArray = [];
    for (let index = 0; index < hex.length; index += 2) bytesArray.push(parseInt(hex.slice(index, index + 2).padEnd(2, "0"), 16));
    if (bytesArray.length > 3 && bytesArray[0] === 254 && bytesArray[1] === 255) {
      let output = "";
      for (let index = 2; index < bytesArray.length - 1; index += 2) output += String.fromCharCode(bytesArray[index] * 256 + bytesArray[index + 1]);
      return output;
    }
    return decodeBytes(new Uint8Array(bytesArray));
  }

  function extractTextFromPdfContent(content) {
    const blocks = content.match(/BT[\s\S]*?ET/g) || [content];
    const text = [];
    blocks.forEach(function (block) {
      const literalPattern = /\((?:\\.|[^\\)]){1,240}\)/g;
      let literal;
      while ((literal = literalPattern.exec(block))) {
        const value = decodePdfLiteral(literal[0].slice(1, -1));
        if (value && /[A-Za-z0-9]/.test(value)) text.push(value);
      }
      const hexPattern = /<([0-9A-Fa-f\s]{4,})>\s*(?:Tj|'|"|TJ)?/g;
      let hex;
      while ((hex = hexPattern.exec(block))) {
        const value = decodePdfHex(hex[1]);
        if (value && /[A-Za-z0-9]/.test(value)) text.push(value);
      }
    });
    return text.join("\n");
  }

  function compactExtractedText(value) {
    return String(value || "")
      .replace(/\u0000/g, "")
      .replace(/[\u0001-\u0008\u000b\u000e-\u001f]/g, " ")
      .replace(/[ \t]+/g, " ")
      .replace(/\s+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function extractPdfCatalog(file, upload) {
    return readFileAsArrayBuffer(file).then(function (buffer) {
      const bytesArray = new Uint8Array(buffer || new ArrayBuffer(0));
      const raw = decodeBytes(bytesArray);
      const pageMatches = raw.match(/\/Type\s*\/Page\b/g);
      const imageMatches = raw.match(/\/Subtype\s*\/Image\b/g);
      const streamPattern = /(<<[\s\S]{0,1800}?>>)\s*stream\r?\n?([\s\S]*?)\r?\n?endstream/g;
      const streamTasks = [];
      let match;
      while ((match = streamPattern.exec(raw))) {
        const dict = match[1] || "";
        const streamBody = match[2] || "";
        if (/\/FlateDecode\b/.test(dict)) {
          streamTasks.push(inflatePdfStream(stringToBytes(streamBody)).then(extractTextFromPdfContent));
        } else {
          streamTasks.push(Promise.resolve(extractTextFromPdfContent(streamBody)));
        }
      }
      return Promise.all(streamTasks).then(function (parts) {
        const metadataText = extractTextFromPdfContent(raw);
        const searchableText = compactExtractedText(parts.concat(metadataText).join("\n"));
        const pageCount = pageMatches ? Math.max(1, pageMatches.length) : 0;
        return analyzeCatalogText(searchableText, upload, {
          sourceType: "PDF",
          pagesRead: pageCount,
          imagesFound: imageMatches ? imageMatches.length : 0,
          bytesRead: bytesArray.length,
          warnings: searchableText ? [] : ["No readable PDF text streams were found. Scanned image catalogs require OCR before products can be created."]
        });
      });
    });
  }

  function extractTextCatalog(file, upload) {
    return readFileAsText(file).then(function (text) {
      return analyzeCatalogText(text, upload, {
        sourceType: String(upload.extension || "").toUpperCase(),
        pagesRead: 1,
        imagesFound: 0,
        bytesRead: file.size || 0,
        warnings: []
      });
    });
  }

  function extractCatalogFile(file, upload) {
    if (upload.extension === "pdf") return extractPdfCatalog(file, upload);
    if (["csv", "json", "xml", "txt"].indexOf(upload.extension) !== -1) return extractTextCatalog(file, upload);
    return readFileAsArrayBuffer(file).then(function (buffer) {
      const text = compactExtractedText(decodeBytes(new Uint8Array(buffer || new ArrayBuffer(0))));
      return analyzeCatalogText(text, upload, {
        sourceType: String(upload.extension || "").toUpperCase(),
        pagesRead: 1,
        imagesFound: 0,
        bytesRead: file.size || 0,
        warnings: ["Spreadsheet text extraction is limited without a future ZIP/XML workbook parser."]
      });
    });
  }

  function pageNumberForLine(lineNumber, totalLines, pagesRead) {
    const pages = Math.max(1, Number(pagesRead || 1));
    if (pages === 1 || !totalLines) return 1;
    return Math.max(1, Math.min(pages, Math.ceil((lineNumber / totalLines) * pages)));
  }

  function standardMatches(value) {
    return WWUtils.unique(String(value || "").match(/\b(?:AWWA|ASTM|ANSI|AASHTO|NSF|UL|FM)\s?[A-Z]?\d{2,5}\b/gi) || []);
  }

  function detectManufacturerFromText(text, fallback) {
    const normalized = WWUtils.normalizeText(text).slice(0, 120000);
    const makers = (WaterWorksData.manufacturers || []).concat(priorityManufacturers.map(function (maker) {
      return { id: WWUtils.slug(maker), name: maker };
    }));
    return makers.find(function (maker) {
      const makerName = WWUtils.normalizeText(maker.name);
      return normalized.indexOf(makerName) !== -1 || normalized.indexOf(makerName.replace(/\s+/g, "")) !== -1;
    }) || fallback;
  }

  function productLineScore(line) {
    const normalized = WWUtils.normalizeText(line);
    if (!normalized || normalized.length < 5 || normalized.length > 220) return 0;
    if (nonProductTerms.some(function (term) { return normalized.indexOf(term) !== -1; })) return 0;
    let score = 0;
    productKeywords.forEach(function (keyword) {
      if (normalized.indexOf(keyword) !== -1) score += 18;
    });
    if (/\b\d{1,2}\s*(?:in|inch|")\b/i.test(line) || /\b\d{1,2}\s*[xX]\s*\d{1,2}\b/.test(line)) score += 18;
    if (/\b[A-Z]{1,8}[- ]?[A-Z0-9]{2,}(?:[-\/][A-Z0-9]+){0,4}\b/.test(line)) score += 16;
    if (standardMatches(line).length) score += 6;
    if (/\b(?:MJ|M\.J\.|FLG|PE|DI|PVC|HDPE|C900|C153|C110)\b/i.test(line)) score += 10;
    return score;
  }

  function partNumberFromLine(line) {
    const blocked = /^(AWWA|ASTM|ANSI|AASHTO|NSF|UL|FM|PDF|PAGE|CATALOG|CLASS|DR|C|MJ|DI|PVC|HDPE)$/i;
    const candidates = String(line || "").match(/\b[A-Z]{1,8}[- ]?[A-Z0-9]{2,}(?:[-\/][A-Z0-9]+){0,4}\b/g) || [];
    return candidates.find(function (candidate) {
      const clean = candidate.replace(/\s+/g, "-");
      return !blocked.test(clean) && !/^C\d{3,4}$/i.test(clean) && /\d/.test(clean);
    }) || "";
  }

  function sizesFromLine(line) {
    const matches = String(line || "").match(/\b\d{1,2}(?:\s*-\s*\d\/\d)?\s*(?:in|inch|")?(?:\s*(?:x|by|X)\s*\d{1,2}(?:\s*-\s*\d\/\d)?\s*(?:in|inch|")?)?\b/g) || [];
    return WWUtils.unique(matches.map(function (item) {
      return item.replace(/"/g, " in").replace(/\binch\b/ig, "in").replace(/\s+/g, " ").trim();
    }).filter(function (item) {
      return /\d/.test(item) && item.length <= 28;
    })).slice(0, 8);
  }

  function materialFromText(value, fallback) {
    const normalized = WWUtils.normalizeText(value);
    return materialTerms.find(function (material) {
      return normalized.indexOf(WWUtils.normalizeText(material)) !== -1;
    }) || fallback || "";
  }

  function categoryFromText(value, fallback) {
    const normalized = WWUtils.normalizeText(value);
    if (/(tee|bend|elbow|reducer|coupling|sleeve|cap|plug|cross|adapter|flange|gland|restraint|fitting)/.test(normalized)) return "Fittings";
    if (/valve|gate|butterfly/.test(normalized)) return "Valves";
    if (/hydrant/.test(normalized)) return "Hydrants";
    if (/storm|drain|basin|culvert/.test(normalized)) return "Storm";
    if (/sewer|sanitary/.test(normalized)) return "Sewer";
    if (/meter/.test(normalized)) return "Meters";
    if (/clamp|repair/.test(normalized)) return "Repair";
    if (/tool|wrench|saw/.test(normalized)) return "Tools";
    if (/wire|box|gasket|suppl/.test(normalized)) return "Supplies";
    if (/pipe|tube/.test(normalized)) return "Pipe";
    return fallback || "Products";
  }

  function familyFromLine(line) {
    const normalized = WWUtils.normalizeText(line);
    const families = [
      ["mechanical joint reducing tee", /mechanical joint.*reducing.*tee|mj.*reducing.*tee|reducing.*tee/],
      ["mechanical joint tee", /mechanical joint.*tee|mj.*tee|\btee\b/],
      ["mechanical joint bend", /mechanical joint.*bend|mj.*bend|\bbend\b|elbow/],
      ["mechanical joint sleeve", /mechanical joint.*sleeve|mj.*sleeve|\bsleeve\b/],
      ["mechanical joint cap", /mechanical joint.*cap|mj.*cap|\bcap\b|plug/],
      ["mechanical joint cross", /mechanical joint.*cross|mj.*cross|\bcross\b/],
      ["reducer", /reducer/],
      ["coupling", /coupling/],
      ["flange adapter", /flange.*adapter/],
      ["gate valve", /gate valve/],
      ["butterfly valve", /butterfly valve/],
      ["fire hydrant", /hydrant/],
      ["pipe", /pipe/],
      ["service saddle", /saddle/],
      ["repair clamp", /repair.*clamp|clamp/],
      ["valve box", /valve.*box/],
      ["meter box", /meter.*box/]
    ];
    const match = families.find(function (entry) { return entry[1].test(normalized); });
    const value = match ? match[0] : String(line || "").slice(0, 64);
    return value.replace(/\b\w/g, function (letter) { return letter.toUpperCase(); });
  }

  function pressureFromLine(line) {
    const match = String(line || "").match(/\b(?:Class\s*\d{2,3}[A-Z]?|C\d{3}|DR\s?\d+|PN\s?\d+|\d{2,4}\s?psi)\b/i);
    return match ? match[0].replace(/\s+/g, " ") : "";
  }

  function productFromLine(lineRecord, context, manifest, index) {
    const line = lineRecord.text;
    const contextText = [context.previous, line, context.next].filter(Boolean).join(" ");
    const family = familyFromLine(contextText);
    const partNumber = partNumberFromLine(line) || partNumberFromLine(contextText);
    const sizes = sizesFromLine(contextText);
    const category = categoryFromText(contextText, manifest.category);
    const material = materialFromText(contextText, manifest.materials[0] || "");
    const pressure = pressureFromLine(contextText);
    const standards = WWUtils.unique(standardMatches(contextText).concat(manifest.standards || []));
    const nameParts = [];
    if (sizes.length) nameParts.push(sizes[0]);
    nameParts.push(family);
    const sourceKey = partNumber || [family, sizes.join("x"), lineRecord.page || index].join("-");
    return {
      id: WWUtils.slug(["imported", manifest.manufacturer, manifest.catalogId, sourceKey].join("-")),
      sku: partNumber,
      partNumber: partNumber,
      name: nameParts.join(" ").trim(),
      description: compactExtractedText(contextText).slice(0, 280),
      manufacturer: manifest.manufacturer,
      manufacturerId: manifest.manufacturerId,
      productFamily: family,
      category: category,
      subcategory: family,
      material: material,
      sizes: sizes,
      availableSizes: sizes,
      dimensions: sizes,
      diameter: sizes[0] || "",
      pressureClass: pressure,
      pressureRating: pressure,
      standards: standards,
      specifications: standards,
      catalogPage: lineRecord.page || 1,
      catalogId: manifest.catalogId,
      catalog: manifest.title,
      catalogReference: manifest.title + (lineRecord.page ? " / Page " + lineRecord.page : ""),
      catalogSource: manifest.title,
      sourceImportId: manifest.importId,
      sourceLine: line,
      imageReference: "",
      specificationReference: standards.length ? standards.join(", ") : "",
      related: [],
      compatible: [],
      tags: WWUtils.unique(WWUtils.tokenize([family, category, material, sizes.join(" "), partNumber, standards.join(" ")].join(" "))).slice(0, 24),
      applications: [],
      downloads: ["Catalog PDF"],
      importStatus: "staged",
      reviewStatus: "pending-review",
      futureAiMetadata: {
        aliases: WWUtils.unique([partNumber, family, sizes.join(" "), manifest.manufacturer + " " + family].filter(Boolean)),
        intentTags: [category, family, material].concat(sizes).filter(Boolean),
        confidence: 0.72
      }
    };
  }

  function dedupeProducts(products) {
    const seen = {};
    return products.filter(function (product) {
      const key = WWUtils.slug([product.manufacturer, product.partNumber || product.name, product.catalogPage].join("-"));
      if (seen[key]) return false;
      seen[key] = true;
      return true;
    });
  }

  function analyzeCatalogText(text, upload, source) {
    const manifest = upload.manifest;
    manifest.importId = upload.id;
    const cleanText = compactExtractedText(text);
    const detectedMaker = detectManufacturerFromText(cleanText || upload.name, { id: manifest.manufacturerId, name: manifest.manufacturer });
    manifest.manufacturer = detectedMaker.name;
    manifest.manufacturerId = detectedMaker.id || WWUtils.slug(detectedMaker.name);
    const rawLines = cleanText.replace(/\.\s{2,}/g, ".\n").split(/\r?\n/).map(function (line) {
      return line.replace(/[|,;\t]+/g, " ").replace(/\s+/g, " ").trim();
    }).filter(Boolean);
    const pagesRead = source.pagesRead || 1;
    const lineRecords = rawLines.map(function (line, index) {
      return { text: line, index: index, page: pageNumberForLine(index + 1, rawLines.length, pagesRead), score: productLineScore(line) };
    });
    const combinedRecords = [];
    for (let index = 0; index < rawLines.length; index += 1) {
      const joined = rawLines.slice(index, index + 6).join(" ").trim();
      const score = productLineScore(joined);
      if (score >= 34) combinedRecords.push({
        text: joined,
        index: index,
        page: pageNumberForLine(index + 1, rawLines.length, pagesRead),
        score: score
      });
    }
    const candidateRecords = lineRecords.concat(combinedRecords).sort(function (a, b) {
      return b.score - a.score || a.index - b.index;
    });
    const tableRows = lineRecords.filter(function (record) {
      return record.score >= 38 || (/\d/.test(record.text) && productKeywords.some(function (keyword) { return WWUtils.normalizeText(record.text).indexOf(keyword) !== -1; }));
    });
    const productLines = candidateRecords.filter(function (record) { return record.score >= 34; });
    const products = dedupeProducts(productLines.map(function (record, index) {
      return productFromLine(record, {
        previous: rawLines[Math.max(0, record.index - 1)] || "",
        next: rawLines[record.index + 1] || ""
      }, manifest, index);
    })).slice(0, 2500);
    const standards = WWUtils.unique(standardMatches(cleanText).concat.apply([], products.map(function (product) { return product.standards || []; })));
    const categories = WWUtils.unique(products.map(function (product) { return product.category; }).filter(Boolean));
    const materials = WWUtils.unique(products.map(function (product) { return product.material; }).filter(Boolean));
    const partNumbers = WWUtils.unique(products.map(function (product) { return product.partNumber; }).filter(Boolean));
    const keywords = WWUtils.unique(WWUtils.tokenize([
      manifest.title,
      manifest.manufacturer,
      categories.join(" "),
      materials.join(" "),
      partNumbers.slice(0, 150).join(" "),
      products.slice(0, 150).map(function (product) { return product.name; }).join(" ")
    ].join(" "))).slice(0, 700);
    return {
      importId: upload.id,
      sourceType: source.sourceType,
      textExtracted: cleanText,
      textLength: cleanText.length,
      pagesRead: pagesRead,
      linesRead: rawLines.length,
      tablesFound: tableRows.length ? Math.max(1, Math.ceil(tableRows.length / 12)) : 0,
      tableRows: tableRows.slice(0, 120).map(function (record) { return { page: record.page, text: record.text }; }),
      imagesFound: source.imagesFound || 0,
      specificationsFound: standards.length,
      manufacturer: manifest.manufacturer,
      manufacturerId: manifest.manufacturerId,
      categories: categories.length ? categories : [manifest.category],
      materials: materials,
      standards: standards,
      partNumbers: partNumbers,
      products: products,
      keywords: keywords,
      warnings: records(source.warnings).concat(products.length ? [] : ["No product records met the extraction confidence threshold."]),
      importTimeMs: 0,
      completedAt: now()
    };
  }

  function updateManifestFromExtraction(upload, extraction) {
    const manifest = upload.manifest;
    manifest.importId = upload.id;
    manifest.manufacturer = extraction.manufacturer || manifest.manufacturer;
    manifest.manufacturerId = extraction.manufacturerId || manifest.manufacturerId;
    manifest.category = extraction.categories[0] || manifest.category;
    manifest.materials = WWUtils.unique(records(manifest.materials).concat(extraction.materials || []));
    manifest.standards = WWUtils.unique(records(manifest.standards).concat(extraction.standards || []));
    manifest.pageCount = extraction.pagesRead;
    manifest.tablesFound = extraction.tablesFound;
    manifest.imagesFound = extraction.imagesFound;
    manifest.specificationsFound = extraction.specificationsFound;
    manifest.relatedProductIds = extraction.products.map(function (product) { return product.id; });
    manifest.extractedProductRecords = extraction.products;
    manifest.relationships = extraction.products.map(function (product) {
      return { id: manifest.catalogId + "-" + product.id, sourceId: manifest.catalogId, targetId: product.id, type: "catalog-extracted-product" };
    });
    manifest.searchKeywords = WWUtils.unique(records(manifest.searchKeywords).concat(extraction.keywords || []).concat(extraction.partNumbers || []));
    manifest.aliases = WWUtils.unique(records(manifest.aliases).concat(extraction.products.slice(0, 80).map(function (product) { return product.name; })));
    manifest.searchableText = compactExtractedText([manifest.searchableText, extraction.textExtracted.slice(0, 150000)].join("\n"));
    manifest.aiMetadata = Object.assign({}, manifest.aiMetadata, {
      parserRequired: false,
      parserContract: "WaterWorksParserAdapter.v2",
      productsCreated: extraction.products.length,
      pagesRead: extraction.pagesRead,
      tablesFound: extraction.tablesFound,
      imagesFound: extraction.imagesFound,
      confidenceScore: extraction.products.length ? Math.min(96, 68 + Math.min(24, Math.floor(extraction.products.length / 4))) : 0,
      knowledgeScore: extraction.products.length ? Math.min(98, 72 + Math.min(22, Math.floor(extraction.products.length / 5))) : 0
    });
  }

  function publishExtractedProducts(upload, status) {
    const db = ensureDatabase();
    const products = records(upload.manifest && upload.manifest.extractedProductRecords);
    products.forEach(function (product, index) {
      const normalized = WWModels.normalizeProduct({}, stripRuntimeLinks(Object.assign({}, product, {
        importStatus: status || "staged",
        reviewStatus: status === "approved" ? "approved" : "pending-review"
      })), db.global.products.length + index);
      delete normalized.catalogProduct;
      normalized.knowledgeScore = knowledgeScore(normalized);
      normalized.confidenceScore = confidenceScore(normalized);
      mergeById(db.global.products, normalized);
      mergeById(db.global.categories, { id: WWUtils.slug(normalized.category), name: normalized.category, productIds: [normalized.id], productCount: 1 }, function (existing, incoming) {
        const productIds = WWUtils.unique(records(existing.productIds).concat(incoming.productIds));
        return Object.assign({}, existing, incoming, { productIds: productIds, productCount: productIds.length });
      });
      records(normalized.specifications || normalized.standards).forEach(function (standard) {
        mergeById(db.global.specifications, { id: WWUtils.slug(standard), name: standard, sourceProductId: normalized.id, sourceCatalogId: normalized.catalogId });
      });
      records(normalized.tags).forEach(function (tag) {
        mergeById(db.global.aliases, { id: WWUtils.slug([normalized.id, tag].join("-")), alias: tag, sourceId: normalized.id });
      });
      mergeById(db.global.aiMetadata, {
        id: normalized.id,
        sourceType: "product",
        aliases: (normalized.futureAiMetadata && normalized.futureAiMetadata.aliases) || normalized.tags || [],
        intentTags: (normalized.futureAiMetadata && normalized.futureAiMetadata.intentTags) || [],
        knowledgeScore: normalized.knowledgeScore,
        confidenceScore: normalized.confidenceScore
      });
    });
    return products.length;
  }

  function importSummaryFromUpload(upload) {
    const extraction = upload.extraction || {};
    return {
      manufacturer: upload.manifest.manufacturer,
      catalogName: upload.manifest.title,
      pagesRead: extraction.pagesRead || upload.manifest.pageCount || 0,
      productsCreated: records(upload.manifest.extractedProductRecords).length,
      imagesFound: extraction.imagesFound || upload.manifest.imagesFound || 0,
      tablesFound: extraction.tablesFound || upload.manifest.tablesFound || 0,
      specificationsFound: extraction.specificationsFound || upload.manifest.specificationsFound || 0,
      warnings: extraction.warnings || [],
      importTime: upload.extractionStartedAt && upload.extractionCompletedAt ? Math.max(1, Math.round((new Date(upload.extractionCompletedAt) - new Date(upload.extractionStartedAt)) / 1000)) + " sec" : "Recorded"
    };
  }

  function beginExtraction(importId, file) {
    const db = ensureDatabase();
    const upload = db.imports.find(function (item) { return item.id === importId; });
    if (!upload || !upload.supported) return;
    upload.extractionStatus = "preserving-original";
    upload.extractionStartedAt = now();
    preserveOriginalFile(upload, file)
      .then(function (record) {
        upload.originalFile = Object.assign({}, upload.originalFile, record);
        addLog(upload.id, "success", "Original file preserved in browser import storage.");
      })
      .catch(function (error) {
        upload.originalFile = Object.assign({}, upload.originalFile, { preserved: false, mode: "metadata-only", warning: error.message });
        upload.skippedFiles = records(upload.skippedFiles).concat({ name: upload.name, reason: "Original binary could not be stored locally: " + error.message });
        addLog(upload.id, "warning", "Original file storage warning: " + error.message);
      })
      .then(function () {
        upload.extractionStatus = "processing";
        upload.externalProcessor.state = "browser-extracting";
        addLog(upload.id, "info", "Reading catalog text, tables, image references, and product candidates.");
        save();
        return extractCatalogFile(file, upload);
      })
      .then(function (extraction) {
        upload.extractionCompletedAt = now();
        extraction.importTimeMs = Math.max(1, new Date(upload.extractionCompletedAt) - new Date(upload.extractionStartedAt));
        upload.extraction = extraction;
        updateManifestFromExtraction(upload, extraction);
        upload.importSummary = importSummaryFromUpload(upload);
        if (!records(upload.manifest.extractedProductRecords).length) {
          upload.extractionStatus = "failed";
          failUpload(upload, "No product records were created from " + upload.name + ".", "Upload a searchable manufacturer catalog or run OCR on scanned image PDFs before retrying.");
          save();
          return;
        }
        upload.extractionStatus = "completed";
        upload.externalProcessor.state = "extraction-complete";
        addLog(upload.id, "success", "Extraction created " + records(upload.manifest.extractedProductRecords).length + " product records from actual catalog text.");
        save();
        scheduleAdvance(upload.id, 60);
      })
      .catch(function (error) {
        upload.extractionStatus = "failed";
        failUpload(upload, "Catalog extraction failed: " + error.message, "Confirm the file is readable and retry. Scanned PDFs require OCR text before product creation.");
        save();
      });
  }

  function updateUpload(idValue, patch) {
    const db = ensureDatabase();
    const upload = db.imports.find(function (item) { return item.id === idValue; });
    if (!upload) return null;
    Object.assign(upload, patch, { updatedAt: now() });
    return upload;
  }

  function setPipelineState(upload, step, message) {
    upload.pipelineStep = step.key;
    upload.status = step.key;
    upload.stage = step.label;
    upload.progress = step.progress;
    upload.processingHistory = records(upload.processingHistory).concat({
      step: step.key,
      label: step.label,
      message: message || step.detail,
      createdAt: now()
    }).slice(-40);
    addLog(upload.id, "info", step.label + ": " + (message || step.detail));
  }

  function failUpload(upload, reason, possibleFix) {
    upload.status = "failed";
    upload.stage = "Failed";
    upload.progress = 100;
    upload.error = {
      reason: reason,
      possibleFix: possibleFix || "Confirm the file format and retry the import.",
      createdAt: now()
    };
    upload.processingHistory = records(upload.processingHistory).concat({
      step: "failed",
      label: "Failed",
      message: reason,
      createdAt: now()
    });
    addLog(upload.id, "error", reason);
  }

  function createReviewRecord(upload) {
    const manifest = upload.manifest;
    const duplicates = duplicateCandidates(manifest, upload);
    return {
      id: id("review", upload.name),
      importId: upload.id,
      title: manifest.title,
      manufacturer: manifest.manufacturer,
      status: duplicates.length ? "duplicate-review" : "ready-for-review",
      confidence: manifest.aiMetadata.confidenceScore,
      knowledgeScore: manifest.aiMetadata.knowledgeScore,
      scope: "global-public-knowledge",
      duplicateCandidates: duplicates,
      conflictSummary: duplicates.length ? duplicates.length + " possible duplicate records found" : "No duplicates detected",
      createdAt: now(),
      updatedAt: now(),
      detections: {
        categories: [manifest.category].concat((upload.extraction && upload.extraction.categories) || []),
        materials: manifest.materials,
        standards: manifest.standards,
        products: manifest.relatedProductIds,
        partNumbers: (upload.extraction && upload.extraction.partNumbers) || [],
        tables: (upload.extraction && upload.extraction.tableRows) || [],
        images: (upload.extraction && upload.extraction.imagesFound) || 0,
        parserRequired: false
      },
      proposed: {
        catalog: catalogRecordFromUpload(upload),
        products: manifest.extractedProductRecords || [],
        documents: documentRecordsFromUpload(upload),
        relationships: manifest.relationships
      },
      summary: upload.importSummary || importSummaryFromUpload(upload)
    };
  }

  function catalogRecordFromUpload(upload) {
    const manifest = upload.manifest;
    return {
      id: manifest.catalogId,
      title: manifest.title,
      manufacturer: manifest.manufacturer,
      manufacturerId: manifest.manufacturerId,
      category: manifest.category,
      version: manifest.version,
      status: "Pipeline Completed",
      processingStatus: "Products extracted",
      uploadDate: upload.createdAt,
      indexedProducts: manifest.relatedProductIds.length,
      linkedProductIds: manifest.relatedProductIds,
      indexedDocuments: manifest.documentTypes.length,
      fileSize: upload.size,
      fileSizeLabel: bytes(upload.size),
      lastUpdated: displayDate(upload.updatedAt || upload.createdAt),
      pageCount: manifest.pageCount || (upload.extraction && upload.extraction.pagesRead) || 0,
      productCount: manifest.relatedProductIds.length,
      ocrStatus: "Text extracted",
      tablesFound: manifest.tablesFound || 0,
      imagesFound: manifest.imagesFound || 0,
      specificationsFound: manifest.specificationsFound || 0,
      searchableText: manifest.searchableText,
      searchKeywords: manifest.searchKeywords,
      aliases: manifest.aliases,
      aiMetadata: manifest.aiMetadata,
      versionHistory: [{
        version: manifest.version,
        date: displayDate(upload.createdAt),
        note: "Alpha 0.8 extraction created searchable catalog products"
      }]
    };
  }

  function documentRecordsFromUpload(upload) {
    const manifest = upload.manifest;
    return manifest.documentTypes.map(function (typeName, index) {
      return {
        id: WWUtils.slug([manifest.manufacturer, manifest.title, typeName, index].join("-")),
        title: manifest.title + " - " + typeName,
        manufacturer: manifest.manufacturer,
        manufacturerId: manifest.manufacturerId,
        type: typeName,
        category: manifest.category,
        catalogId: manifest.catalogId,
        standards: manifest.standards,
        certifications: manifest.certifications,
        keywords: manifest.searchKeywords,
        aliases: manifest.aliases,
        status: "Pipeline Completed",
        parserRequired: false,
        searchableText: manifest.searchableText,
        fileName: upload.name,
        uploadedAt: upload.createdAt,
        pagesRead: manifest.pageCount || 0,
        productsCreated: records(manifest.extractedProductRecords).length,
        knowledgeScore: manifest.aiMetadata.knowledgeScore,
        confidenceScore: manifest.aiMetadata.confidenceScore
      };
    });
  }

  function addReviewIfNeeded(upload) {
    const db = ensureDatabase();
    if (upload.reviewId) return;
    const review = createReviewRecord(upload);
    db.reviewQueue.unshift(review);
    upload.reviewId = review.id;
    if (review.duplicateCandidates.length) {
      db.conflicts.unshift({
        id: id("conflict", review.title),
        reviewId: review.id,
        importId: upload.id,
        title: review.title,
        duplicateCandidates: review.duplicateCandidates,
        status: "pending-resolution",
        createdAt: now()
      });
    }
    addLog(upload.id, "success", "Pipeline completed. Review record created for administrator approval.");
  }

  function advancePipeline(importId) {
    const db = ensureDatabase();
    const upload = db.imports.find(function (item) { return item.id === importId; });
    if (!upload || upload.status === "completed" || upload.status === "failed" || upload.status === "canceled" || upload.status === "paused") return;
    const currentIndex = Math.max(-1, pipelineSteps.findIndex(function (step) { return step.key === upload.pipelineStep; }));
    const nextStep = pipelineSteps[currentIndex + 1];
    if (!nextStep) return;
    if (!upload.supported) {
      failUpload(upload, "Unsupported file format: ." + upload.extension, "Upload PDF, CSV, XLSX, JSON, XML, or TXT.");
      save();
      return;
    }
    setPipelineState(upload, nextStep);
    if (nextStep.key === "ready-processing") {
      upload.externalProcessor.state = "ready-for-browser-extraction";
      upload.externalProcessor.note = "Alpha 0.8 reads searchable catalog text and creates product candidates before completion.";
    }
    if (nextStep.key === "processing") {
      if (upload.extractionStatus !== "completed") {
        upload.externalProcessor.state = upload.extractionStatus || "waiting-for-extraction";
        upload.stage = "Processing - extracting catalog products";
        addLog(upload.id, "info", "Waiting for catalog extraction to create product records.");
        save();
        scheduleAdvance(importId, 280);
        return;
      }
      if (!records(upload.manifest && upload.manifest.extractedProductRecords).length) {
        failUpload(upload, "Processing stopped because no usable product records were extracted.", "Use a searchable catalog PDF, CSV, JSON, XML, or TXT file. Scanned PDFs require OCR before import.");
        save();
        return;
      }
      upload.externalProcessor.state = "products-extracted";
    }
    if (nextStep.key === "database-updated") {
      mergeById(db.global.catalogs, Object.assign({}, catalogRecordFromUpload(upload), { status: "Staged" }));
      const productCount = publishExtractedProducts(upload, "staged");
      documentRecordsFromUpload(upload).forEach(function (doc) {
        mergeById(db.global.documents, Object.assign({}, doc, { status: "Staged" }));
      });
      addLog(upload.id, "success", "Staged " + productCount + " extracted products in the Products database.");
    }
    if (nextStep.key === "knowledge-updated") {
      upload.externalProcessor.state = "knowledge-index-updated";
      rebuildSearch();
    }
    if (nextStep.key === "completed") {
      upload.externalProcessor.state = "completed-with-products";
      upload.importSummary = importSummaryFromUpload(upload);
      addReviewIfNeeded(upload);
    }
    save();
    if (nextStep.key !== "completed") scheduleAdvance(importId, 180 + currentIndex * 35);
  }

  function scheduleAdvance(importId, delay) {
    window.clearTimeout(activeTimers[importId]);
    activeTimers[importId] = window.setTimeout(function () {
      advancePipeline(importId);
    }, delay || 160);
  }

  function fingerprintFor(file) {
    return WWUtils.slug([file.name, file.size || 0, file.type || "file", file.lastModified || "0"].join("-"));
  }

  function createUpload(file) {
    const format = formatOf(file.name);
    const extension = String(file.name || "").split(".").pop().toLowerCase();
    const fileLike = {
      name: file.name,
      extension: extension,
      size: file.size || 0,
      type: file.type || (format ? format.label : "Unknown"),
      lastModified: file.lastModified || 0
    };
    const manifest = createManifest(fileLike);
    const upload = {
      id: id("import", file.name),
      name: file.name,
      extension: extension,
      size: fileLike.size,
      sizeLabel: bytes(fileLike.size),
      type: fileLike.type,
      supported: Boolean(format),
      format: format,
      fingerprint: fingerprintFor(file),
      status: format ? "uploading" : "failed",
      stage: format ? "Uploading" : "Failed",
      progress: format ? 1 : 100,
      pipelineStep: "",
      createdAt: now(),
      updatedAt: now(),
      organizationId: ACTIVE_ORG_ID,
      visibility: "global-public-pending-review",
      originalFile: {
        preserved: true,
        mode: "pending-indexeddb-preservation",
        name: file.name,
        size: fileLike.size,
        type: fileLike.type,
        note: "Alpha 0.8 preserves the original file when browser storage is available and extracts searchable catalog data."
      },
      manifest: manifest,
      externalProcessor: createParserContract({
        id: "pending",
        name: file.name,
        extension: extension,
        size: fileLike.size,
        type: fileLike.type,
        fingerprint: fingerprintFor(file),
        format: format
      }, manifest),
      skippedFiles: [],
      extractionStatus: format ? "queued" : "failed",
      extraction: null,
      importSummary: null,
      processingHistory: []
    };
    upload.externalProcessor.importId = upload.id;
    if (!format) {
      failUpload(upload, "Unsupported file format: ." + extension, "Use PDF, CSV, XLSX, JSON, XML, or TXT.");
      upload.skippedFiles.push({ name: file.name, reason: "Unsupported format" });
    }
    return upload;
  }

  function queueFiles(fileList) {
    const db = ensureDatabase();
    const files = Array.prototype.slice.call(fileList || []);
    const jobs = files.map(function (file) {
      const upload = createUpload(file);
      db.imports.unshift(upload);
      db.parserContracts.unshift(upload.externalProcessor);
      addLog(upload.id, upload.supported ? "info" : "error", upload.supported ? "Catalog import queued for extraction: " + file.name + "." : "Skipped unsupported file " + file.name + ".");
      if (upload.supported) {
        beginExtraction(upload.id, file);
        scheduleAdvance(upload.id, 80);
      }
      return upload;
    });
    save();
    return jobs;
  }

  function cancelImport(importId) {
    const upload = updateUpload(importId, { status: "canceled", stage: "Canceled", canceledAt: now() });
    if (!upload) return null;
    window.clearTimeout(activeTimers[importId]);
    upload.processingHistory = records(upload.processingHistory).concat({ step: "canceled", label: "Canceled", message: "Import canceled by user.", createdAt: now() });
    addLog(importId, "warning", "Import canceled.");
    save();
    return upload;
  }

  function resumeImport(importId) {
    const upload = updateUpload(importId, { status: "queued", stage: "Queued", canceledAt: "", error: null });
    if (!upload) return null;
    addLog(importId, "info", "Import resumed.");
    save();
    scheduleAdvance(importId, 120);
    return upload;
  }

  function retryImport(importId) {
    const existing = ensureDatabase().imports.find(function (item) { return item.id === importId; });
    if (existing && existing.extractionStatus === "failed" && !records(existing.manifest && existing.manifest.extractedProductRecords).length) {
      existing.error = {
        reason: "Retry requires a replacement file because the last extraction produced no products.",
        possibleFix: "Use Replace to upload a searchable catalog PDF or OCR the scanned PDF first.",
        createdAt: now()
      };
      addLog(importId, "warning", "Retry blocked until a replacement file is provided.");
      save();
      return existing;
    }
    const upload = updateUpload(importId, { status: "queued", stage: "Queued", progress: 12, error: null, pipelineStep: "queued" });
    if (!upload) return null;
    upload.processingHistory = records(upload.processingHistory).concat({ step: "retry", label: "Retry", message: "Retry requested.", createdAt: now() });
    addLog(importId, "info", "Retry requested.");
    save();
    scheduleAdvance(importId, 120);
    return upload;
  }

  function deleteImport(importId) {
    const db = ensureDatabase();
    window.clearTimeout(activeTimers[importId]);
    db.imports = db.imports.filter(function (item) { return item.id !== importId; });
    db.reviewQueue = db.reviewQueue.filter(function (item) { return item.importId !== importId; });
    db.conflicts = db.conflicts.filter(function (item) { return item.importId !== importId; });
    db.parserContracts = db.parserContracts.filter(function (item) { return item.importId !== importId; });
    addLog(importId, "warning", "Import removed from queue.");
    save();
  }

  function replaceVersion(importId) {
    const upload = updateUpload(importId, { status: "waiting-replacement", stage: "Waiting for replacement file", replacementRequestedAt: now() });
    if (!upload) return null;
    window.clearTimeout(activeTimers[importId]);
    addLog(importId, "info", "Version replacement requested.");
    save();
    return upload;
  }

  function finishImport(importId) {
    const upload = updateUpload(importId, { status: "finished", stage: "Finished", finishedAt: now() });
    if (!upload) return null;
    addLog(importId, "success", "Import summary finished by user.");
    save();
    return upload;
  }

  function approveReview(reviewId) {
    const db = ensureDatabase();
    const review = db.reviewQueue.find(function (item) { return item.id === reviewId; });
    if (!review) return null;
    const manufacturer = {
      id: WWUtils.slug(review.manufacturer),
      name: review.manufacturer,
      status: "Global shared",
      focus: records(review.detections.categories).join(", ") || "Catalog import",
      region: "North America",
      productCount: records(review.detections.products).length,
      catalogCount: 1,
      description: "Approved manufacturer knowledge record governed by the WaterWorks Hub Knowledge Pipeline."
    };
    mergeById(db.global.manufacturers, manufacturer);
    mergeById(db.global.catalogs, Object.assign({}, review.proposed.catalog, {
      status: "Approved",
      processingStatus: "Published",
      lastUpdated: displayDate(now())
    }), function (existing, incoming) {
      return Object.assign({}, existing, incoming, {
        versionHistory: records(existing.versionHistory).concat(incoming.versionHistory || [])
      });
    });
    records(review.proposed.products).forEach(function (product) {
      const approved = Object.assign({}, product, { importStatus: "approved", reviewStatus: "approved" });
      mergeById(db.global.products, WWModels.normalizeProduct({}, stripRuntimeLinks(approved), db.global.products.length));
    });
    publishExtractedProducts({ manifest: Object.assign({}, review.proposed.catalog, { extractedProductRecords: review.proposed.products }) }, "approved");
    records(review.proposed.documents).forEach(function (documentRecord) {
      mergeById(db.global.documents, Object.assign({}, documentRecord, { status: "Approved" }));
      if (documentRecord.type === "Specification Sheet") mergeById(db.global.specSheets, Object.assign({}, documentRecord, { status: "Approved" }));
      if (documentRecord.type === "Installation Guide") mergeById(db.global.installationGuides, Object.assign({}, documentRecord, { status: "Approved" }));
    });
    records(review.proposed.relationships).forEach(function (relationship) {
      mergeById(db.global.relationships, relationship);
    });
    records(review.proposed.catalog.searchKeywords).forEach(function (keyword) {
      mergeById(db.global.searchKeywords, { id: WWUtils.slug(keyword), keyword: keyword, sourceId: review.proposed.catalog.id });
    });
    records(review.proposed.catalog.aliases).forEach(function (alias) {
      mergeById(db.global.aliases, { id: WWUtils.slug([review.proposed.catalog.id, alias].join("-")), alias: alias, sourceId: review.proposed.catalog.id });
    });
    mergeById(db.global.aiMetadata, Object.assign({ id: review.proposed.catalog.id }, review.proposed.catalog.aiMetadata));
    review.status = "approved";
    review.updatedAt = now();
    updateUpload(review.importId, { status: "approved", stage: "Published to Global Knowledge Hub", progress: 100 });
    addLog(review.importId, "success", "Administrator approved import and published the pipeline manifest.");
    save();
    rebuildSearch();
    return review;
  }

  function rejectReview(reviewId) {
    const review = ensureDatabase().reviewQueue.find(function (item) { return item.id === reviewId; });
    if (!review) return null;
    review.status = "rejected";
    review.updatedAt = now();
    updateUpload(review.importId, { status: "rejected", stage: "Rejected by administrator" });
    addLog(review.importId, "warning", "Import rejected by administrator.");
    save();
    return review;
  }

  function seedFromRuntimeData() {
    const db = ensureDatabase();
    (WaterWorksData.manufacturers || []).forEach(function (maker, index) {
      mergeById(db.global.manufacturers, Object.assign({
        status: "Canonical seed",
        source: "runtime-database"
      }, WWModels.normalizeManufacturer(maker, index)));
    });
    (WaterWorksData.products || []).forEach(function (product, index) {
      const normalized = WWModels.normalizeProduct({}, stripRuntimeLinks(product), index);
      delete normalized.catalogProduct;
      normalized.knowledgeScore = knowledgeScore(normalized);
      normalized.confidenceScore = confidenceScore(normalized);
      mergeById(db.global.products, normalized);
      mergeById(db.global.categories, { id: WWUtils.slug(normalized.category), name: normalized.category, productIds: [normalized.id], productCount: 1 }, function (existing, incoming) {
        const productIds = WWUtils.unique(records(existing.productIds).concat(incoming.productIds));
        return Object.assign({}, existing, incoming, { productIds: productIds, productCount: productIds.length });
      });
      records(normalized.specifications || normalized.standards).forEach(function (standard) {
        mergeById(db.global.specifications, { id: WWUtils.slug(standard), name: standard, sourceProductId: normalized.id });
      });
      records(normalized.tags).forEach(function (tag) {
        mergeById(db.global.aliases, { id: WWUtils.slug([normalized.id, tag].join("-")), alias: tag, sourceId: normalized.id });
      });
      mergeById(db.global.aiMetadata, {
        id: normalized.id,
        sourceType: "product",
        aliases: (normalized.futureAiMetadata && normalized.futureAiMetadata.aliases) || normalized.tags || [],
        intentTags: (normalized.futureAiMetadata && normalized.futureAiMetadata.intentTags) || [],
        knowledgeScore: normalized.knowledgeScore,
        confidenceScore: normalized.confidenceScore
      });
    });
    (WaterWorksData.catalogs || []).forEach(function (catalog, index) {
      mergeById(db.global.catalogs, WWModels.normalizeCatalog(catalog, index));
    });
  }

  function knowledgeScore(product) {
    let score = 42;
    if (product.description) score += 8;
    if (records(product.specifications || product.standards).length) score += 14;
    if (records(product.downloads).length) score += 8;
    if (records(product.compatible || product.compatibleProducts).length) score += 8;
    if (records(product.related || product.relatedProducts).length) score += 8;
    if (product.catalog && product.catalogPage) score += 8;
    return Math.min(99, score);
  }

  function confidenceScore(product) {
    const meta = product.futureAiMetadata || {};
    if (meta.confidence) return Math.round(Number(meta.confidence) * 100);
    return Math.min(96, 72 + records(product.specifications || product.standards).length * 3 + records(product.crossReferences).length * 2);
  }

  function hydrateRuntimeData() {
    if (!database || !window.WaterWorksData || !window.WWModels) return;
    WaterWorksData.catalogs = WaterWorksData.catalogs || [];
    const knowledgeStore = window.WaterWorksKnowledge && WaterWorksKnowledge.store ? WaterWorksKnowledge.store : null;
    database.global.manufacturers.forEach(function (maker, index) {
      const normalized = WWModels.normalizeManufacturer(maker, WaterWorksData.manufacturers.length + index);
      if (!WaterWorksData.manufacturers.some(function (item) { return item.id === maker.id; })) WaterWorksData.manufacturers.push(normalized);
      if (knowledgeStore && !knowledgeStore.manufacturers.some(function (item) { return item.id === maker.id; })) knowledgeStore.manufacturers.push(normalized);
    });
    database.global.catalogs.forEach(function (catalog, index) {
      const normalized = WWModels.normalizeCatalog(catalog, WaterWorksData.catalogs.length + index);
      if (!WaterWorksData.catalogs.some(function (item) { return item.id === catalog.id; })) WaterWorksData.catalogs.push(normalized);
      if (knowledgeStore && !knowledgeStore.catalogs.some(function (item) { return item.id === catalog.id; })) knowledgeStore.catalogs.push(normalized);
    });
    database.global.products.forEach(function (product, index) {
      const normalized = WWModels.normalizeProduct({}, stripRuntimeLinks(product), WaterWorksData.products.length + index);
      delete normalized.catalogProduct;
      normalized.knowledgeScore = product.knowledgeScore || knowledgeScore(normalized);
      normalized.confidenceScore = product.confidenceScore || confidenceScore(normalized);
      if (!WaterWorksData.products.some(function (item) { return item.id === product.id; })) WaterWorksData.products.push(normalized);
      if (knowledgeStore && !knowledgeStore.products.some(function (item) { return item.id === product.id; })) knowledgeStore.products.push(normalized);
    });
    WaterWorksData.categories = WWUtils.unique((WaterWorksData.categories || []).concat(WaterWorksData.products.map(function (product) {
      return product.category;
    }).filter(Boolean)));
    WaterWorksData.byId = Object.fromEntries(WaterWorksData.products.map(function (product) { return [product.id, product]; }));
  }

  function rebuildSearch() {
    hydrateRuntimeData();
    if (window.WaterWorksSearch) WaterWorksSearch.rebuild();
    if (window.WaterWorksSearchService) WaterWorksSearchService.rebuild();
  }

  function allEntities() {
    const db = ensureDatabase();
    return []
      .concat(db.global.products.map(function (item) { return { type: "product", item: item }; }))
      .concat(db.global.manufacturers.map(function (item) { return { type: "manufacturer", item: item }; }))
      .concat(db.global.catalogs.map(function (item) { return { type: "catalog", item: item }; }))
      .concat(db.global.documents.map(function (item) { return { type: "knowledgeDocument", item: item }; }));
  }

  function commandEntries() {
    const db = ensureDatabase();
    return reviewQueue().slice(0, 5).map(function (item) {
      return {
        title: "Review " + item.title,
        subtitle: item.manufacturer + " - " + item.confidence + "% confidence",
        path: "/knowledge",
        icon: "file-check",
        type: "Knowledge Review"
      };
    }).concat(db.imports.slice(0, 4).map(function (item) {
      return {
        title: item.name,
        subtitle: item.status + " - " + item.stage,
        path: "/knowledge",
        icon: "upload",
        type: "Catalog Import"
      };
    }));
  }

  function stats() {
    const db = ensureDatabase();
    const pending = reviewQueue().length;
    return {
      catalogs: db.global.catalogs.length,
      products: db.global.products.length,
      manufacturers: db.global.manufacturers.length,
      documents: db.global.documents.length,
      pendingReviews: pending,
      imports: db.imports.length,
      activeImports: db.imports.filter(function (item) { return ["uploading", "queued", "waiting", "ready-processing", "processing", "verification", "database-updated", "knowledge-updated"].indexOf(item.status) !== -1; }).length,
      failedImports: db.imports.filter(function (item) { return item.status === "failed"; }).length,
      approvedImports: db.imports.filter(function (item) { return item.status === "approved"; }).length,
      conflicts: db.conflicts.filter(function (item) { return item.status !== "resolved"; }).length,
      globalRecords: db.global.catalogs.length + db.global.products.length + db.global.documents.length + db.global.manufacturers.length,
      updatedAt: db.updatedAt
    };
  }

  function catalogLibrary(query) {
    const normalized = WWUtils.normalizeText(query || "");
    return ensureDatabase().global.catalogs.filter(function (catalog) {
      return !normalized || WWUtils.normalizeText(WWModels.entityText(catalog)).indexOf(normalized) !== -1;
    }).sort(function (a, b) { return String(b.updatedAt || b.lastUpdated).localeCompare(String(a.updatedAt || a.lastUpdated)); });
  }

  function productExplorer(query) {
    const normalized = WWUtils.normalizeText(query || "");
    return ensureDatabase().global.products.filter(function (product) {
      return !normalized || WWUtils.normalizeText(WWModels.entityText(product)).indexOf(normalized) !== -1;
    }).sort(function (a, b) { return a.name.localeCompare(b.name); });
  }

  function manufacturerLibrary() {
    return ensureDatabase().global.manufacturers.slice().sort(function (a, b) { return a.name.localeCompare(b.name); });
  }

  function documentsByType(typeName) {
    return ensureDatabase().global.documents.filter(function (doc) {
      return !typeName || doc.type === typeName;
    }).sort(function (a, b) { return a.title.localeCompare(b.title); });
  }

  function reviewQueue() {
    return ensureDatabase().reviewQueue.filter(function (item) {
      return item.status !== "approved" && item.status !== "rejected";
    }).sort(function (a, b) { return String(b.createdAt).localeCompare(String(a.createdAt)); });
  }

  function uploads(query) {
    const normalized = WWUtils.normalizeText(query || "");
    return ensureDatabase().imports.filter(function (upload) {
      return !normalized || WWUtils.normalizeText([upload.name, upload.status, upload.stage, upload.extension, upload.manifest && upload.manifest.manufacturer].join(" ")).indexOf(normalized) !== -1;
    }).sort(function (a, b) { return String(b.createdAt).localeCompare(String(a.createdAt)); });
  }

  function recentImports(limit) {
    return uploads("").slice(0, limit || 5);
  }

  function logs(importId) {
    return ensureDatabase().importLogs.filter(function (log) {
      return !importId || log.importId === importId;
    }).slice(0, 100);
  }

  function resumeActivePipelines() {
    ensureDatabase().imports.forEach(function (upload) {
      if (["uploading", "queued", "waiting", "ready-processing", "processing", "verification", "database-updated", "knowledge-updated"].indexOf(upload.status) !== -1) {
        scheduleAdvance(upload.id, 220);
      }
    });
  }

  function init() {
    database = normalizeDatabase(loadStoredDatabase());
    seedFromRuntimeData();
    save(true);
    resumeActivePipelines();
    return database;
  }

  window.KnowledgeCenterService = {
    init,
    supportedFormats,
    pipelineSteps,
    queueFiles,
    approveReview,
    rejectReview,
    retryImport,
    cancelImport,
    resumeImport,
    deleteImport,
    replaceVersion,
    finishImport,
    rebuildSearch,
    stats,
    catalogLibrary,
    manufacturerLibrary,
    productExplorer,
    documentsByType,
    reviewQueue,
    uploads,
    recentImports,
    logs,
    allEntities,
    commandEntries,
    knowledgeScore,
    confidenceScore,
    getDatabase: function () { return ensureDatabase(); },
    currentUser: function () {
      const db = ensureDatabase();
      return db.identity.users.find(function (user) { return user.id === db.identity.activeUserId; });
    },
    activeOrganization: function () {
      const db = ensureDatabase();
      return db.organizations[db.identity.activeOrganizationId];
    }
  };
})();
