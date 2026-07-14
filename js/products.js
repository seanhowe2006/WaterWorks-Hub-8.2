(function () {
  "use strict";

  const categories = ["Pipe", "Fittings", "Valves", "Hydrants", "Storm", "Sewer", "Meters", "Repair", "Tools", "Supplies"];

  const pages = [
    { id: "dashboard", label: "Dashboard", path: "/dashboard", icon: "home", keywords: ["home", "workspace", "mission control"] },
    { id: "search", label: "Universal Search", path: "/search", icon: "search", keywords: ["global", "command", "knowledge", "find"] },
    { id: "products", label: "Products", path: "/products", icon: "package", keywords: ["catalog", "parts", "search"] },
    { id: "manufacturers", label: "Manufacturers", path: "/manufacturers", icon: "factory", keywords: ["vendors", "brands"] },
    { id: "knowledge", label: "Knowledge Center", path: "/knowledge", icon: "archive", keywords: ["catalog import", "global database", "review queue"] },
    { id: "crossreferences", label: "Cross References", path: "/crossreferences", icon: "shuffle", keywords: ["alternates", "equivalents"] },
    { id: "projects", label: "Projects", path: "/projects", icon: "folder-kanban", keywords: ["jobs", "bid", "submittal"] },
    { id: "quotes", label: "Quotes", path: "/quotes", icon: "calculator", keywords: ["pricing", "bom", "takeoff"] },
    { id: "customers", label: "Customers", path: "/customers", icon: "users", keywords: ["accounts", "crm", "contacts"] },
    { id: "brain", label: "AI Assistant", path: "/brain", icon: "sparkles", keywords: ["ai", "assistant", "chat", "brain"] },
    { id: "administration", label: "Administration", path: "/administration", icon: "shield", keywords: ["admin", "roles", "permissions", "subscription"] },
    { id: "catalogs", label: "Catalogs", path: "/catalogs", icon: "book-open", keywords: ["pdf", "documents", "ocr"] },
    { id: "standards", label: "Municipal Standards", path: "/standards", icon: "badge-check", keywords: ["awwa", "city", "approved"] },
    { id: "specifications", label: "Specifications", path: "/specifications", icon: "file-text", keywords: ["specs", "sections"] },
    { id: "inventory", label: "Inventory", path: "/inventory", icon: "boxes", keywords: ["stock", "warehouse"] },
    { id: "analytics", label: "Analytics", path: "/analytics", icon: "chart-line", keywords: ["reports", "metrics"] },
    { id: "companies", label: "Companies", path: "/companies", icon: "briefcase", keywords: ["accounts", "crm", "organizations"] },
    { id: "settings", label: "Settings", path: "/settings", icon: "settings", keywords: ["preferences", "configuration"] }
  ];

  const manufacturers = [
    { id: "mueller", name: "Mueller", status: "Preferred", focus: "Valves, hydrants, service brass", region: "North America", contacts: 14 },
    { id: "tyler-union", name: "Tyler Union", status: "Preferred", focus: "Ductile iron fittings and restraints", region: "North America", contacts: 8 },
    { id: "mcwane", name: "McWane Ductile", status: "Approved", focus: "Ductile iron pipe", region: "North America", contacts: 7 },
    { id: "jm-eagle", name: "JM Eagle", status: "Approved", focus: "PVC and HDPE pipe", region: "North America", contacts: 6 },
    { id: "romac", name: "Romac Industries", status: "Approved", focus: "Repair clamps, couplings, saddles", region: "North America", contacts: 9 },
    { id: "ford", name: "Ford Meter Box", status: "Preferred", focus: "Service saddles, setters, meter boxes", region: "North America", contacts: 10 },
    { id: "ads", name: "ADS", status: "Approved", focus: "Storm drainage and retention", region: "North America", contacts: 5 },
    { id: "ej", name: "EJ", status: "Approved", focus: "Valve boxes, frames, covers, access", region: "Global", contacts: 4 },
    { id: "kennedy", name: "Kennedy Valve", status: "Approved", focus: "Gate valves and hydrants", region: "North America", contacts: 4 },
    { id: "clow", name: "Clow Valve", status: "Approved", focus: "Hydrants, valves, and waterworks iron", region: "North America", contacts: 5 }
  ];

  const products = [
    product("p-dip-350-06", "DIP-CL350-06", "Ductile Iron Pressure Pipe", "Cement-lined class 350 ductile iron water main pipe with asphaltic coating and push-on joint.", "McWane Ductile", "350-DIP-06-PJ", "Pipe", "Ductile Iron Pipe", "Ductile Iron", ["6 in", "8 in", "10 in", "12 in"], "6 in", "Class 350", "350 psi", ["AWWA C151", "AWWA C104", "NSF 61"], ["Potable Water", "Fire Line"], ["di", "dip", "ductile", "water main", "cement lined"], true),
    product("p-dip-350-08", "DIP-CL350-08", "Ductile Iron Pressure Pipe", "Class 350 ductile iron pressure pipe for municipal transmission and distribution mains.", "McWane Ductile", "350-DIP-08-PJ", "Pipe", "Ductile Iron Pipe", "Ductile Iron", ["8 in", "10 in", "12 in", "16 in"], "8 in", "Class 350", "350 psi", ["AWWA C151", "AWWA C104", "NSF 61"], ["Potable Water", "Transmission Main"], ["di", "dip", "ductile", "8 inch"], true),
    product("p-c900-06", "PVC-C900-DR18-06", "C900 PVC Pressure Pipe", "Blue DR18 C900 PVC pressure pipe for buried potable water distribution systems.", "JM Eagle", "C900-DR18-06-BL", "Pipe", "PVC Pipe", "PVC", ["4 in", "6 in", "8 in", "12 in"], "6 in", "DR18", "235 psi", ["AWWA C900", "NSF 14", "NSF 61"], ["Potable Water", "Distribution Main"], ["pvc", "c900", "blue pipe", "dr18"], true),
    product("p-c900-08", "PVC-C900-DR18-08", "C900 PVC Pressure Pipe", "Gasketed blue C900 PVC pressure pipe for municipal water main extensions.", "JM Eagle", "C900-DR18-08-BL", "Pipe", "PVC Pipe", "PVC", ["6 in", "8 in", "10 in", "12 in"], "8 in", "DR18", "235 psi", ["AWWA C900", "NSF 61"], ["Potable Water", "Municipal Main"], ["pvc", "c900", "8 inch", "water"], false),
    product("p-hdpe-dr11-06", "HDPE-DR11-06", "HDPE Pressure Pipe", "IPS HDPE pipe for trenchless water installations, directional drilling, and force mains.", "JM Eagle", "HDPE-DR11-06-BK", "Pipe", "HDPE", "HDPE", ["2 in", "4 in", "6 in", "8 in"], "6 in", "DR11", "200 psi", ["AWWA C906", "ASTM F714", "NSF 61"], ["Directional Drill", "Force Main"], ["hdpe", "poly", "polyethylene", "trenchless"], false),
    product("f-mj-tee-08x06", "MJ-TEE-0806", "Mechanical Joint Reducing Tee", "Compact ductile iron MJ reducing tee with cement lining for water main branch assemblies.", "Tyler Union", "MJRT-08X06", "Fittings", "Mechanical Joint", "Ductile Iron", ["8 in x 6 in", "10 in x 6 in", "12 in x 8 in"], "8 in", "350 psi", "350 psi", ["AWWA C153", "AWWA C111", "NSF 61"], ["Water Main", "Branch Assembly", "Hydrant Lead"], ["mj", "mechanical joint", "tee", "reducing tee"], true),
    product("f-mj-tee-08", "MJ-TEE-08", "Mechanical Joint Tee", "Full-size ductile iron mechanical joint tee for pressure water distribution systems.", "Tyler Union", "MJTEE-08", "Fittings", "Mechanical Joint", "Ductile Iron", ["4 in", "6 in", "8 in", "12 in"], "8 in", "350 psi", "350 psi", ["AWWA C153", "AWWA C111"], ["Water Main", "Grid Connection"], ["mj", "tee", "mechanical joint"], false),
    product("f-mj-bend-06-45", "MJ-BEND-06-45", "Mechanical Joint 45 Degree Bend", "Ductile iron 45 degree MJ bend for water main alignment changes.", "Tyler Union", "MJB45-06", "Fittings", "Bends", "Ductile Iron", ["4 in", "6 in", "8 in", "12 in"], "6 in", "350 psi", "350 psi", ["AWWA C153", "AWWA C111"], ["Water Main", "Distribution"], ["mj", "bend", "45", "elbow"], false),
    product("f-mj-bend-08-90", "MJ-BEND-08-90", "Mechanical Joint 90 Degree Bend", "Compact ductile iron 90 degree MJ bend for pressure pipe systems.", "Tyler Union", "MJB90-08", "Fittings", "Bends", "Ductile Iron", ["6 in", "8 in", "10 in", "12 in"], "8 in", "350 psi", "350 psi", ["AWWA C153", "AWWA C111"], ["Water Main", "Valve Assembly"], ["mj", "bend", "90", "elbow"], false),
    product("f-mj-cross-08", "MJ-CROSS-08", "Mechanical Joint Cross", "Compact ductile iron cross fitting for four-way water main connections.", "Tyler Union", "MJCROSS-08", "Fittings", "Crosses", "Ductile Iron", ["6 in", "8 in", "12 in"], "8 in", "350 psi", "350 psi", ["AWWA C153", "AWWA C111"], ["Distribution Grid", "Intersection"], ["mj", "cross", "mechanical joint"], false),
    product("f-mj-cap-06", "MJ-CAP-06", "Mechanical Joint Cap", "MJ cap for temporary or permanent termination of potable water mains.", "Tyler Union", "MJCAP-06", "Fittings", "Caps", "Ductile Iron", ["4 in", "6 in", "8 in", "12 in"], "6 in", "350 psi", "350 psi", ["AWWA C153", "AWWA C111"], ["Future Extension", "Water Main"], ["mj", "cap", "plug"], false),
    product("f-flange-adapter-08", "FLG-ADAPT-08", "Flange Adapter", "Ductile iron flange adapter for transitioning plain-end pipe to ANSI flanged equipment.", "Romac Industries", "FA-08", "Fittings", "Adapters", "Ductile Iron", ["4 in", "6 in", "8 in", "10 in"], "8 in", "Class 125/150", "250 psi", ["AWWA C219", "ANSI B16.1"], ["Pump Station", "Vault"], ["flange", "adapter", "flanged"], false),
    product("v-gate-rw-06", "GV-RW-MJ-06", "Resilient Wedge Gate Valve", "MJ x MJ resilient wedge gate valve with fusion-bonded epoxy coating and non-rising stem.", "Mueller", "A-2360-20-06", "Valves", "Gate Valves", "Ductile Iron", ["4 in", "6 in", "8 in", "12 in"], "6 in", "AWWA 250", "250 psi", ["AWWA C509", "AWWA C550", "NSF 61"], ["Potable Water", "Fire Line"], ["gate valve", "rwgv", "resilient wedge", "mj"], true),
    product("v-gate-rw-08", "GV-RW-MJ-08", "Resilient Wedge Gate Valve", "Ductile iron resilient wedge gate valve for buried potable water service.", "Kennedy Valve", "KS-RWGV-08-MJ", "Valves", "Gate Valves", "Ductile Iron", ["6 in", "8 in", "10 in", "12 in"], "8 in", "AWWA 250", "250 psi", ["AWWA C509", "AWWA C550", "NSF 61"], ["Potable Water", "Distribution"], ["gate", "rwgv", "resilient wedge", "mj"], false),
    product("v-butterfly-12", "BFV-FLG-12", "AWWA Butterfly Valve", "Flanged butterfly valve with epoxy-coated body for transmission mains and vault installations.", "Mueller", "B3211-12-FLG", "Valves", "Butterfly Valves", "Ductile Iron", ["12 in", "16 in", "20 in", "24 in"], "12 in", "Class 150B", "150 psi", ["AWWA C504", "NSF 61"], ["Transmission Main", "Pump Station"], ["butterfly", "bfv", "flanged"], false),
    product("h-super-centurion-5", "HYD-SC-5BR", "Super Centurion Fire Hydrant", "Dry-barrel traffic-model fire hydrant with 5-1/4 inch main valve opening and MJ shoe.", "Mueller", "A-423-5BR-MJ", "Hydrants", "Fire Hydrants", "Ductile Iron", ["5-1/4 in valve", "6 in MJ shoe"], "6 in", "AWWA 250", "250 psi", ["AWWA C502", "NSF 61"], ["Fire Protection", "Municipal Distribution"], ["hydrant", "fire hydrant", "dry barrel"], true),
    product("h-medallion-5", "HYD-MED-5BR", "Medallion Fire Hydrant", "Traffic-model dry-barrel fire hydrant with breakaway flange and two hose nozzles.", "Clow Valve", "MED-250-MJ", "Hydrants", "Fire Hydrants", "Ductile Iron", ["5-1/4 in valve", "6 in MJ shoe"], "6 in", "AWWA 250", "250 psi", ["AWWA C502", "NSF 61"], ["Fire Protection"], ["hydrant", "clow", "dry barrel"], false),
    product("s-service-saddle-06", "SS-PVC-06X1", "Double Strap Service Saddle", "Service saddle for PVC water mains with bronze outlet and stainless double straps.", "Ford Meter Box", "FS202-645-CC4", "Fittings", "Service Saddles", "Ductile Iron / Stainless", ["6 in x 1 in", "8 in x 1 in", "8 in x 2 in"], "6 in", "Waterworks", "200 psi", ["AWWA C800", "NSF 61"], ["Service Lateral", "Meter Service"], ["saddle", "service saddle", "tap"], false),
    product("r-repair-clamp-08", "RC-SS-08X12", "Stainless Steel Repair Clamp", "Full-circle stainless repair clamp for emergency pipe leak repair on DI, CI, PVC, and steel pipe.", "Romac Industries", "SS1-08X12", "Repair", "Repair Clamps", "Stainless Steel", ["6 in x 12 in", "8 in x 12 in", "10 in x 12 in"], "8 in", "Waterworks", "150 psi", ["AWWA C230", "NSF 61"], ["Emergency Repair", "Maintenance"], ["repair", "clamp", "leak", "stainless"], true),
    product("c-coupling-08", "COUP-FLEX-08", "Flexible Pipe Coupling", "Wide-range ductile iron coupling for joining plain-end pipe across compatible outside diameters.", "Romac Industries", "501-08", "Fittings", "Couplings", "Ductile Iron", ["4 in", "6 in", "8 in", "10 in", "12 in"], "8 in", "Waterworks", "260 psi", ["AWWA C219", "NSF 61"], ["Pipe Repair", "Transition"], ["coupling", "transition", "wide range"], false),
    product("c-sleeve-08", "SLEEVE-MJ-08", "Mechanical Joint Sleeve", "Ductile iron MJ sleeve for tie-ins, repairs, and restrained joint assemblies.", "Tyler Union", "MJSLEEVE-08", "Fittings", "Sleeves", "Ductile Iron", ["4 in", "6 in", "8 in", "12 in"], "8 in", "350 psi", "350 psi", ["AWWA C153", "AWWA C111"], ["Tie-in", "Repair"], ["sleeve", "mj sleeve", "solid sleeve"], false),
    product("storm-ads-n12-18", "ADS-N12-18", "N-12 HDPE Storm Pipe", "Dual-wall corrugated HDPE storm drainage pipe with smooth interior and soil-tight joint.", "ADS", "N12-ST-18", "Storm", "Storm Drain", "HDPE", ["12 in", "15 in", "18 in", "24 in", "30 in"], "18 in", "Gravity", "Non-pressure", ["AASHTO M294", "ASTM F2306"], ["Storm Drain", "Culvert"], ["ads", "n12", "storm", "corrugated"], false),
    product("storm-catch-basin-24", "CB-HDPE-24", "Inline Drain Basin", "HDPE inline drain basin for stormwater inlet collection and branch pipe connections.", "ADS", "DB-24-INLINE", "Storm", "Storm Drain", "HDPE", ["12 in", "18 in", "24 in", "30 in"], "24 in", "Gravity", "Non-pressure", ["ASTM F2648"], ["Stormwater", "Drainage"], ["basin", "catch basin", "storm"], false),
    product("sewer-sdr35-08", "PVC-SDR35-08", "SDR 35 PVC Sewer Pipe", "Green gasketed PVC gravity sewer pipe for sanitary sewer collection systems.", "JM Eagle", "SDR35-08-GR", "Sewer", "Sewer Pipe", "PVC", ["4 in", "6 in", "8 in", "10 in", "12 in"], "8 in", "SDR 35", "Gravity", ["ASTM D3034", "ASTM F679"], ["Sanitary Sewer", "Gravity Sewer"], ["sewer", "sdr35", "green pipe"], false),
    product("meter-box-poly-12", "MB-POLY-12", "Polymer Meter Box", "Lightweight polymer meter box with reader lid for residential water service installations.", "Ford Meter Box", "MBX-12-POLY", "Meters", "Meter Boxes", "Polymer Concrete", ["10 in", "12 in", "15 in", "18 in"], "12 in", "Access", "Pedestrian", ["AASHTO H10", "Local Standard"], ["Meter Setting", "Residential Service"], ["meter box", "reader lid"], false),
    product("valve-box-562s", "VB-562S", "Adjustable Valve Box", "Cast iron screw-type adjustable valve box with water lid for buried valve access.", "EJ", "562S-WATER", "Supplies", "Valve Boxes", "Cast Iron", ["5-1/4 in shaft", "6 in base"], "5-1/4 in", "Traffic", "H20", ["AASHTO H20", "Local Standard"], ["Valve Access", "Roadway"], ["valve box", "cast iron", "water lid"], true),
    product("tracer-wire-12-blue", "TW-12-BLUE", "Copper Clad Steel Tracer Wire", "Blue 12 AWG copper clad steel tracer wire for locating buried water mains.", "Copperhead Industries", "CCS-1230-HS-BL", "Supplies", "Tracer Wire", "Copper Clad Steel", ["12 AWG", "10 AWG"], "12 AWG", "Locate", "30 mil HDPE jacket", ["APWA Color Code", "ASTM B1010"], ["Utility Locate", "PVC Pipe", "HDPE Pipe"], ["tracer wire", "locate wire", "blue"], false),
    product("tool-hydrant-wrench", "TOOL-HYD-WRENCH", "Hydrant Operating Wrench", "Adjustable hydrant wrench for operating pentagon nuts and hydrant caps in the field.", "Reed Manufacturing", "HW-18", "Tools", "Waterworks Tools", "Steel", ["18 in"], "Universal", "Tool", "Field", ["Utility Tool"], ["Hydrant Maintenance", "Operations"], ["hydrant wrench", "tool"], false),
    product("tool-pipe-saw", "TOOL-PIPE-SAW", "Pipe Cutting Saw", "Heavy-duty pipe cutting saw for ductile iron, PVC, and steel field cuts.", "Reed Manufacturing", "PCD-20", "Tools", "Waterworks Tools", "Steel", ["20 in"], "Universal", "Tool", "Field", ["Utility Tool"], ["Field Cutting", "Pipe Installation"], ["pipe saw", "cutting", "tool"], false),
    product("restraint-megalug-08", "REST-MJ-08", "Mechanical Joint Restraint Gland", "Wedge-action MJ restraint gland for ductile iron, PVC, and steel pipe restraint assemblies.", "EBAA Iron", "1100-08", "Fittings", "Restraints", "Ductile Iron", ["4 in", "6 in", "8 in", "12 in"], "8 in", "Waterworks", "350 psi", ["AWWA C111", "UL Listed"], ["Restrained Joint", "Valve Assembly"], ["restraint", "mega lug", "megalug", "gland"], false),
    product("brass-corp-1", "BR-CORP-1", "Corporation Stop", "No-lead brass corporation stop with AWWA taper thread inlet and compression outlet.", "Ford Meter Box", "F1000-4-NL", "Meters", "Service Brass", "No-Lead Brass", ["3/4 in", "1 in", "2 in"], "1 in", "Waterworks", "300 psi", ["AWWA C800", "NSF 61", "NSF 372"], ["Service Connection", "Meter Setting"], ["corp stop", "brass", "service"], false),
    product("curb-stop-1", "BR-CURB-1", "Curb Stop", "No-lead brass curb stop for residential and commercial water service control.", "Ford Meter Box", "B44-444-NL", "Meters", "Service Brass", "No-Lead Brass", ["3/4 in", "1 in", "1-1/2 in", "2 in"], "1 in", "Waterworks", "300 psi", ["AWWA C800", "NSF 61"], ["Meter Service", "Service Lateral"], ["curb stop", "brass", "meter"], false),
    product("flange-gasket-08", "GASK-FLG-08", "Full Face Flange Gasket", "SBR full-face flange gasket for waterworks flanged joints and valve vaults.", "Smith-Blair", "FFG-SBR-08", "Supplies", "Gaskets", "SBR Rubber", ["4 in", "6 in", "8 in", "12 in"], "8 in", "Class 125/150", "Waterworks", ["AWWA C111", "ANSI B16.21"], ["Flanged Joint", "Vault"], ["gasket", "flange gasket", "full face"], false)
  ];

  function product(id, sku, name, description, manufacturer, partNumber, category, subcategory, material, sizes, diameter, pressureClass, pressureRating, standards, applications, tags, favorite) {
    return {
      id,
      sku,
      name,
      description,
      manufacturer,
      partNumber,
      category,
      subcategory,
      material,
      sizes,
      diameter,
      pressureClass,
      pressureRating,
      standards,
      applications,
      tags,
      favorite: Boolean(favorite),
      imageTheme: category.toLowerCase(),
      downloads: ["Submittal PDF", "Specification Sheet", "Installation Guide", "CAD Detail"],
      availability: {
        denver: Math.floor(4 + Math.random() * 64),
        saltLake: Math.floor(2 + Math.random() * 46),
        phoenix: Math.floor(1 + Math.random() * 32)
      },
      pricing: {
        status: "Placeholder",
        note: "Pricing engine not connected"
      }
    };
  }

  function slug(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function estimateWeight(item, index) {
    if (/pipe/i.test(item.category)) return item.diameter + " line weight";
    if (/valve/i.test(item.category)) return (160 + index * 9) + " lb";
    if (/hydrant/i.test(item.category)) return "480 lb";
    if (/fitting/i.test(item.category)) return (35 + index * 4) + " lb";
    return "Catalog weight pending";
  }

  const byId = Object.fromEntries(products.map(function (item) { return [item.id, item]; }));
  products.forEach(function (item, index) {
    item.manufacturerId = slug(item.manufacturer);
    item.availableSizes = item.sizes.slice();
    item.weight = estimateWeight(item, index);
    item.image = "generated://product-art/" + slug(item.category);
    item.catalogId = slug(item.manufacturer + " " + item.category + " catalog");
    item.catalog = item.manufacturer + " " + item.category + " Catalog";
    item.catalogPage = 12 + ((index * 7) % 138);
    item.futureMunicipalStandards = item.standards.concat(["Municipal approved product list", "Project specification review"]);
    item.futureAiMetadata = {
      aliases: item.tags.slice(),
      intentTags: [item.category, item.subcategory, item.material, item.diameter].filter(Boolean),
      confidence: 0.86 + ((index % 9) / 100)
    };
    const sameCategory = products.filter(function (candidate) {
      return candidate.category === item.category && candidate.id !== item.id;
    });
    const sameDiameter = products.filter(function (candidate) {
      return candidate.diameter === item.diameter && candidate.id !== item.id;
    });
    item.related = sameCategory.slice(0, 4).map(function (candidate) { return candidate.id; });
    item.compatible = sameDiameter.slice(0, 5).map(function (candidate) { return candidate.id; });
    item.crossReferences = manufacturers
      .filter(function (maker) { return maker.name !== item.manufacturer; })
      .slice(index % 3, (index % 3) + 3)
      .map(function (maker) {
        return {
          manufacturer: maker.name,
          confidence: 72 + ((index * 7) % 24),
          note: "Attribute match placeholder pending expert review"
        };
      });
  });

  const projects = [
    { id: "prj-lehi", name: "Lehi Water Main Extension", owner: "Lehi City", status: "Submittal Review", progress: 75, updated: "Updated 1h ago", due: "Jul 18", value: "$486K" },
    { id: "prj-provo", name: "Provo Pump Station", owner: "Provo Public Works", status: "Bid Package", progress: 45, updated: "Updated 3h ago", due: "Jul 24", value: "$1.2M" },
    { id: "prj-orem", name: "Orem 1200 East Improvements", owner: "Orem City", status: "Material Takeoff", progress: 60, updated: "Updated yesterday", due: "Aug 02", value: "$740K" },
    { id: "prj-maple", name: "Maple Ridge Subdivision", owner: "Wasatch Engineering", status: "Quote Draft", progress: 38, updated: "Updated 2h ago", due: "Aug 08", value: "$312K" }
  ];

  const activities = [
    { id: "act-1", icon: "check-circle", title: "ADS Catalog Imported", meta: "842 new products added", time: "2h ago", type: "Catalog" },
    { id: "act-2", icon: "file-check", title: "Lehi Standards Updated", meta: "14 standards updated", time: "5h ago", type: "Standards" },
    { id: "act-3", icon: "link", title: "12 New Cross References", meta: "AI verified and added", time: "1d ago", type: "Cross References" },
    { id: "act-4", icon: "sparkles", title: "WaterWorks Hub AI Indexed", meta: "52 new concepts indexed", time: "1d ago", type: "AI Assistant" }
  ];

  const standards = [
    { id: "std-c151", name: "AWWA C151", owner: "AWWA", topic: "Ductile-iron pipe, centrifugally cast", status: "Indexed" },
    { id: "std-c153", name: "AWWA C153", owner: "AWWA", topic: "Compact ductile-iron fittings", status: "Indexed" },
    { id: "std-c509", name: "AWWA C509", owner: "AWWA", topic: "Resilient-seated gate valves", status: "Indexed" },
    { id: "std-c900", name: "AWWA C900", owner: "AWWA", topic: "PVC pressure pipe and fabricated fittings", status: "Indexed" },
    { id: "std-denver", name: "Denver Approved Products", owner: "Denver Water", topic: "Municipal approved manufacturer list", status: "Needs review" }
  ];

  const specifications = [
    { id: "spec-331100", name: "33 11 00 Water Utility Distribution Piping", owner: "MasterSpec", status: "Draft-ready" },
    { id: "spec-331216", name: "33 12 16 Water Utility Distribution Valves", owner: "MasterSpec", status: "Draft-ready" },
    { id: "spec-334100", name: "33 41 00 Storm Utility Drainage Piping", owner: "MasterSpec", status: "Indexed" }
  ];

  const stats = [
    { label: "Manufacturers", value: "32", icon: "factory", trend: "Approved network" },
    { label: "Products", value: "24,851", icon: "package", trend: "Indexed catalog" },
    { label: "Cities", value: "58", icon: "building-2", trend: "Municipal profiles" },
    { label: "Standards", value: "1,284", icon: "shield", trend: "Searchable rules" },
    { label: "AI Confidence", value: "98%", icon: "badge-check", trend: "Verified matches" },
    { label: "Cross References", value: "1,156", icon: "link", trend: "Mapped alternates" },
    { label: "Active Projects", value: "43", icon: "folder-kanban", trend: "Live workspaces" }
  ];

  const commands = [
    { id: "new-project", label: "Create new project", command: "new-project", icon: "plus", keywords: ["project", "new"] },
    { id: "new-quote", label: "Start quote builder", command: "new-quote", icon: "calculator", keywords: ["quote", "pricing"] },
    { id: "ask-brain", label: "Ask AI Assistant", command: "ask-brain", icon: "sparkles", keywords: ["ai", "chat", "brain"] },
    { id: "open-search", label: "Open Universal Search", command: "open-search", icon: "search", keywords: ["global", "find"] },
    { id: "open-knowledge", label: "Open Knowledge Center", command: "open-knowledge", icon: "archive", keywords: ["catalog", "import", "database"] },
    { id: "review-queue", label: "Review imported knowledge", command: "review-queue", icon: "file-check", keywords: ["approve", "queue", "admin"] },
    { id: "clear-searches", label: "Clear recent searches", command: "clear-searches", icon: "trash", keywords: ["recent", "history"] },
    { id: "toggle-sidebar", label: "Toggle sidebar", command: "toggle-sidebar", icon: "panel-left", keywords: ["layout", "navigation"] }
  ];

  const moduleCards = {
    search: cards("Indexed Sources", "Ranked Results", "Saved Queries"),
    manufacturers: cards("Approved Manufacturers", "Product Lines", "Contacts"),
    catalogs: cards("Catalog Library", "OCR Queue", "Parsed Products"),
    projects: cards("Bid Packages", "Submittals", "Material Lists"),
    crossreferences: cards("Mapped Equivalents", "Needs Review", "Approved Alternates"),
    standards: cards("Municipalities", "Standard Details", "Revisions"),
    specifications: cards("Spec Sections", "Linked Products", "Review Notes"),
    quotes: cards("Open Quotes", "Assemblies", "Alternates"),
    customers: cards("Customer Accounts", "Contacts", "Private Notes"),
    inventory: cards("Branches", "Reserved Items", "Low Stock Signals"),
    analytics: cards("Product Demand", "Quote Velocity", "Catalog Health"),
    companies: cards("Accounts", "Contacts", "Segments"),
    administration: cards("Organizations", "Roles", "Subscription Controls")
  };

  function cards(a, b, c) {
    return [
      { title: a, value: "68", body: "Configured for production workflows with approval states, ownership, and activity trails." },
      { title: b, value: "214", body: "Structured records ready to connect with AI, quoting, inventory, and project modules." },
      { title: c, value: "1,982", body: "Enterprise-ready placeholders that already behave like complete module surfaces." }
    ];
  }

  window.WaterWorksData = {
    categories,
    pages,
    manufacturers,
    products,
    byId,
    projects,
    activities,
    standards,
    specifications,
    stats,
    commands,
    moduleCards
  };
})();
