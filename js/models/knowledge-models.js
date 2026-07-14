(function () {
  "use strict";

  function slug(value) {
    return WWUtils.slug(value || "record");
  }

  function normalizeList(value) {
    if (Array.isArray(value)) return value.filter(Boolean);
    if (!value) return [];
    return [value];
  }

  const productImageByCategory = {
    pipe: "assets/images/products/pipe.svg",
    fittings: "assets/images/products/fittings.svg",
    valves: "assets/images/products/valves.svg",
    hydrants: "assets/images/products/hydrants.svg",
    storm: "assets/images/products/storm.svg",
    sewer: "assets/images/products/sewer.svg",
    meters: "assets/images/products/meters.svg",
    repair: "assets/images/products/repair.svg",
    tools: "assets/images/products/tools.svg",
    supplies: "assets/images/products/supplies.svg"
  };

  const manufacturerLogoById = {
    ads: "assets/images/logos/ads.svg",
    mueller: "assets/images/logos/mueller.svg",
    "ford-meter-box": "assets/images/logos/ford-meter-box.svg",
    "tyler-union": "assets/images/logos/tyler-union.svg",
    romac: "assets/images/logos/romac.svg",
    "jm-eagle": "assets/images/logos/jm-eagle.svg",
    ebaa: "assets/images/logos/ebaa.svg",
    sigma: "assets/images/logos/sigma.svg",
    "star-pipe": "assets/images/logos/star-pipe.svg",
    "us-pipe": "assets/images/logos/us-pipe.svg",
    "american-flow-control": "assets/images/logos/american-flow-control.svg",
    kennedy: "assets/images/logos/kennedy.svg",
    clow: "assets/images/logos/clow.svg",
    avk: "assets/images/logos/avk.svg",
    "smith-blair": "assets/images/logos/smith-blair.svg"
  };

  function productImageFor(source) {
    if (source && source.image && source.image.indexOf("generated://") !== 0) return source.image;
    const category = slug((source && source.category) || "placeholder");
    return productImageByCategory[category] || "assets/images/products/placeholder.svg";
  }

  function manufacturerLogoFor(source) {
    const id = slug((source && (source.manufacturerId || source.id || source.manufacturer || source.name)) || "placeholder");
    return (source && source.logoPath) || manufacturerLogoById[id] || "assets/images/logos/placeholder.svg";
  }

  function normalizeProduct(base, extension, index) {
    const source = Object.assign({}, base || {}, extension || {});
    const id = source.id || slug(source.name || source.partNumber || "product-" + index);
    const sizes = normalizeList(source.availableSizes || source.sizes);
    const manufacturer = source.manufacturer || "Unassigned Manufacturer";
    const catalogId = source.catalogId || slug(manufacturer + " catalog");
    const pageSeed = Number(source.catalogPage) || (18 + ((index || 0) * 7) % 140);
    return Object.assign({}, base || {}, extension || {}, {
      id,
      name: source.name || "Unnamed Product",
      manufacturer,
      manufacturerId: source.manufacturerId || slug(manufacturer),
      description: source.description || "Structured product record awaiting catalog enrichment.",
      category: source.category || "Products",
      subcategory: source.subcategory || "General",
      material: source.material || "Review",
      sizes,
      availableSizes: sizes,
      diameter: source.diameter || sizes[0] || "Review",
      pressureRating: source.pressureRating || "Review",
      pressureClass: source.pressureClass || source.pressureRating || "Review",
      connectionType: source.connectionType || source.connection || "Review",
      weight: source.weight || "Pending catalog extraction",
      downloads: normalizeList(source.downloads).length ? normalizeList(source.downloads) : ["Submittal PDF", "Specification Sheet"],
      image: productImageFor(source),
      productImage: productImageFor(source),
      manufacturerLogo: manufacturerLogoFor(source),
      catalogId,
      catalog: source.catalog || manufacturer + " Product Catalog",
      catalogPage: pageSeed,
      catalogSource: source.catalogSource || source.catalog || manufacturer + " Product Catalog",
      related: normalizeList(source.relatedProducts || source.related),
      relatedProducts: normalizeList(source.relatedProducts || source.related),
      compatible: normalizeList(source.compatibleProducts || source.compatible),
      compatibleProducts: normalizeList(source.compatibleProducts || source.compatible),
      crossReferenceIds: normalizeList(source.crossReferences).filter(function (item) { return typeof item === "string"; }),
      specifications: normalizeList(source.specifications || source.standards),
      installationNotes: normalizeList(source.installationNotes).length ? normalizeList(source.installationNotes) : ["Confirm trench, restraint, pressure class, and local owner detail before installation."],
      futurePricing: source.futurePricing || source.pricing || { status: "future-service", note: "Pricing Engine placeholder ready for ERP integration." },
      futureInventory: source.futureInventory || source.inventory || source.availability || { status: "future-service", note: "Inventory Lookup placeholder ready for distributor branch feeds." },
      futureAvailability: source.futureAvailability || { status: "future-service", note: "Availability service will combine branch stock, lead time, and approved alternates." },
      futureMunicipalStandards: normalizeList(source.futureMunicipalStandards),
      futureAiMetadata: source.futureAiMetadata || {
        aliases: normalizeList(source.tags),
        intentTags: [],
        confidence: 0.82
      }
    });
  }

  function normalizeManufacturer(base, index) {
    const source = base || {};
    const name = source.name || "Unassigned Manufacturer";
    return Object.assign({}, source, {
      id: source.id || slug(name),
      name,
      logo: source.logo || name.split(/\s+/).map(function (part) { return part.charAt(0); }).join("").slice(0, 3).toUpperCase(),
      logoPath: manufacturerLogoFor(source),
      description: source.description || source.focus || "Approved manufacturer record awaiting enriched profile data.",
      website: source.website || "https://example.com/" + slug(name),
      productCount: Number(source.productCount || source.contacts || (120 + ((index || 0) * 37))),
      catalogCount: Number(source.catalogCount || 1 + ((index || 0) % 5)),
      downloads: normalizeList(source.downloads),
      specifications: normalizeList(source.specifications),
      featuredProducts: normalizeList(source.featuredProducts)
    });
  }

  function normalizeCatalog(base, index) {
    const source = base || {};
    const title = source.title || source.name || "Untitled Catalog";
    const manufacturer = source.manufacturer || "Unassigned Manufacturer";
    return Object.assign({}, source, {
      id: source.id || slug(title),
      title,
      manufacturer,
      manufacturerId: source.manufacturerId || slug(manufacturer),
      category: source.category || "General",
      version: source.version || "Alpha seed",
      status: source.status || "Indexed",
      lastUpdated: source.lastUpdated || "2026-07-10",
      pageCount: Number(source.pageCount || 40 + ((index || 0) * 12)),
      productCount: Number(source.productCount || 75 + ((index || 0) * 29)),
      favorite: Boolean(source.favorite),
      recentPages: normalizeList(source.recentPages),
      bookmarks: normalizeList(source.bookmarks),
      downloads: normalizeList(source.downloads),
      versionHistory: normalizeList(source.versionHistory),
      ocrStatus: source.ocrStatus || "Ready for future OCR",
      metadata: source.metadata || {}
    });
  }

  function normalizeCrossReference(base, index) {
    const source = base || {};
    const originalManufacturer = source.originalManufacturer || source.sourceManufacturer || source.manufacturer || "Original Manufacturer";
    const equivalentManufacturer = source.equivalentManufacturer || source.targetManufacturer || "Equivalent Manufacturer";
    const originalPartNumber = source.originalPartNumber || source.sourcePartNumber || source.source || "Original Part";
    const equivalentPartNumber = source.equivalentPartNumber || source.targetPartNumber || source.partNumber || "Equivalent Part";
    const category = source.category || "Cross Reference";
    const sizes = normalizeList(source.sizes || source.availableSizes || source.size);
    const confidence = Number(source.confidence || source.confidenceScore || 0);
    const id = source.id || slug([originalManufacturer, originalPartNumber, equivalentManufacturer, equivalentPartNumber].join("-")) || "cross-reference-" + index;
    return Object.assign({}, source, {
      id,
      name: source.name || originalManufacturer + " " + originalPartNumber + " to " + equivalentManufacturer + " " + equivalentPartNumber,
      originalManufacturer,
      originalManufacturerId: source.originalManufacturerId || slug(originalManufacturer),
      originalManufacturerLogo: source.originalManufacturerLogo || manufacturerLogoFor({ id: source.originalManufacturerId, name: originalManufacturer }),
      originalPartNumber,
      originalProductId: source.originalProductId || source.sourceProductId || "",
      equivalentManufacturer,
      equivalentManufacturerId: source.equivalentManufacturerId || slug(equivalentManufacturer),
      equivalentManufacturerLogo: source.equivalentManufacturerLogo || manufacturerLogoFor({ id: source.equivalentManufacturerId, name: equivalentManufacturer }),
      equivalentPartNumber,
      equivalentProductId: source.equivalentProductId || "",
      description: source.description || "Equivalent product candidate generated from structured product attributes and catalog sources.",
      category,
      material: source.material || "Review",
      pressureClass: source.pressureClass || source.pressureRating || "Review",
      connectionType: source.connectionType || source.connection || "Review",
      sizes,
      confidence,
      confidenceScore: confidence,
      reason: source.reason || "Matched by manufacturer family, category, material, size, pressure class, and connection attributes.",
      verificationStatus: source.verificationStatus || source.verification || source.reviewState || "Engineering review required",
      verification: source.verification || source.verificationStatus || source.reviewState || "Engineering review required",
      catalogSource: source.catalogSource || source.catalog || "Catalog source pending",
      catalogPage: source.catalogPage || "Review",
      updated: source.updated || source.lastUpdated || "2026-07-10",
      notes: source.notes || "",
      relatedProductIds: normalizeList(source.relatedProductIds || source.related),
      compatibleProductIds: normalizeList(source.compatibleProductIds || source.compatible),
      tags: normalizeList(source.tags)
    });
  }

  function entityText(record) {
    if (!record) return "";
    return [
      record.name,
      record.title,
      record.description,
      record.manufacturer,
      record.manufacturerId,
      record.partNumber,
      record.sku,
      record.category,
      record.subcategory,
      record.material,
      record.connectionType,
      record.pressureRating,
      record.pressureClass,
      record.catalog,
      record.catalogPage,
      record.catalogSource,
      record.originalManufacturer,
      record.originalPartNumber,
      record.equivalentManufacturer,
      record.equivalentPartNumber,
      record.reason,
      record.verification,
      record.verificationStatus,
      record.notes,
      record.updated,
      record.owner,
      record.topic,
      record.status,
      record.branchLocation,
      record.phone,
      record.email,
      record.website,
      record.outsideSalesContact,
      record.counterSalesContact,
      record.technicalSupport,
      record.businessHours,
      record.notes,
      normalizeList(record.sizes).join(" "),
      normalizeList(record.availableSizes).join(" "),
      normalizeList(record.standards).join(" "),
      normalizeList(record.specifications).join(" "),
      normalizeList(record.downloads).join(" "),
      normalizeList(record.servedProductIds).join(" "),
      normalizeList(record.servedCategories).join(" "),
      normalizeList(record.servedManufacturers).join(" "),
      normalizeList(record.approvedProductIds).join(" "),
      normalizeList(record.approvedManufacturers).join(" "),
      normalizeList(record.restrictions).join(" "),
      normalizeList(record.requiredSpecifications).join(" "),
      normalizeList(record.requiredMaterials).join(" "),
      normalizeList(record.futureStandardDrawings).join(" "),
      normalizeList(record.tags).join(" ")
    ].join(" ");
  }

  window.WWModels = {
    slug,
    normalizeList,
    normalizeProduct,
    normalizeManufacturer,
    normalizeCatalog,
    normalizeCrossReference,
    productImageFor,
    manufacturerLogoFor,
    entityText
  };
})();
