(function () {
  "use strict";

  const icons = {
    "archive": '<path d="M4 7h16"/><path d="M6 7v12h12V7"/><path d="M4 4h16v3H4z"/><path d="M10 11h4"/>',
    "badge-check": '<path d="M12 2l2.4 2.1 3.2-.2.7 3.1 2.6 1.8-1.2 3 1.2 3-2.6 1.8-.7 3.1-3.2-.2L12 22l-2.4-2.1-3.2.2-.7-3.1-2.6-1.8 1.2-3-1.2-3 2.6-1.8.7-3.1 3.2.2z"/><path d="M8.5 12.2l2.2 2.2 4.8-5"/>',
    "bell": '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
    "book-open": '<path d="M4 5.5A3.5 3.5 0 0 1 7.5 2H20v17H8a4 4 0 0 0-4 4z"/><path d="M20 2v17"/><path d="M4 5.5V22"/>',
    "boxes": '<path d="M3 7l6-3 6 3-6 3z"/><path d="M9 10v7l-6-3V7"/><path d="M9 17l6-3V7"/><path d="M15 7l6 3-6 3"/><path d="M15 14l6-3v7l-6 3z"/>',
    "briefcase": '<path d="M10 6V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1"/><rect x="3" y="6" width="18" height="15" rx="2"/><path d="M3 12h18"/>',
    "building-2": '<path d="M6 22V3h12v19"/><path d="M4 22h16"/><path d="M9 7h1"/><path d="M14 7h1"/><path d="M9 11h1"/><path d="M14 11h1"/><path d="M9 15h1"/><path d="M14 15h1"/>',
    "calculator": '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M8 6h8"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
    "chart-line": '<path d="M3 3v18h18"/><path d="M7 14l4-4 3 3 5-7"/>',
    "check": '<path d="M20 6L9 17l-5-5"/>',
    "check-circle": '<circle cx="12" cy="12" r="10"/><path d="M8 12l2.4 2.4L16 9"/>',
    "chevron-down": '<path d="M6 9l6 6 6-6"/>',
    "chevron-right": '<path d="M9 18l6-6-6-6"/>',
    "circle-help": '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 1 1 5.8 1c-.6 1-1.7 1.4-2.4 2.2-.4.4-.5.8-.5 1.3"/><path d="M12 17h.01"/>',
    "clock": '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    "clipboard": '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M8 12h8"/><path d="M8 16h6"/>',
    "columns-3": '<path d="M4 4h16v16H4z"/><path d="M9 4v16"/><path d="M15 4v16"/>',
    "copy": '<rect x="9" y="9" width="13" height="13" rx="2"/><rect x="2" y="2" width="13" height="13" rx="2"/>',
    "download": '<path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M5 21h14"/>',
    "edit-3": '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    "eraser": '<path d="M7 21h10"/><path d="M22 7l-9.5 9.5-6-6L16 1z"/><path d="M13 16.5L10.5 19H7l-5-5 4.5-4.5"/>',
    "external-link": '<path d="M15 3h6v6"/><path d="M10 14L21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    "factory": '<path d="M3 21V9l6 4V9l6 4V5h6v16z"/><path d="M9 17h1"/><path d="M13 17h1"/><path d="M17 17h1"/>',
    "file-check": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 15l2 2 4-5"/>',
    "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h6"/>',
    "folder-kanban": '<path d="M3 6h7l2 2h9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M8 12v4"/><path d="M12 12v2"/><path d="M16 12v5"/>',
    "heart": '<path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 1 0-7.6 7.6L12 21l8.8-8.8a5.4 5.4 0 0 0 0-7.6z"/>',
    "home": '<path d="M3 11l9-8 9 8"/><path d="M5 10v11h14V10"/><path d="M9 21v-6h6v6"/>',
    "link": '<path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1 0l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1"/>',
    "map": '<path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3z"/><path d="M9 3v15"/><path d="M15 6v15"/>',
    "menu": '<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
    "more-horizontal": '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    "package": '<path d="M16.5 9.4L7.5 4.2"/><path d="M21 16V8l-9-5-9 5v8l9 5z"/><path d="M3.3 7.8L12 13l8.7-5.2"/><path d="M12 22V13"/>',
    "panel-left": '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    "phone": '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6.4 6.4l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"/>',
    "plus": '<path d="M12 5v14"/><path d="M5 12h14"/>',
    "printer": '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>',
    "refresh-cw": '<path d="M21 12a9 9 0 0 1-15.4 6.4L3 16"/><path d="M3 21v-5h5"/><path d="M3 12A9 9 0 0 1 18.4 5.6L21 8"/><path d="M21 3v5h-5"/>',
    "search": '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    "send": '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
    "settings": '<path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1A2 2 0 1 1 4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7A2 2 0 1 1 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3.1V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1A2 2 0 1 1 19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.1a2 2 0 1 1 0 4H21a1.7 1.7 0 0 0-1.6 1z"/>',
    "share-2": '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4"/><path d="M15.4 6.5l-6.8 4"/>',
    "shield": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    "shuffle": '<path d="M16 3h5v5"/><path d="M4 20l17-17"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',
    "sparkles": '<path d="M12 3l1.4 4.2L18 9l-4.6 1.8L12 15l-1.4-4.2L6 9l4.6-1.8z"/><path d="M5 14l.7 2.1L8 17l-2.3.9L5 20l-.7-2.1L2 17l2.3-.9z"/><path d="M19 14l.7 2.1L22 17l-2.3.9L19 20l-.7-2.1L16 17l2.3-.9z"/>',
    "sun": '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.9 4.9l1.4 1.4"/><path d="M17.7 17.7l1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.9 19.1l1.4-1.4"/><path d="M17.7 6.3l1.4-1.4"/>',
    "trash": '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 15H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>',
    "upload": '<path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
    "users": '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>'
  };

  const state = {
    favorites: WWUtils.getStored("favorites", null),
    compare: WWUtils.getStored("compare", []),
    pinnedProducts: WWUtils.getStored("pinned-products", []),
    pinnedManufacturers: WWUtils.getStored("pinned-manufacturers", []),
    pinnedCatalogs: WWUtils.getStored("pinned-catalogs", []),
    productFilters: { category: "All", favorite: false, manufacturer: "", material: "", diameter: "", pressureClass: "" },
    catalogFilters: { query: "", category: "All", sort: "updated", favoritesOnly: false },
    crossReferenceFilters: { query: "", manufacturer: "All", category: "All", verification: "All" },
    knowledgeUploadQuery: "",
    knowledgeProductQuery: "",
    universalQuery: "",
    materialList: WWUtils.getStored("material-builder-list", []),
    manufacturerQuery: "",
    productsQuery: "",
    activeBrainContext: WWUtils.getStored("brain-active-context", null),
    conversations: WWUtils.getStored("brain-conversations", null),
    activeConversationId: WWUtils.getStored("brain-active-conversation", null)
  };

  if (!state.favorites) {
    state.favorites = WaterWorksData.products.filter(function (item) { return item.favorite; }).map(function (item) { return item.id; });
    WWUtils.setStored("favorites", state.favorites);
  }
  if (!state.conversations) {
    state.conversations = WaterWorksBrain.seedConversations();
    state.activeConversationId = state.conversations[0].id;
    persistBrain();
  }

  function persistState() {
    WWUtils.setStored("favorites", state.favorites);
    WWUtils.setStored("compare", state.compare);
    WWUtils.setStored("pinned-products", state.pinnedProducts);
    WWUtils.setStored("pinned-manufacturers", state.pinnedManufacturers);
    WWUtils.setStored("pinned-catalogs", state.pinnedCatalogs);
    WWUtils.setStored("material-builder-list", state.materialList);
  }

  function persistBrain() {
    WWUtils.setStored("brain-conversations", state.conversations);
    WWUtils.setStored("brain-active-conversation", state.activeConversationId);
  }

  function isFavorite(id) {
    return state.favorites.indexOf(id) !== -1;
  }

  function isCompared(id) {
    return state.compare.indexOf(id) !== -1;
  }

  function isPinnedProduct(id) {
    return state.pinnedProducts.indexOf(id) !== -1;
  }

  function isPinnedManufacturer(id) {
    return state.pinnedManufacturers.indexOf(id) !== -1;
  }

  function isPinnedCatalog(id) {
    return state.pinnedCatalogs.indexOf(id) !== -1;
  }

  function icon(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (icons[name] || icons.package) + "</svg>";
  }

  function renderIcons(root) {
    (root || document).querySelectorAll("[data-icon]").forEach(function (node) {
      node.innerHTML = icon(node.getAttribute("data-icon"));
    });
  }

  function toast(message) {
    const stack = WWUtils.byId("toastStack");
    if (!stack) return;
    const node = document.createElement("div");
    node.className = "toast";
    node.innerHTML = '<span data-icon="check"></span><span>' + WWUtils.escapeHtml(message) + "</span>";
    stack.appendChild(node);
    renderIcons(node);
    window.setTimeout(function () {
      node.classList.add("is-leaving");
      window.setTimeout(function () { node.remove(); }, 220);
    }, 2600);
  }

  function navigate(path) {
    window.location.hash = "#" + path;
  }

  function productArt(product) {
    const src = product.productImage || product.image || "assets/images/products/placeholder.svg";
    return '<div class="product-art product-art--' + WWUtils.slug(product.category) + '"><img class="product-image" src="' + WWUtils.escapeHtml(src) + '" alt="' + WWUtils.escapeHtml(product.name) + '" loading="lazy" onerror="this.onerror=null;this.src=\'assets/images/products/placeholder.svg\';"></div>';
  }

  function logoImage(src, alt, className) {
    return '<img class="' + (className || "logo-image") + '" src="' + WWUtils.escapeHtml(src || "assets/images/logos/placeholder.svg") + '" alt="' + WWUtils.escapeHtml(alt || "Manufacturer logo") + '" loading="lazy" onerror="this.onerror=null;this.src=\'assets/images/logos/placeholder.svg\';">';
  }

  function makerLogo(maker, large) {
    return '<span class="maker-logo' + (large ? " large" : "") + '">' + logoImage(maker.logoPath, maker.name, "maker-logo__img") + '</span>';
  }

  function productCard(product, query, compact) {
    return [
      '<article class="product-card' + (compact ? " product-card--compact" : "") + '" data-product-id="' + product.id + '">',
      '<a class="product-card__visual" href="#/products/' + product.id + '">' + productArt(product) + '</a>',
      '<div class="product-card__body">',
      '<div class="product-card__topline"><span class="category-pill">' + WWUtils.escapeHtml(product.category) + '</span><span class="product-maker-logo">' + logoImage(product.manufacturerLogo, product.manufacturer, "product-maker-logo__img") + '</span>',
      '<button class="icon-button product-fav ' + (isFavorite(product.id) ? "is-active" : "") + '" data-product-action="favorite" aria-label="Favorite"><span data-icon="heart"></span></button></div>',
      '<a href="#/products/' + product.id + '"><h3>' + WaterWorksSearch.highlight(product.name, query || "") + '</h3></a>',
      '<p>' + WaterWorksSearch.highlight(product.description, query || "") + '</p>',
      '<dl class="product-meta product-meta--clean">',
      meta("Manufacturer", product.manufacturer),
      meta("Part #", product.partNumber),
      '</dl>',
      '<div class="product-card__actions">',
      '<span class="category-pill">' + WWUtils.escapeHtml(product.category) + '</span>',
      '<button class="primary-button" data-product-action="details"><span data-icon="external-link"></span> Product Intelligence</button>',
      '</div></div></article>'
    ].join("");
  }

  function meta(label, value) {
    return '<div><dt>' + WWUtils.escapeHtml(label) + '</dt><dd>' + WWUtils.escapeHtml(value) + '</dd></div>';
  }

  function setActiveNav(path) {
    document.querySelectorAll("[data-nav-path]").forEach(function (link) {
      const navPath = link.getAttribute("data-nav-path");
      const nested = ["/products", "/catalogs", "/manufacturers"].indexOf(navPath) !== -1 && path.indexOf(navPath + "/") === 0;
      link.classList.toggle("is-active", path === navPath || nested);
    });
  }

  function renderNav() {
    const nav = WWUtils.byId("sidebarNav");
    if (!nav) return;
    nav.innerHTML = WaterWorksData.pages.map(function (page) {
      return '<a class="nav-link" href="#' + page.path + '" data-nav-path="' + page.path + '"><span class="nav-link__icon" data-icon="' + page.icon + '"></span><span class="nav-link__label">' + WWUtils.escapeHtml(page.label) + '</span></a>';
    }).join("");
    renderIcons(nav);
  }

  function isMobileSidebarLayout() {
    return window.matchMedia("(max-width: 1060px)").matches;
  }

  function toggleSidebar(force) {
    const shell = document.querySelector(".app-shell");
    const current = shell.getAttribute("data-sidebar-state");
    const next = force || (current === "collapsed" ? "expanded" : "collapsed");
    shell.setAttribute("data-sidebar-state", next);
    if (!isMobileSidebarLayout()) WWUtils.setStored("sidebar-state", next);
  }

  function syncSidebarForViewport() {
    const saved = WWUtils.getStored("sidebar-state", "expanded");
    toggleSidebar(isMobileSidebarLayout() ? "collapsed" : saved);
  }

  function addRecentSearch(query) {
    const clean = query.trim();
    if (!clean) return;
    WWUtils.pushRecent("recent-searches", { id: WWUtils.slug(clean), title: clean, path: "/products", icon: "search", type: "Recent Search" }, "id", 12);
  }

  function addRecentViewed(product) {
    WWUtils.pushRecent("recent-viewed-products", { id: product.id, title: product.name, subtitle: product.manufacturer + " - " + product.partNumber, path: "/products/" + product.id, icon: "package", type: "Recently Viewed" }, "id", 12);
  }

  function openBrainWithProduct(productId, prompt) {
    const product = WaterWorksData.byId[productId];
    if (!product) return;
    const clean = prompt || "Explain this product";
    const context = { productId: product.id };
    state.activeBrainContext = context;
    WWUtils.setStored("brain-active-context", context);
    WWUtils.pushRecent("pending-brain-prompt", { id: "prompt", title: clean, productId: product.id }, "id", 1);
    navigate("/brain");
  }

  function scrollToProductSection(sectionId) {
    const node = WWUtils.byId(sectionId);
    if (node) node.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function toggleProductFavorite(id) {
    if (!id) return;
    state.favorites = isFavorite(id) ? state.favorites.filter(function (item) { return item !== id; }) : state.favorites.concat(id);
    persistState();
    toast(isFavorite(id) ? "Saved to favorites." : "Removed from favorites.");
    WWRouter.refresh();
  }

  function togglePinnedProduct(id) {
    if (!id) return;
    state.pinnedProducts = isPinnedProduct(id) ? state.pinnedProducts.filter(function (item) { return item !== id; }) : WWUtils.unique([id].concat(state.pinnedProducts)).slice(0, 8);
    persistState();
    toast(isPinnedProduct(id) ? "Pinned product." : "Unpinned product.");
    WWRouter.refresh();
  }

  function togglePinnedManufacturer(id) {
    if (!id) return;
    state.pinnedManufacturers = isPinnedManufacturer(id) ? state.pinnedManufacturers.filter(function (item) { return item !== id; }) : WWUtils.unique([id].concat(state.pinnedManufacturers)).slice(0, 8);
    persistState();
    toast(isPinnedManufacturer(id) ? "Pinned manufacturer." : "Unpinned manufacturer.");
    WWRouter.refresh();
  }

  function togglePinnedCatalog(id) {
    if (!id) return;
    state.pinnedCatalogs = isPinnedCatalog(id) ? state.pinnedCatalogs.filter(function (item) { return item !== id; }) : WWUtils.unique([id].concat(state.pinnedCatalogs)).slice(0, 8);
    persistState();
    toast(isPinnedCatalog(id) ? "Pinned catalog." : "Unpinned catalog.");
    WWRouter.refresh();
  }

  function addProductWorkflowRecent(button, type, message) {
    const id = button && button.getAttribute("data-product-id");
    const product = id && WaterWorksData.byId[id];
    if (!product) return;
    WWUtils.pushRecent("product-workflow-actions", {
      id: type + "-" + product.id,
      title: product.name,
      subtitle: message,
      path: "/products/" + product.id,
      icon: "check-circle",
      type: "Workflow"
    }, "id", 12);
    toast(message);
  }

  function addToMaterialBuilder(button) {
    const id = button && button.getAttribute("data-product-id");
    const product = id && WaterWorksData.byId[id];
    if (!product) return;
    const existing = state.materialList.find(function (item) { return item.productId === id; });
    if (existing) existing.quantity += 1;
    else {
      state.materialList.push({
        productId: id,
        quantity: 1,
        addedAt: WWUtils.formatDateTime(new Date()),
        source: "Product Intelligence"
      });
    }
    persistState();
    addProductWorkflowRecent(button, "material-list", "Added to material list.");
    if (document.body.getAttribute("data-current-page") === "quotes") renderMaterialBuilder();
  }

  function changeMaterialQuantity(productId, delta) {
    const item = state.materialList.find(function (entry) { return entry.productId === productId; });
    if (!item) return;
    item.quantity = Math.max(1, Number(item.quantity || 1) + delta);
    persistState();
    renderMaterialBuilder();
  }

  function removeMaterialItem(productId) {
    state.materialList = state.materialList.filter(function (entry) { return entry.productId !== productId; });
    persistState();
    renderMaterialBuilder();
    toast("Item removed from material list.");
  }

  function exportMaterialBuilder() {
    const rows = state.materialList.map(function (entry) {
      const product = WaterWorksData.byId[entry.productId];
      return product ? [entry.quantity, product.partNumber, product.name, product.manufacturer, product.category].join(",") : "";
    }).filter(Boolean);
    const text = ["Qty,Part Number,Product,Manufacturer,Category"].concat(rows).join("\n");
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    toast("Material list CSV copied.");
  }

  function openProductDocument(button, fallbackTitle) {
    const id = button && button.getAttribute("data-product-id");
    const product = id && WaterWorksData.byId[id];
    const title = (button && button.getAttribute("data-doc-title")) || fallbackTitle || "Document";
    const viewer = WWUtils.byId("productDocumentViewer");
    if (viewer && product) {
      viewer.innerHTML = '<div class="document-preview"><span data-icon="file-text"></span><strong>' + WWUtils.escapeHtml(title) + '</strong><p>' + WWUtils.escapeHtml(product.name + " - " + product.catalog + " / Page " + product.catalogPage) + '</p><small>Embedded document viewer placeholder ready for PDF rendering and Electron file handlers.</small></div>';
      renderIcons(viewer);
      viewer.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    toast(title + " opened inside WaterWorks Hub.");
  }

  function toggleNotificationCenter() {
    const panel = WWUtils.byId("notificationCenter");
    if (!panel) return;
    panel.hidden = !panel.hidden;
    renderNotificationCenter();
  }

  function bindShell() {
    syncSidebarForViewport();
    let lastMobileSidebarLayout = isMobileSidebarLayout();
    const refreshSidebarForViewport = WWUtils.debounce(function () {
      const currentMobileSidebarLayout = isMobileSidebarLayout();
      if (currentMobileSidebarLayout !== lastMobileSidebarLayout) {
        syncSidebarForViewport();
        lastMobileSidebarLayout = currentMobileSidebarLayout;
      }
    }, 120);
    window.addEventListener("resize", refreshSidebarForViewport);
    window.setTimeout(function () {
      if (isMobileSidebarLayout()) toggleSidebar("collapsed");
      lastMobileSidebarLayout = isMobileSidebarLayout();
    }, 0);

    document.addEventListener("click", function (event) {
      const route = event.target.closest("[data-route]");
      if (route) {
        event.preventDefault();
        navigate(route.getAttribute("data-route"));
        return;
      }

      const commandPath = event.target.closest("[data-command-path]");
      if (commandPath) {
        event.preventDefault();
        const query = commandPath.getAttribute("data-search-query");
        if (query) state.productsQuery = query;
        executeCommand(commandPath.getAttribute("data-command-path"));
        return;
      }

      const brainPrompt = event.target.closest("[data-brain-prompt]");
      if (brainPrompt) {
        event.preventDefault();
        const prompt = brainPrompt.getAttribute("data-brain-prompt");
        if (document.body.getAttribute("data-current-page") === "brain") {
          sendBrainPrompt(prompt);
        } else {
          WWUtils.pushRecent("pending-brain-prompt", { id: "prompt", title: prompt }, "id", 1);
          navigate("/brain");
        }
        return;
      }

      const productBrainPrompt = event.target.closest("[data-product-brain-prompt]");
      if (productBrainPrompt) {
        event.preventDefault();
        const productId = productBrainPrompt.getAttribute("data-product-id");
        const prompt = productBrainPrompt.getAttribute("data-product-brain-prompt");
        openBrainWithProduct(productId, prompt);
        return;
      }

      const copyMessage = event.target.closest("[data-copy-message]");
      if (copyMessage) {
        const conversation = activeConversation();
        const lastAssistant = conversation && conversation.messages.slice().reverse().find(function (message) { return message.role === "assistant"; });
        if (lastAssistant && navigator.clipboard) navigator.clipboard.writeText(lastAssistant.content);
        toast("Message copied.");
        return;
      }

      const catalogButton = event.target.closest("[data-catalog-action]");
      if (catalogButton) {
        handleCatalogAction(catalogButton, event);
        return;
      }

      const productButton = event.target.closest("[data-product-action]");
      if (productButton) {
        handleProductAction(productButton, event);
        return;
      }

      const xrefButton = event.target.closest("[data-xref-action]");
      if (xrefButton) {
        handleCrossReferenceAction(xrefButton, event);
        return;
      }

      const action = event.target.closest("[data-action]");
      if (!action) return;
      handleAction(action.getAttribute("data-action"), action, event);
    });

    document.addEventListener("keydown", function (event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openCommandPalette();
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "b") {
        event.preventDefault();
        navigate("/brain");
      }
      if (event.key === "Escape") closeCommandPalette();
    });
  }

  function handleAction(action, element, event) {
    const actions = {
      "toggle-sidebar": function () { toggleSidebar(); },
      "open-sidebar": function () { toggleSidebar("expanded"); },
      "close-sidebar": function () { toggleSidebar("collapsed"); },
      "open-command-palette": openCommandPalette,
      "close-command-palette": closeCommandPalette,
      "show-help": function () { toast("Help center placeholder ready for Alpha docs."); },
      "show-notifications": toggleNotificationCenter,
      "notifications-read": function () { if (window.NotificationCenterService) NotificationCenterService.markAllRead(); renderNotificationCenter(); toast("Notifications marked read."); },
      "toggle-theme": function () {
        const next = window.ThemeService ? ThemeService.cycle() : { preference: "system", resolved: "light" };
        toast("Theme set to " + next.preference + " (" + next.resolved + ").");
      },
      "workspace-menu": function () { toast("Workspace selector ready for multi-account support."); },
      "profile-menu": function () { toast("Profile menu ready for account controls."); },
      "workspace-ask-brain": function () { navigate("/brain"); },
      "show-status": function () { toast("All systems operational. Catalog sync 99.9%, Hub AI ready."); },
      "clear-recent-searches": function () { WWUtils.setStored("recent-searches", []); renderRecentSearches(); toast("Recent searches cleared."); },
      "catalog-import": function () {
        navigate("/knowledge");
        toast("Knowledge Center import queue opened.");
      },
      "knowledge-browse-files": function () { const input = WWUtils.byId("knowledgeFileInput"); if (input) input.click(); },
      "knowledge-refresh": function () { renderKnowledgeCenter(); toast("Knowledge Center refreshed."); },
      "knowledge-import-retry": function (button) { if (window.KnowledgeCenterService) KnowledgeCenterService.retryImport(button.getAttribute("data-import-id")); renderKnowledgeCenter(); },
      "knowledge-import-cancel": function (button) { if (window.KnowledgeCenterService) KnowledgeCenterService.cancelImport(button.getAttribute("data-import-id")); renderKnowledgeCenter(); toast("Import canceled."); },
      "knowledge-import-resume": function (button) { if (window.KnowledgeCenterService) KnowledgeCenterService.resumeImport(button.getAttribute("data-import-id")); renderKnowledgeCenter(); toast("Import resumed."); },
      "knowledge-import-delete": function (button) { if (window.KnowledgeCenterService) KnowledgeCenterService.deleteImport(button.getAttribute("data-import-id")); renderKnowledgeCenter(); toast("Import removed."); },
      "knowledge-import-replace": function (button) { if (window.KnowledgeCenterService) KnowledgeCenterService.replaceVersion(button.getAttribute("data-import-id")); renderKnowledgeCenter(); toast("Replacement workflow queued."); },
      "knowledge-import-finish": function (button) { if (window.KnowledgeCenterService) KnowledgeCenterService.finishImport(button.getAttribute("data-import-id")); renderKnowledgeCenter(); toast("Import summary finished."); },
      "knowledge-review-products": function (button) {
        state.productsQuery = button.getAttribute("data-query") || "";
        state.productFilters.category = "All";
        state.productFilters.favorite = false;
        navigate("/products");
      },
      "knowledge-open-catalog": function (button) {
        const id = button.getAttribute("data-catalog-id");
        if (id) navigate("/catalogs/" + id);
        else navigate("/catalogs");
      },
      "knowledge-review-approve": function (button) { if (window.KnowledgeCenterService) KnowledgeCenterService.approveReview(button.getAttribute("data-review-id")); renderKnowledgeCenter(); toast("Knowledge approved and published."); },
      "knowledge-review-reject": function (button) { if (window.KnowledgeCenterService) KnowledgeCenterService.rejectReview(button.getAttribute("data-review-id")); renderKnowledgeCenter(); toast("Review item rejected."); },
      "compare-selected": handleCompareSelected,
      "xref-import": function () { toast(window.CrossReferenceImporter ? CrossReferenceImporter.describe() : "Cross reference importer placeholder ready."); },
      "xref-clear-history": function () { if (window.CrossReferenceHistory) CrossReferenceHistory.clear(); renderCrossReferenceHistory(); toast("Cross reference history cleared."); },
      "simulate-add-product": function () { toast("Product creation form placeholder opened."); },
      "workflow-cross-reference": function (button) { navigate("/crossreferences"); toast("Cross Reference Engine opened."); },
      "workflow-view-suppliers": function () { scrollToProductSection("supplier-intelligence"); },
      "workflow-contact-supplier": function (button) { toast("Supplier contact workflow ready for " + (button.getAttribute("data-supplier-name") || "this branch") + "."); },
      "workflow-download-spec": function (button) { openProductDocument(button, "Specification Sheet"); },
      "workflow-open-catalog": function (button) {
        const id = button.getAttribute("data-catalog-id");
        if (id && window.WaterWorksCatalogService && WaterWorksCatalogService.get(id)) navigate("/catalogs/" + id);
        else navigate("/catalogs");
      },
      "workflow-add-material": function (button) { addToMaterialBuilder(button); },
      "workflow-create-quote": function (button) { addProductWorkflowRecent(button, "quote-builder", "Quote workflow started."); navigate("/quotes"); },
      "workflow-save-project": function (button) { addProductWorkflowRecent(button, "project-save", "Saved to project workspace."); },
      "workflow-favorite": function (button) { toggleProductFavorite(button.getAttribute("data-product-id")); },
      "workflow-pin-product": function (button) { togglePinnedProduct(button.getAttribute("data-product-id")); },
      "workflow-pin-manufacturer": function (button) { togglePinnedManufacturer(button.getAttribute("data-manufacturer-id")); },
      "workflow-pin-catalog": function (button) { togglePinnedCatalog(button.getAttribute("data-catalog-id")); },
      "product-doc-open": function (button) { openProductDocument(button); },
      "material-quantity-inc": function (button) { changeMaterialQuantity(button.getAttribute("data-product-id"), 1); },
      "material-quantity-dec": function (button) { changeMaterialQuantity(button.getAttribute("data-product-id"), -1); },
      "material-remove": function (button) { removeMaterialItem(button.getAttribute("data-product-id")); },
      "material-clear": function () { state.materialList = []; persistState(); renderMaterialBuilder(); toast("Material list cleared."); },
      "material-export": function () { exportMaterialBuilder(); },
      "material-print": function () { window.print(); },
      "material-save": function () { toast("Material list saved to workspace."); },
      "material-link-project": function () { navigate("/projects"); toast("Choose a project for this material list."); },
      "module-action": function () { toast("Module action queued. This surface is ready for production workflow wiring."); },
      "brain-new-chat": createConversation,
      "brain-rename": renameConversation,
      "brain-delete": deleteConversation,
      "brain-export": exportConversation,
      "brain-import": function () { toast("Import conversation placeholder ready for file picker integration."); },
      "brain-regenerate": regenerateLast,
      "brain-clear": clearConversation
    };
    if (actions[action]) actions[action](element, event);
  }

  function handleProductAction(button, event) {
    event.preventDefault();
    const card = button.closest("[data-product-id]");
    const id = card && card.getAttribute("data-product-id");
    const product = WaterWorksData.byId[id];
    if (!product) return;
    const action = button.getAttribute("data-product-action");
    if (action === "favorite") {
      toggleProductFavorite(id);
    }
    if (action === "compare") {
      state.compare = isCompared(id) ? state.compare.filter(function (item) { return item !== id; }) : WWUtils.unique(state.compare.concat(id)).slice(0, 4);
      persistState();
      toast(isCompared(id) ? "Added to compare." : "Removed from compare.");
      WWRouter.refresh();
    }
    if (action === "details") navigate("/products/" + id);
    if (action === "print") toast("Print package prepared for " + product.name + ".");
    if (action === "share") {
      const url = location.href.split("#")[0] + "#/products/" + id;
      if (navigator.clipboard) navigator.clipboard.writeText(url);
      toast("Product link copied.");
    }
  }

  function handleCatalogAction(button, event) {
    event.preventDefault();
    const card = button.closest("[data-catalog-id]");
    const id = card && card.getAttribute("data-catalog-id");
    const catalog = id && WaterWorksCatalogService.get(id);
    const action = button.getAttribute("data-catalog-action");
    if (!catalog) return;
    if (action === "favorite") {
      WaterWorksCatalogService.toggleFavorite(id);
      toast(WaterWorksCatalogService.isFavorite(id) ? "Catalog saved to favorites." : "Catalog removed from favorites.");
      if (document.body.getAttribute("data-current-page") === "catalogs") renderCatalogDashboard();
      if (document.body.getAttribute("data-current-page") === "catalogviewer") renderCatalogViewer(id);
    }
    if (action === "open") navigate("/catalogs/" + id);
    if (action === "download") toast("Catalog download placeholder prepared for " + catalog.title + ".");
  }

  function handleCrossReferenceAction(button, event) {
    event.preventDefault();
    if (!window.CrossReferenceService) return;
    const id = button.getAttribute("data-xref-id");
    const entry = CrossReferenceService.get(id);
    if (!entry) return;
    const action = button.getAttribute("data-xref-action");
    if (action === "copy") {
      const text = JSON.stringify(entry, null, 2);
      if (navigator.clipboard) navigator.clipboard.writeText(text);
      toast("Cross reference copied.");
    }
    if (action === "view") {
      CrossReferenceHistory.record(entry);
      renderCrossReferenceHistory();
      toast(entry.name + " added to review history.");
    }
  }

  function renderWorkspace() {
    renderContinueWorking();
    renderRecentProjects();
    renderActivity();
    renderQuickActions();
    renderRecentSearches();
    renderRecentProductsWidget();
    renderPinnedProductsWidget();
    renderFavoriteManufacturersWidget();
    renderDashboardNotifications();
    renderDashboardImportQueue();
    renderDashboardBrainActivity();
    renderFavorites();
    renderStats();
    renderWorkspaceBrainMini();
    bindWorkspaceSearch();
  }

  function renderContinueWorking() {
    const host = WWUtils.byId("continueWorkingList");
    if (!host) return;
    host.innerHTML = WaterWorksData.projects.slice(0, 3).map(function (project) {
      return '<button class="work-row" data-route="/projects"><span class="square-icon soft" data-icon="folder-kanban"></span><span><strong>' + WWUtils.escapeHtml(project.name) + '</strong><small>' + WWUtils.escapeHtml(project.updated) + '</small></span><span class="mini-progress" style="--progress:' + project.progress + '%"><i></i></span><b>' + project.progress + '%</b></button>';
    }).join("");
    renderIcons(host);
  }

  function renderRecentProjects() {
    const host = WWUtils.byId("recentProjectsList");
    if (!host) return;
    host.innerHTML = WaterWorksData.projects.slice(1, 4).map(function (project) {
      return '<button class="project-row" data-route="/projects"><span><strong>' + WWUtils.escapeHtml(project.name) + '</strong><small>' + WWUtils.escapeHtml(project.updated) + '</small></span><span data-icon="chevron-right"></span></button>';
    }).join("");
    renderIcons(host);
  }

  function renderActivity() {
    const host = WWUtils.byId("activityFeed");
    if (!host) return;
    host.innerHTML = WaterWorksData.activities.map(function (activity) {
      return '<article class="activity-row"><span class="activity-icon" data-icon="' + activity.icon + '"></span><span><strong>' + WWUtils.escapeHtml(activity.title) + '</strong><small>' + WWUtils.escapeHtml(activity.meta) + '</small></span><time>' + WWUtils.escapeHtml(activity.time) + '</time></article>';
    }).join("");
    renderIcons(host);
  }

  function renderQuickActions() {
    const host = WWUtils.byId("quickActions");
    if (!host) return;
    const items = [
      ["Build BOM", "calculator", "/quotes"],
      ["Ask AI", "sparkles", "/brain"],
      ["Knowledge Center", "archive", "/knowledge"],
      ["Cross Reference", "shuffle", "/crossreferences"]
    ];
    host.innerHTML = items.map(function (item) {
      return '<button data-route="' + item[2] + '"><span data-icon="' + item[1] + '"></span><strong>' + item[0] + '</strong></button>';
    }).join("");
    renderIcons(host);
  }

  function renderRecentSearches() {
    const host = WWUtils.byId("recentSearchesList");
    if (!host) return;
    const searches = WWUtils.getStored("recent-searches", []);
    host.innerHTML = searches.length ? searches.map(function (item) {
      return '<button data-command-path="' + item.path + '" data-search-query="' + WWUtils.escapeHtml(item.title) + '">' + WWUtils.escapeHtml(item.title) + '</button>';
    }).join("") : '<div class="empty-inline">Search history will appear here.</div>';
  }

  function dashboardRow(item) {
    return '<button class="project-row" data-route="' + WWUtils.escapeHtml(item.path || "/dashboard") + '"><span><strong>' + WWUtils.escapeHtml(item.title) + '</strong><small>' + WWUtils.escapeHtml(item.subtitle || item.type || "Workspace") + '</small></span><span data-icon="chevron-right"></span></button>';
  }

  function renderRecentProductsWidget() {
    const host = WWUtils.byId("recentProductsList");
    if (!host) return;
    const items = WWUtils.getStored("recent-viewed-products", []).slice(0, 4);
    host.innerHTML = items.length ? items.map(dashboardRow).join("") : '<div class="empty-inline">Products you open will appear here.</div>';
    renderIcons(host);
  }

  function renderPinnedProductsWidget() {
    const host = WWUtils.byId("pinnedProductsList");
    if (!host) return;
    const items = state.pinnedProducts.map(function (id) {
      const product = WaterWorksData.byId[id];
      return product ? { title: product.name, subtitle: product.manufacturer + " - " + product.partNumber, path: "/products/" + product.id } : null;
    }).filter(Boolean).slice(0, 4);
    host.innerHTML = items.length ? items.map(dashboardRow).join("") : '<div class="empty-inline">Pin products from the workflow panel.</div>';
    renderIcons(host);
  }

  function renderFavoriteManufacturersWidget() {
    const host = WWUtils.byId("favoriteManufacturersList");
    if (!host) return;
    const makers = (WaterWorksData.manufacturers || []).slice(0, 4).map(function (maker) {
      return { title: maker.name, subtitle: (maker.specifications || []).slice(0, 2).join(", ") || maker.description, path: "/manufacturers/" + maker.id };
    });
    host.innerHTML = makers.map(dashboardRow).join("");
    renderIcons(host);
  }

  function renderDashboardNotifications() {
    const host = WWUtils.byId("dashboardNotificationsList");
    if (!host || !window.NotificationCenterService) return;
    const items = NotificationCenterService.list().slice(0, 4).map(function (item) {
      return { title: item.title, subtitle: item.type + " - " + item.time, path: "/dashboard" };
    });
    host.innerHTML = items.length ? items.map(dashboardRow).join("") : '<div class="empty-inline">No notifications yet.</div>';
    renderIcons(host);
  }

  function renderDashboardImportQueue() {
    const host = WWUtils.byId("dashboardImportQueue");
    if (!host || !window.KnowledgeCenterService) return;
    const imports = KnowledgeCenterService.recentImports(4).map(function (item) {
      return { title: item.name, subtitle: item.stage + " - " + Number(item.progress || 0) + "%", path: "/knowledge" };
    });
    host.innerHTML = imports.length ? imports.map(dashboardRow).join("") : '<div class="empty-inline">Recent catalog imports will appear here.</div>';
    renderIcons(host);
  }

  function renderDashboardBrainActivity() {
    const host = WWUtils.byId("dashboardBrainActivity");
    if (!host || !window.BrainHistory) return;
    const items = BrainHistory.all().slice(0, 4).map(function (entry) {
      return { title: entry.title, subtitle: entry.prompt + " - " + entry.confidence + "%", path: "/brain" };
    });
    host.innerHTML = items.length ? items.map(dashboardRow).join("") : '<div class="empty-inline">Brain activity will appear after questions.</div>';
    renderIcons(host);
  }

  function renderFavorites() {
    const host = WWUtils.byId("favoriteProductsGrid");
    if (!host) return;
    const favorites = state.favorites.map(function (id) { return WaterWorksData.byId[id]; }).filter(Boolean).slice(0, 4);
    host.innerHTML = favorites.length ? favorites.map(function (product) { return productCard(product, "", true); }).join("") : '<div class="empty-inline">Favorite products will appear here.</div>';
    renderIcons(host);
  }

  function renderStats() {
    const host = WWUtils.byId("statsFooter");
    if (!host) return;
    host.innerHTML = WaterWorksData.stats.map(function (stat) {
      return '<article class="stat-tile"><span data-icon="' + stat.icon + '"></span><strong>' + stat.value + '</strong><small>' + WWUtils.escapeHtml(stat.label) + '</small></article>';
    }).join("");
    renderIcons(host);
  }

  function renderWorkspaceBrainMini() {
    const host = WWUtils.byId("workspaceBrainMini");
    if (!host) return;
    const prompts = ((window.BrainSuggestions && BrainSuggestions.prompts) || WaterWorksBrain.suggestedPrompts).slice(0, 4);
    host.innerHTML = '<div class="brain-mini-prompts">' + prompts.map(function (prompt) {
      return '<button data-brain-prompt="' + WWUtils.escapeHtml(prompt) + '">' + WWUtils.escapeHtml(prompt) + '</button>';
    }).join("") + '</div><form class="mini-brain-form" data-mini-brain-form><input placeholder="Ask WaterWorks Hub AI..."><button class="icon-button"><span data-icon="send"></span></button></form>';
    renderIcons(host);
    const form = host.querySelector("[data-mini-brain-form]");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const input = form.querySelector("input");
      const prompt = input.value.trim() || "Find an 8 inch MJ Tee";
      WWUtils.pushRecent("pending-brain-prompt", { id: "prompt", title: prompt }, "id", 1);
      navigate("/brain");
    });
  }

  function renderNotificationCenter() {
    const list = WWUtils.byId("notificationList");
    const badge = WWUtils.byId("notificationBadge");
    if (!window.NotificationCenterService) return;
    const notifications = NotificationCenterService.list();
    if (badge) {
      const count = NotificationCenterService.unreadCount();
      badge.textContent = String(count);
      badge.hidden = count === 0;
    }
    if (list) {
      list.innerHTML = notifications.map(function (notification) {
        return '<article class="notification-row' + (notification.read ? "" : " is-unread") + '"><span data-icon="' + WWUtils.escapeHtml(notification.icon || "bell") + '"></span><div><strong>' + WWUtils.escapeHtml(notification.title) + '</strong><p>' + WWUtils.escapeHtml(notification.body) + '</p><small>' + WWUtils.escapeHtml(notification.type + " - " + notification.time) + '</small></div></article>';
      }).join("") || '<div class="empty-inline">No notifications yet.</div>';
      renderIcons(list);
    }
  }

  function bindWorkspaceSearch() {
    const form = document.querySelector("[data-workspace-search-form]");
    const input = WWUtils.byId("workspaceSearchInput");
    const results = WWUtils.byId("workspaceSearchResults");
    if (!form || !input || !results) return;
    const render = WWUtils.debounce(function () {
      const query = input.value.trim();
      if (!query) {
        results.hidden = true;
        results.innerHTML = "";
        return;
      }
      const matches = WaterWorksSearch.searchProducts(query, { limit: 4 });
      results.hidden = false;
      results.innerHTML = matches.map(function (match) {
        const product = match.item;
        return '<button class="inline-result" data-route="/products/' + product.id + '"><strong>' + WaterWorksSearch.highlight(product.name, query) + '</strong><small>' + WWUtils.escapeHtml(product.manufacturer + " - " + product.partNumber) + '</small></button>';
      }).join("") || '<div class="empty-inline">No matches yet.</div>';
    }, 80);
    input.addEventListener("input", render);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      addRecentSearch(input.value);
      render();
    });
  }

  function initProducts() {
    renderProductFilters();
    const input = WWUtils.byId("productsSearchInput");
    if (input) input.value = state.productsQuery;
    renderProductResults();
    bindProducts();
  }

  function renderProductFilters() {
    const strip = WWUtils.byId("productFilterStrip");
    const advanced = WWUtils.byId("advancedFilters");
    if (!strip || !advanced) return;
    strip.innerHTML = ["All"].concat(WaterWorksData.categories).map(function (category) {
      return '<button class="filter-chip ' + (state.productFilters.category === category && !state.productFilters.favorite ? "is-active" : "") + '" data-filter-category="' + category + '">' + category + '</button>';
    }).join("") + '<button class="filter-chip ' + (state.productFilters.favorite ? "is-active" : "") + '" data-filter-favorite="true"><span data-icon="heart"></span> Favorites</button>';

    advanced.innerHTML = filterSelect("manufacturer", "Manufacturer", uniqueProduct("manufacturer")) +
      filterSelect("material", "Material", uniqueProduct("material")) +
      filterSelect("diameter", "Diameter", uniqueProduct("diameter")) +
      filterSelect("pressureClass", "Pressure Class", uniqueProduct("pressureClass"));
    renderIcons(strip);
  }

  function uniqueProduct(field) {
    return WWUtils.unique(WaterWorksData.products.map(function (product) { return product[field]; })).sort();
  }

  function filterSelect(field, label, values) {
    return '<label>' + label + '<select data-filter-field="' + field + '"><option value="">Any</option>' + values.map(function (value) {
      return '<option value="' + WWUtils.escapeHtml(value) + '"' + (state.productFilters[field] === value ? " selected" : "") + '>' + WWUtils.escapeHtml(value) + '</option>';
    }).join("") + '</select></label>';
  }

  function renderProductResults() {
    const host = WWUtils.byId("productResults");
    const count = WWUtils.byId("resultsCount");
    const summary = WWUtils.byId("catalogSummary");
    if (!host) return;
    const matches = WaterWorksSearch.searchProducts(state.productsQuery, { filters: state.productFilters, limit: 120 });
    if (count) count.textContent = matches.length + (matches.length === 1 ? " product" : " products");
    host.innerHTML = matches.length ? matches.map(function (match) { return productCard(match.item, state.productsQuery); }).join("") : '<div class="empty-state glass-panel"><span data-icon="search"></span><strong>No products found</strong><p>Try an abbreviation, part number, material, standard, size, or manufacturer.</p></div>';
    if (summary) {
      summary.innerHTML = WaterWorksData.categories.map(function (category) {
        const total = matches.filter(function (match) { return match.item.category === category; }).length;
        return total ? '<div><span>' + category + '</span><strong>' + total + '</strong></div>' : "";
      }).join("");
    }
    renderCompareTray();
    renderIcons(host);
  }

  function renderCompareTray() {
    const host = WWUtils.byId("compareTray");
    if (!host) return;
    host.innerHTML = '<strong>Compare Set</strong>' + (state.compare.length ? state.compare.map(function (id) {
      const product = WaterWorksData.byId[id];
      return product ? '<button data-route="/products/' + product.id + '">' + WWUtils.escapeHtml(product.name) + '</button>' : "";
    }).join("") : '<small>Select up to four products.</small>');
  }

  function bindProducts() {
    const input = WWUtils.byId("productsSearchInput");
    const form = document.querySelector("[data-products-search-form]");
    if (input && form) {
      const run = WWUtils.debounce(function () {
        state.productsQuery = input.value;
        addRecentSearch(input.value);
        renderProductResults();
      }, 80);
      input.addEventListener("input", run);
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        state.productsQuery = input.value;
        addRecentSearch(input.value);
        renderProductResults();
      });
    }
    const strip = WWUtils.byId("productFilterStrip");
    const advanced = WWUtils.byId("advancedFilters");
    if (strip) {
      strip.addEventListener("click", function (event) {
        const category = event.target.closest("[data-filter-category]");
        const favorite = event.target.closest("[data-filter-favorite]");
        if (category) {
          state.productFilters.category = category.getAttribute("data-filter-category");
          state.productFilters.favorite = false;
        }
        if (favorite) state.productFilters.favorite = !state.productFilters.favorite;
        renderProductFilters();
        renderProductResults();
      });
    }
    if (advanced) {
      advanced.addEventListener("change", function (event) {
        const field = event.target.getAttribute("data-filter-field");
        if (!field) return;
        state.productFilters[field] = event.target.value;
        renderProductResults();
      });
    }
  }

  function renderProductDetail(id) {
    const host = WWUtils.byId("productDetailHost");
    const product = WaterWorksData.byId[id];
    if (!host) return;
    if (!product) {
      host.innerHTML = '<div class="notfound-card glass-panel"><h1>Product not found</h1><p>This product does not exist in the local catalog.</p><button class="primary-button" data-route="/products">Back to Products</button></div>';
      return;
    }
    addRecentViewed(product);
    host.innerHTML = [
      '<div class="product-intelligence-shell" data-product-id="' + product.id + '">',
      '<main class="product-workflow-main">',
      productIntelligenceHero(product),
      productOverviewCards(product),
      productIntelligenceScores(product),
      productCrossReferenceSection(product),
      productSupplierSection(product),
      productCompatibleSection(product),
      productFrequentlyPurchasedSection(product),
      productDocumentsSection(product),
      productMunicipalSection(product),
      productBrainContextSection(product),
      '</main>',
      productWorkflowPanel(product),
      '</div>'
    ].join("");
    renderIcons(host);
  }

  function productIntelligenceHero(product) {
    return [
      '<section class="product-intel-hero glass-panel">',
      '<div class="product-intel-image">' + productArt(product) + '</div>',
      '<div class="product-intel-copy">',
      '<div class="detail-brand-row">' + logoImage(product.manufacturerLogo, product.manufacturer, "detail-brand-logo") + '<span class="category-pill">' + WWUtils.escapeHtml(product.category) + '</span><span class="category-pill soft">' + WWUtils.escapeHtml(product.subcategory) + '</span></div>',
      '<h1>' + WWUtils.escapeHtml(product.name) + '</h1>',
      '<p>' + WWUtils.escapeHtml(product.description) + '</p>',
      '<div class="product-intel-keyline"><strong>' + WWUtils.escapeHtml(product.partNumber) + '</strong><span>' + WWUtils.escapeHtml(product.manufacturer) + '</span><span>' + WWUtils.escapeHtml(product.catalog + " / Page " + product.catalogPage) + '</span></div>',
      '</div>',
      '</section>'
    ].join("");
  }

  function productOverviewCards(product) {
    return '<section class="product-intel-grid">' +
      productInfoCard("Product Details", "package", [
        ["Manufacturer", product.manufacturer],
        ["Part Number", product.partNumber],
        ["Category", product.category],
        ["Subcategory", product.subcategory],
        ["Material", product.material],
        ["Pressure Rating", product.pressureRating],
        ["Connection Type", product.connectionType],
        ["Available Sizes", WWUtils.formatList(product.sizes)],
        ["Weight", product.weight]
      ]) +
      productInfoCard("Catalog Source", "book-open", [
        ["Catalog", product.catalog],
        ["Catalog Page", "Page " + product.catalogPage],
        ["Catalog ID", product.catalogId],
        ["Source", product.catalogSource]
      ]) +
      productListCard("Specifications", "file-check", product.specifications || product.standards || []) +
      productListCard("Installation Notes", "shield", product.installationNotes || []) +
      '</section>';
  }

  function productKnowledgeScore(product) {
    if (product.knowledgeScore) return Number(product.knowledgeScore);
    if (window.KnowledgeCenterService) return KnowledgeCenterService.knowledgeScore(product);
    return 78;
  }

  function productConfidenceScore(product) {
    if (product.confidenceScore) return Number(product.confidenceScore);
    if (window.KnowledgeCenterService) return KnowledgeCenterService.confidenceScore(product);
    const meta = product.futureAiMetadata || {};
    return meta.confidence ? Math.round(Number(meta.confidence) * 100) : 82;
  }

  function productIntelligenceScores(product) {
    const knowledge = productKnowledgeScore(product);
    const confidence = productConfidenceScore(product);
    return [
      '<section class="product-score-strip">',
      '<article class="score-card glass-panel"><span data-icon="badge-check"></span><div><small>Knowledge Score</small><strong>' + knowledge + '%</strong><em>Catalog links, documents, standards, relationships</em></div></article>',
      '<article class="score-card glass-panel"><span data-icon="chart-line"></span><div><small>Confidence Score</small><strong>' + confidence + '%</strong><em>Data completeness and AI retrieval confidence</em></div></article>',
      '<article class="score-card glass-panel"><span data-icon="clipboard"></span><div><small>Next Step</small><strong>Build material list</strong><em>Add this product with compatible items and quote context</em></div></article>',
      '</section>'
    ].join("");
  }

  function productInfoCard(title, iconName, rows) {
    return '<article class="product-intel-card glass-panel"><div class="card-heading compact"><span data-icon="' + iconName + '"></span><span><small>Product Intelligence</small><strong>' + WWUtils.escapeHtml(title) + '</strong></span></div><dl class="intel-field-grid">' + rows.map(function (row) {
      return meta(row[0], row[1]);
    }).join("") + '</dl></article>';
  }

  function productListCard(title, iconName, items) {
    const list = (items && items.length ? items : ["Record ready for catalog enrichment."]);
    return '<article class="product-intel-card glass-panel"><div class="card-heading compact"><span data-icon="' + iconName + '"></span><span><small>Product Intelligence</small><strong>' + WWUtils.escapeHtml(title) + '</strong></span></div><div class="intel-list">' + list.map(function (item) {
      return '<span>' + WWUtils.escapeHtml(item) + '</span>';
    }).join("") + '</div></article>';
  }

  function productSection(id, title, eyebrow, iconName, body) {
    return '<section id="' + id + '" class="product-workflow-section glass-panel"><div class="section-heading"><div><span class="eyebrow">' + WWUtils.escapeHtml(eyebrow) + '</span><h2>' + WWUtils.escapeHtml(title) + '</h2></div><span class="section-icon" data-icon="' + iconName + '"></span></div>' + body + '</section>';
  }

  function productCrossReferenceSection(product) {
    const refs = window.CrossReferenceService ? CrossReferenceService.byProduct(product.id) : [];
    const body = refs.length ? '<div class="product-xref-grid">' + refs.map(function (xref) {
      const equivalentProduct = xref.equivalentProductId ? WaterWorksData.byId[xref.equivalentProductId] : null;
      const imageProduct = equivalentProduct || product;
      return [
        '<article class="product-xref-card" data-xref-id="' + WWUtils.escapeHtml(xref.id) + '">',
        '<div class="xref-card-media">' + productArt(imageProduct) + '</div>',
        '<div class="xref-card-copy">',
        '<div class="xref-card-title">' + logoImage(xref.equivalentManufacturerLogo, xref.equivalentManufacturer, "xref-logo") + '<span><small>Equivalent Product</small><strong>' + WWUtils.escapeHtml(xref.equivalentManufacturer) + '</strong></span><b>' + Number(xref.confidenceScore || 0) + '%</b></div>',
        '<h3>' + WWUtils.escapeHtml(xref.equivalentPartNumber) + '</h3>',
        '<p>' + WWUtils.escapeHtml(xref.reason) + '</p>',
        '<dl class="xref-meta">' + meta("Catalog Source", xref.catalogSource) + meta("Catalog Page", "Page " + xref.catalogPage) + meta("Material", xref.material) + meta("Connection", xref.connectionType) + '</dl>',
        '<div class="xref-linked-products"><small>Related: ' + WWUtils.escapeHtml(productNames(xref.relatedProductIds)) + '</small><small>Compatible: ' + WWUtils.escapeHtml(productNames(xref.compatibleProductIds)) + '</small></div>',
        '</div></article>'
      ].join("");
    }).join("") + '</div>' : '<div class="empty-inline">No cross references are mapped yet for this product.</div>';
    return productSection("cross-reference-intelligence", "Cross References", "Section 1", "shuffle", body);
  }

  function productNames(ids) {
    return (ids || []).map(function (id) { return WaterWorksData.byId[id]; }).filter(Boolean).map(function (item) { return item.name; }).join(", ") || "Review";
  }

  function productSupplierSection(product) {
    const suppliers = window.SupplierIntelligenceService ? SupplierIntelligenceService.suppliersForProduct(product) : [];
    const body = suppliers.length ? '<div class="supplier-grid">' + suppliers.map(function (supplier) {
      return [
        '<article class="supplier-card">',
        '<div class="supplier-card__top">' + logoImage(supplier.logoPath, supplier.name, "supplier-logo") + '<span><strong>' + WWUtils.escapeHtml(supplier.name) + '</strong><small>' + WWUtils.escapeHtml(supplier.branchLocation) + '</small></span></div>',
        '<dl class="supplier-meta">',
        meta("Phone", supplier.phone),
        meta("Email", supplier.email),
        meta("Website", supplier.website),
        meta("Outside Sales", supplier.outsideSalesContact),
        meta("Counter Sales", supplier.counterSalesContact),
        meta("Technical Support", supplier.technicalSupport),
        meta("Business Hours", supplier.businessHours),
        meta("Future Inventory", supplier.futureInventory),
        meta("Future Pricing", supplier.futurePricing),
        '</dl>',
        '<div class="product-card__actions"><button class="secondary-button" data-action="workflow-contact-supplier" data-supplier-name="' + WWUtils.escapeHtml(supplier.name) + '"><span data-icon="phone"></span> Contact</button><button class="primary-button" data-action="workflow-create-quote" data-product-id="' + product.id + '"><span data-icon="calculator"></span> Quote</button></div>',
        '</article>'
      ].join("");
    }).join("") + '</div>' : '<div class="empty-inline">Supplier intelligence is ready for this product family.</div>';
    return productSection("supplier-intelligence", "Supplier Intelligence", "Section 2", "factory", body);
  }

  function productCompatibleSection(product) {
    const ids = WWUtils.unique((product.compatible || []).concat(product.related || [])).slice(0, 8);
    const products = ids.map(function (item) { return WaterWorksData.byId[item]; }).filter(Boolean);
    const body = products.length ? '<div class="compatible-product-grid">' + products.map(function (item) {
      return '<a class="compatible-product-card" href="#/products/' + item.id + '">' + productArt(item) + '<span><strong>' + WWUtils.escapeHtml(item.name) + '</strong><small>' + WWUtils.escapeHtml(item.manufacturer + " - " + item.partNumber) + '</small></span></a>';
    }).join("") + '</div>' : '<div class="empty-inline">Compatible product mappings are ready for enrichment.</div>';
    return productSection("compatible-products", "Compatible Products", "Section 3", "boxes", body);
  }

  function productFrequentlyPurchasedSection(product) {
    const ids = WWUtils.unique([].concat(product.compatible || [], product.related || []).filter(Boolean)).slice(0, 6);
    const products = ids.map(function (item) { return WaterWorksData.byId[item]; }).filter(Boolean);
    const body = products.length ? '<div class="compatible-product-grid">' + products.map(function (item) {
      return '<button class="compatible-product-card" data-action="workflow-add-material" data-product-id="' + WWUtils.escapeHtml(item.id) + '">' + productArt(item) + '<span><strong>' + WWUtils.escapeHtml(item.name) + '</strong><small>' + WWUtils.escapeHtml("Add with " + product.name) + '</small></span></button>';
    }).join("") + '</div>' : '<div class="empty-inline">Frequently purchased product relationships will appear as the knowledge graph grows.</div>';
    return productSection("frequently-purchased", "Frequently Purchased Together", "Section 4", "clipboard", body);
  }

  function productDocuments(product) {
    return WWUtils.unique(["Catalog PDF", "Specification Sheet", "Installation Guide", "Submittal", "Certification", "Standard Drawings"].concat(product.downloads || []));
  }

  function productDocumentsSection(product) {
    const body = '<div class="document-grid">' + productDocuments(product).map(function (documentTitle) {
      return '<button class="document-card" data-action="product-doc-open" data-product-id="' + product.id + '" data-doc-title="' + WWUtils.escapeHtml(documentTitle) + '"><span data-icon="file-text"></span><strong>' + WWUtils.escapeHtml(documentTitle) + '</strong><small>' + WWUtils.escapeHtml(product.catalog + " / Page " + product.catalogPage) + '</small></button>';
    }).join("") + '</div><div id="productDocumentViewer" class="product-document-viewer"></div>';
    return productSection("product-documents", "Documents", "Section 5", "file-text", body);
  }

  function productMunicipalSection(product) {
    const records = window.MunicipalIntelligenceService ? MunicipalIntelligenceService.forProduct(product) : [];
    const body = records.length ? '<div class="municipal-grid">' + records.map(function (record) {
      return [
        '<article class="municipal-card">',
        '<h3>' + WWUtils.escapeHtml(record.name) + '</h3>',
        '<dl class="supplier-meta">',
        meta("Approved Municipalities", record.name),
        meta("Restrictions", WWUtils.formatList(record.restrictions)),
        meta("Required Specs", WWUtils.formatList(record.requiredSpecifications)),
        meta("Required Materials", WWUtils.formatList(record.requiredMaterials)),
        meta("Notes", record.notes),
        meta("Future Drawings", WWUtils.formatList(record.futureStandardDrawings)),
        '</dl></article>'
      ].join("");
    }).join("") + '</div>' : '<div class="empty-inline">Municipal information is ready for standards import.</div>';
    return productSection("municipal-information", "Municipal Information", "Section 6", "building-2", body);
  }

  function productBrainContextSection(product) {
    const prompts = ["Cross reference this product", "Find compatible products", "Show suppliers", "Show approved municipalities", "Explain this specification", "Build material list", "Prepare quote"];
    return productSection("product-brain-context", "WaterWorks Hub AI", "Section 7", "sparkles", '<div class="product-brain-card"><p>AI context is scoped to <strong>' + WWUtils.escapeHtml(product.name) + '</strong>.</p><div class="brain-mini-prompts">' + prompts.map(function (prompt) {
      return '<button data-product-brain-prompt="' + WWUtils.escapeHtml(prompt) + '" data-product-id="' + product.id + '">' + WWUtils.escapeHtml(prompt) + '</button>';
    }).join("") + '</div></div>');
  }

  function productWorkflowPanel(product) {
    const actions = [
      ["Ask Hub AI", "sparkles", "product-brain", "Cross reference this product"],
      ["Cross Reference", "shuffle", "workflow-cross-reference"],
      ["View Suppliers", "factory", "workflow-view-suppliers"],
      ["Download Specification", "download", "workflow-download-spec"],
      ["Open Catalog", "book-open", "workflow-open-catalog"],
      ["Add to Material List", "clipboard", "workflow-add-material"],
      ["Create Quote", "calculator", "workflow-create-quote"],
      ["Save to Project", "folder-kanban", "workflow-save-project"],
      [isFavorite(product.id) ? "Favorited" : "Favorite Product", "heart", "workflow-favorite"],
      [isPinnedProduct(product.id) ? "Pinned Product" : "Pin Product", "badge-check", "workflow-pin-product"]
    ];
    return '<aside class="product-workflow-panel glass-panel"><div class="card-heading"><span><small>Workflow Panel</small><strong>Next Step</strong></span></div><div class="workflow-action-list">' + actions.map(function (action) {
      if (action[2] === "product-brain") {
        return '<button data-product-brain-prompt="' + action[3] + '" data-product-id="' + product.id + '"><span data-icon="' + action[1] + '"></span><strong>' + action[0] + '</strong></button>';
      }
      return '<button data-action="' + action[2] + '" data-product-id="' + product.id + '" data-catalog-id="' + WWUtils.escapeHtml(product.catalogId) + '"><span data-icon="' + action[1] + '"></span><strong>' + action[0] + '</strong></button>';
    }).join("") + '</div><div class="workflow-status"><span data-icon="check-circle"></span><strong>Workflow Ready</strong><small>Search -> understand -> source -> quote -> project</small></div></aside>';
  }

  function detailSection(title, body) {
    return '<section class="detail-section glass-panel"><div class="card-heading"><span><small>Product Details</small><strong>' + title + '</strong></span></div>' + body + '</section>';
  }

  function specsTable(product) {
    return '<table class="data-table"><tbody>' + [
      ["Category", product.category + " / " + product.subcategory],
      ["Material", product.material],
      ["Diameter", product.diameter],
      ["Connection Type", product.connectionType],
      ["Pressure Class", product.pressureClass],
      ["Pressure Rating", product.pressureRating],
      ["Weight", product.weight],
      ["Source Catalog", product.catalog + " / page " + product.catalogPage],
      ["Catalog Source", product.catalogSource],
      ["Specifications", WWUtils.formatList(product.specifications || product.standards)],
      ["Installation Notes", WWUtils.formatList(product.installationNotes)],
      ["Knowledge Metadata", WWUtils.formatList((product.futureAiMetadata && product.futureAiMetadata.intentTags) || [])],
      ["Applications", WWUtils.formatList(product.applications)]
    ].map(function (row) { return '<tr><th>' + row[0] + '</th><td>' + WWUtils.escapeHtml(row[1]) + '</td></tr>'; }).join("") + '</tbody></table>';
  }

  function availability(product) {
    const branchAvailability = product.availability || {};
    const pricing = product.futurePricing || product.pricing || { note: "Pricing Engine placeholder ready for ERP integration." };
    const inventory = product.futureInventory || { note: "Inventory Lookup placeholder ready for distributor branch feeds." };
    const availabilityState = product.futureAvailability || { note: "Availability service ready for branch, lead time, and alternate feeds." };
    const branchCards = Object.keys(branchAvailability).map(function (branch) {
      return '<article><strong>' + WWUtils.escapeHtml(branchAvailability[branch]) + '</strong><span>' + WWUtils.escapeHtml(branch) + '</span><small>Available placeholder</small></article>';
    }).join("");
    return '<div class="availability-grid">' + branchCards +
      '<article><strong>Future</strong><span>Pricing</span><small>' + WWUtils.escapeHtml(pricing.note || pricing.status || "Pricing Engine placeholder") + '</small></article>' +
      '<article><strong>Future</strong><span>Inventory</span><small>' + WWUtils.escapeHtml(inventory.note || inventory.status || "Inventory Lookup placeholder") + '</small></article>' +
      '<article><strong>Future</strong><span>Availability</span><small>' + WWUtils.escapeHtml(availabilityState.note || availabilityState.status || "Availability placeholder") + '</small></article></div>';
  }

  function relatedSection(title, ids) {
    const items = (ids || []).map(function (id) { return WaterWorksData.byId[id]; }).filter(Boolean).slice(0, 4);
    return detailSection(title, '<div class="related-grid">' + items.map(function (product) { return productCard(product, "", true); }).join("") + '</div>');
  }

  function xrefTable(product) {
    const references = window.CrossReferenceService ? CrossReferenceService.byProduct(product.id) : [];
    if (references.length) {
      return '<table class="data-table"><thead><tr><th>Equivalent</th><th>Confidence</th><th>Reason</th><th>Source</th></tr></thead><tbody>' + references.map(function (xref) {
        return '<tr><td>' + WWUtils.escapeHtml(xref.equivalentManufacturer + " " + xref.equivalentPartNumber) + '</td><td>' + Number(xref.confidenceScore || 0) + '%</td><td>' + WWUtils.escapeHtml(xref.reason) + '</td><td>' + WWUtils.escapeHtml(xref.catalogSource + " / Page " + xref.catalogPage) + '</td></tr>';
      }).join("") + '</tbody></table>';
    }
    return '<table class="data-table"><thead><tr><th>Manufacturer</th><th>Confidence</th><th>Review Note</th></tr></thead><tbody>' + (product.crossReferences || []).map(function (xref) {
      return '<tr><td>' + WWUtils.escapeHtml(xref.manufacturer) + '</td><td>' + xref.confidence + '%</td><td>' + WWUtils.escapeHtml(xref.note) + '</td></tr>';
    }).join("") + '</tbody></table>';
  }

  function handleCompareSelected() {
    if (!state.compare.length) {
      toast("Select products to compare first.");
      return;
    }
    toast("Compare view ready for " + state.compare.length + " selected products.");
  }

  function initBrain() {
    const pending = WWUtils.getStored("pending-brain-prompt", [])[0];
    if (pending && pending.title) {
      WWUtils.setStored("pending-brain-prompt", []);
      const context = pending.productId ? { productId: pending.productId } : state.activeBrainContext;
      window.setTimeout(function () { sendBrainPrompt(pending.title, context); }, 100);
    }
    renderBrain();
    bindBrain();
  }

  function activeConversation() {
    return state.conversations.find(function (conversation) { return conversation.id === state.activeConversationId; }) || state.conversations[0];
  }

  function renderBrain() {
    const conversation = activeConversation();
    if (!conversation) return;
    const title = WWUtils.byId("brainTitle");
    if (title) title.textContent = conversation.title;
    renderConversationList();
    renderSuggestedPrompts();
    renderThread();
    renderBrainMemory();
    const lastAssistant = conversation.messages.slice().reverse().find(function (message) { return message.role === "assistant" && (message.activity || message.sources); });
    renderBrainActivity(lastAssistant ? lastAssistant.activity : [], lastAssistant ? lastAssistant.sources : []);
  }

  function renderConversationList() {
    const host = WWUtils.byId("brainConversationList");
    if (!host) return;
    const query = WWUtils.byId("brainConversationSearch") ? WWUtils.byId("brainConversationSearch").value : "";
    const conversations = state.conversations.filter(function (conversation) {
      return !query || WWUtils.normalizeText(conversation.title).includes(WWUtils.normalizeText(query));
    });
    const pinned = conversations.filter(function (c) { return c.pinned; });
    const recent = conversations.filter(function (c) { return !c.pinned; });
    host.innerHTML = conversationGroup("Pinned Chats", pinned) + conversationGroup("Recent Chats", recent);
    renderIcons(host);
  }

  function conversationGroup(label, list) {
    return '<div class="conversation-group"><small>' + label + '</small>' + (list.length ? list.map(function (conversation) {
      return '<button class="' + (conversation.id === state.activeConversationId ? "is-active" : "") + '" data-conversation-id="' + conversation.id + '"><span data-icon="' + (conversation.pinned ? "sparkles" : "clock") + '"></span><strong>' + WWUtils.escapeHtml(conversation.title) + '</strong><em>' + WWUtils.escapeHtml(conversation.updated || "Now") + '</em></button>';
    }).join("") : '<div class="empty-inline">No conversations</div>') + '</div>';
  }

  function renderSuggestedPrompts() {
    const host = WWUtils.byId("brainSuggestedPrompts");
    if (!host) return;
    const prompts = (window.BrainSuggestions && BrainSuggestions.prompts) || WaterWorksBrain.suggestedPrompts;
    host.innerHTML = prompts.map(function (prompt) {
      return '<button data-brain-prompt="' + WWUtils.escapeHtml(prompt) + '">' + WWUtils.escapeHtml(prompt) + '</button>';
    }).join("");
  }

  function renderThread() {
    const host = WWUtils.byId("brainThread");
    const conversation = activeConversation();
    if (!host || !conversation) return;
    host.innerHTML = conversation.messages.map(renderMessage).join("");
    renderIcons(host);
    host.scrollTop = host.scrollHeight;
  }

  function renderMessage(message, index) {
    const sources = (message.sources || []).slice(0, 4).map(function (source) {
      return '<span class="message-source">' + WWUtils.escapeHtml(source.type + ": " + source.title) + '</span>';
    }).join("");
    const confidence = message.confidence ? '<span class="message-confidence">' + message.confidence + '% confidence</span>' : "";
    return '<article class="brain-message brain-message--' + message.role + '"><div class="message-bubble">' + markdown(message.content) + (sources || confidence ? '<div class="message-sources">' + confidence + sources + '</div>' : "") + (message.role === "assistant" ? '<button class="copy-button" data-copy-message="' + (index || 0) + '"><span data-icon="copy"></span> Copy</button>' : "") + '</div></article>';
  }

  function renderBrainActivity(activity, sources) {
    const activityHost = WWUtils.byId("brainActivityList");
    const sourceHost = WWUtils.byId("brainSourcesList");
    if (activityHost) {
      const steps = activity || [];
      activityHost.innerHTML = steps.length ? steps.map(function (step) {
        return '<article class="brain-activity-step brain-activity-step--' + WWUtils.escapeHtml(step.status || "complete") + '"><span data-icon="check-circle"></span><div><strong>' + WWUtils.escapeHtml(step.label) + '</strong><small>' + WWUtils.escapeHtml(step.detail || "Complete") + '</small></div></article>';
      }).join("") : '<div class="empty-inline">Ask the AI Assistant a question to see the service workflow.</div>';
    }
    if (sourceHost) {
      const rows = sources || [];
      sourceHost.innerHTML = rows.length ? rows.map(function (source) {
        return '<button data-route="' + WWUtils.escapeHtml(source.path || "/dashboard") + '"><strong>' + WWUtils.escapeHtml(source.title) + '</strong><small>' + WWUtils.escapeHtml(source.type + " - " + source.subtitle) + '</small></button>';
      }).join("") : '<div class="empty-inline">Sources appear after each response.</div>';
    }
    renderIcons(document);
  }

  function renderBrainMemory() {
    const host = WWUtils.byId("brainMemoryList");
    if (!host) return;
    const prompts = window.BrainMemory ? BrainMemory.recentPrompts() : [];
    host.innerHTML = prompts.length ? prompts.map(function (prompt) {
      return '<button data-brain-prompt="' + WWUtils.escapeHtml(prompt.title) + '"><strong>' + WWUtils.escapeHtml(prompt.title) + '</strong><small>' + WWUtils.escapeHtml(prompt.createdAt || "Recent") + '</small></button>';
    }).join("") : '<div class="empty-inline">Recent prompts will appear here.</div>';
  }

  function markdown(content) {
    const lines = WWUtils.escapeHtml(content).split("\n");
    let html = "";
    let inList = false;
    let inTable = false;
    lines.forEach(function (line) {
      if (/^\|/.test(line)) {
        const cells = line.split("|").slice(1, -1).map(function (cell) { return cell.trim(); });
        if (cells.every(function (cell) { return /^-+$/.test(cell); })) return;
        if (!inTable) {
          html += "<table><tbody>";
          inTable = true;
        }
        html += "<tr>" + cells.map(function (cell) { return "<td>" + cell + "</td>"; }).join("") + "</tr>";
        return;
      }
      if (inTable) {
        html += "</tbody></table>";
        inTable = false;
      }
      if (/^### /.test(line)) {
        html += "<h3>" + line.replace(/^### /, "") + "</h3>";
      } else if (/^- /.test(line)) {
        if (!inList) {
          html += "<ul>";
          inList = true;
        }
        html += "<li>" + line.replace(/^- /, "") + "</li>";
      } else if (/^\d+\. /.test(line)) {
        if (!inList) {
          html += "<ol>";
          inList = true;
        }
        html += "<li>" + line.replace(/^\d+\. /, "") + "</li>";
      } else {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
        if (line.trim()) html += "<p>" + line.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") + "</p>";
      }
    });
    if (inList) html += "</ul>";
    if (inTable) html += "</tbody></table>";
    return html;
  }

  function bindBrain() {
    const form = document.querySelector("[data-brain-form]");
    const input = WWUtils.byId("brainInput");
    const search = WWUtils.byId("brainConversationSearch");
    if (form && input) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        sendBrainPrompt(input.value);
        input.value = "";
      });
    }
    if (search) search.addEventListener("input", renderConversationList);
    const list = WWUtils.byId("brainConversationList");
    if (list) {
      list.addEventListener("click", function (event) {
        const button = event.target.closest("[data-conversation-id]");
        if (!button) return;
        state.activeConversationId = button.getAttribute("data-conversation-id");
        persistBrain();
        renderBrain();
      });
    }
  }

  function sendBrainPrompt(prompt, context) {
    const clean = (prompt || "").trim();
    if (!clean) return;
    const brainContext = context || state.activeBrainContext || WWUtils.getStored("brain-active-context", null);
    const conversation = activeConversation();
    conversation.messages.push({ role: "user", content: clean, context: brainContext });
    conversation.updated = "Now";
    renderThread();
    const thinking = { role: "assistant", content: "Searching WaterWorks Hub knowledge services..." };
    conversation.messages.push(thinking);
    renderThread();
    if (window.BrainService) {
      BrainService.stream(clean, function (step, index, activity) {
        const shown = activity.slice(0, index + 1);
        thinking.activity = shown;
        thinking.content = "Working through the WaterWorks Hub AI service...\n\n" + shown.map(function (item) { return "- " + item.label + ": " + item.detail; }).join("\n");
        renderBrainActivity(shown, []);
        renderThread();
      }, function (response) {
        thinking.content = response.markdown;
        thinking.sources = response.sources;
        thinking.activity = response.activity;
        thinking.confidence = response.confidence;
        conversation.title = conversation.title === "New conversation" ? response.title : conversation.title;
        persistBrain();
        WWUtils.pushRecent("recent-conversations", { id: conversation.id, title: conversation.title, path: "/brain", icon: "sparkles", type: "Recent Conversation" }, "id", 8);
        renderBrain();
      }, brainContext);
      return;
    }
    window.setTimeout(function () {
      const response = WaterWorksBrain.respond(clean);
      thinking.content = response.markdown;
      conversation.title = conversation.title === "New conversation" ? response.title : conversation.title;
      persistBrain();
      WWUtils.pushRecent("recent-conversations", { id: conversation.id, title: conversation.title, path: "/brain", icon: "sparkles", type: "Recent Conversation" }, "id", 8);
      renderBrain();
    }, 420);
  }

  function createConversation() {
    const conversation = { id: "conv-" + Date.now(), title: "New conversation", pinned: false, updated: "Now", messages: [{ role: "assistant", content: "New chat ready. Ask me about products, standards, assemblies, project planning, troubleshooting, or cross references." }] };
    state.conversations.unshift(conversation);
    state.activeConversationId = conversation.id;
    persistBrain();
    renderBrain();
  }

  function renameConversation() {
    const conversation = activeConversation();
    const title = window.prompt("Rename conversation", conversation.title);
    if (!title) return;
    conversation.title = title.trim();
    persistBrain();
    renderBrain();
  }

  function deleteConversation() {
    if (state.conversations.length === 1) {
      clearConversation();
      return;
    }
    const current = activeConversation();
    state.conversations = state.conversations.filter(function (conversation) { return conversation.id !== current.id; });
    state.activeConversationId = state.conversations[0].id;
    persistBrain();
    renderBrain();
    toast("Conversation deleted.");
  }

  function exportConversation() {
    const conversation = activeConversation();
    const text = JSON.stringify(conversation, null, 2);
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    toast("Conversation JSON copied for export.");
  }

  function regenerateLast() {
    const conversation = activeConversation();
    const lastUser = conversation.messages.slice().reverse().find(function (message) { return message.role === "user"; });
    if (!lastUser) {
      toast("Ask a question first.");
      return;
    }
    sendBrainPrompt(lastUser.content);
  }

  function clearConversation() {
    const conversation = activeConversation();
    conversation.messages = [{ role: "assistant", content: "Conversation cleared. What should we work on next?" }];
    persistBrain();
    renderThread();
    renderBrainActivity([], []);
  }

  function initUniversalSearch() {
    const input = WWUtils.byId("universalSearchInput");
    const form = WWUtils.byId("universalSearchForm");
    if (input) {
      input.value = state.universalQuery;
      input.addEventListener("input", WWUtils.debounce(function () {
        state.universalQuery = input.value;
        renderUniversalSearch();
      }, 80));
    }
    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        state.universalQuery = input ? input.value : "";
        renderUniversalSearch();
      });
    }
    renderUniversalSearch();
  }

  function renderUniversalSearch() {
    const host = WWUtils.byId("universalSearchResults");
    const metaHost = WWUtils.byId("universalSearchMeta");
    if (!host) return;
    const results = WaterWorksSearch.searchUniversal(state.universalQuery, { limit: 50 });
    if (metaHost) {
      metaHost.textContent = results.length + " ranked results across products, catalogs, documents, standards, projects, and imported knowledge";
    }
    host.innerHTML = results.length ? results.map(function (result) {
      return [
        '<button class="universal-result" data-route="' + WWUtils.escapeHtml(result.path) + '">',
        '<span data-icon="' + WWUtils.escapeHtml(result.icon || "search") + '"></span>',
        '<span><strong>' + WaterWorksSearch.highlight(result.title, state.universalQuery) + '</strong>',
        '<small>' + WWUtils.escapeHtml(result.type + " - " + (result.subtitle || "Knowledge result")) + '</small></span>',
        '<em>' + Math.round(result.score || 0) + '</em>',
        '</button>'
      ].join("");
    }).join("") : '<div class="empty-state"><span data-icon="search"></span><strong>No matches found</strong><p>Try a product number, manufacturer, material, standard, catalog title, or imported document keyword.</p></div>';
    renderIcons(host);
  }

  function initKnowledgeCenter() {
    if (!window.KnowledgeCenterService) return;
    KnowledgeCenterService.init();
    const user = KnowledgeCenterService.currentUser();
    const org = KnowledgeCenterService.activeOrganization();
    if (WWUtils.byId("knowledgeActiveUser") && user) WWUtils.byId("knowledgeActiveUser").textContent = user.name + " - " + user.role;
    if (WWUtils.byId("knowledgeActiveOrg") && org) WWUtils.byId("knowledgeActiveOrg").textContent = org.name + " - " + org.plan;
    bindKnowledgeCenter();
    renderKnowledgeCenter();
  }

  function bindKnowledgeCenter() {
    const shell = document.querySelector(".knowledge-center-page");
    const dropzone = WWUtils.byId("knowledgeDropzone");
    const fileInput = WWUtils.byId("knowledgeFileInput");
    const uploadSearch = WWUtils.byId("knowledgeUploadSearch");
    const productSearch = WWUtils.byId("knowledgeProductSearch");
    if (shell) {
      shell.addEventListener("click", function (event) {
        const tab = event.target.closest("[data-knowledge-tab]");
        if (!tab) return;
        setKnowledgeTab(tab.getAttribute("data-knowledge-tab"));
      });
    }
    if (dropzone) {
      ["dragenter", "dragover"].forEach(function (type) {
        dropzone.addEventListener(type, function (event) {
          event.preventDefault();
          dropzone.classList.add("is-dragging");
        });
      });
      ["dragleave", "drop"].forEach(function (type) {
        dropzone.addEventListener(type, function (event) {
          event.preventDefault();
          dropzone.classList.remove("is-dragging");
        });
      });
      dropzone.addEventListener("drop", function (event) {
        queueKnowledgeFiles(event.dataTransfer && event.dataTransfer.files);
      });
      dropzone.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (fileInput) fileInput.click();
        }
      });
    }
    if (fileInput) {
      fileInput.addEventListener("change", function () {
        queueKnowledgeFiles(fileInput.files);
        fileInput.value = "";
      });
    }
    if (uploadSearch) {
      uploadSearch.value = state.knowledgeUploadQuery;
      uploadSearch.addEventListener("input", WWUtils.debounce(function () {
        state.knowledgeUploadQuery = uploadSearch.value;
        renderKnowledgeUploads();
      }, 80));
    }
    if (productSearch) {
      productSearch.value = state.knowledgeProductQuery;
      productSearch.addEventListener("input", WWUtils.debounce(function () {
        state.knowledgeProductQuery = productSearch.value;
        renderKnowledgeProducts();
      }, 80));
    }
  }

  function setKnowledgeTab(name) {
    document.querySelectorAll("[data-knowledge-tab]").forEach(function (button) {
      button.classList.toggle("is-active", button.getAttribute("data-knowledge-tab") === name);
    });
    document.querySelectorAll("[data-knowledge-panel]").forEach(function (panel) {
      panel.classList.toggle("is-active", panel.getAttribute("data-knowledge-panel") === name);
    });
  }

  function queueKnowledgeFiles(files) {
    if (!window.KnowledgeCenterService || !files || !files.length) return;
    const queued = KnowledgeCenterService.queueFiles(files);
    toast(queued.length + (queued.length === 1 ? " file queued." : " files queued."));
    renderKnowledgeCenter();
  }

  function renderKnowledgeCenter() {
    if (!window.KnowledgeCenterService) return;
    renderKnowledgeStats();
    renderKnowledgeUploads();
    renderKnowledgeCatalogs();
    renderKnowledgeManufacturers();
    renderKnowledgeProducts();
    renderKnowledgeDocuments();
    renderKnowledgeReviewQueue();
    renderKnowledgeHistory();
    renderKnowledgeLogs();
    renderIcons(document);
  }

  function renderKnowledgeStats() {
    const host = WWUtils.byId("knowledgeStats");
    if (!host) return;
    const data = KnowledgeCenterService.stats();
    host.innerHTML = [
      statTile("Global Catalogs", String(data.catalogs), "archive", "Approved"),
      statTile("Global Products", String(data.products), "package", "Imported"),
      statTile("Documents", String(data.documents), "file-text", "Searchable"),
      statTile("Review Queue", String(data.pendingReviews), "file-check", "Admin approval")
    ].join("");
  }

  function renderKnowledgeUploads() {
    const host = WWUtils.byId("knowledgeUploadQueue");
    if (!host || !window.KnowledgeCenterService) return;
    const items = KnowledgeCenterService.uploads(state.knowledgeUploadQuery);
    host.innerHTML = items.length ? items.map(function (upload) {
      const manifest = upload.manifest || {};
      const processor = upload.externalProcessor || {};
      const canCancel = ["uploading", "queued", "waiting", "ready-processing", "processing", "verification", "database-updated", "knowledge-updated"].indexOf(upload.status) !== -1;
      const canResume = upload.status === "canceled" || upload.status === "paused";
      const error = upload.error ? '<div class="import-job__failure"><strong>' + WWUtils.escapeHtml(upload.error.reason) + '</strong><small>Possible fix: ' + WWUtils.escapeHtml(upload.error.possibleFix) + '</small></div>' : "";
      const skipped = (upload.skippedFiles || []).length ? '<div class="import-job__skipped"><strong>Skipped Files</strong>' + upload.skippedFiles.map(function (file) {
        return '<small>' + WWUtils.escapeHtml(file.name + " - " + file.reason) + '</small>';
      }).join("") + '</div>' : "";
      const summary = upload.importSummary;
      const summaryHtml = summary ? [
        '<div class="import-summary">',
        '<div class="import-summary__head"><strong>Import Summary</strong><small>' + WWUtils.escapeHtml(summary.manufacturer + " - " + summary.catalogName) + '</small></div>',
        '<dl class="catalog-metrics">',
        meta("Pages Read", String(summary.pagesRead || 0)),
        meta("Products Created", String(summary.productsCreated || 0)),
        meta("Images Found", String(summary.imagesFound || 0)),
        meta("Tables Found", String(summary.tablesFound || 0)),
        meta("Specs Found", String(summary.specificationsFound || 0)),
        meta("Import Time", summary.importTime || "Recorded"),
        '</dl>',
        (summary.warnings || []).length ? '<div class="import-job__skipped"><strong>Warnings</strong>' + summary.warnings.map(function (warning) { return '<small>' + WWUtils.escapeHtml(warning) + '</small>'; }).join("") + '</div>' : "",
        '<div class="product-card__actions">',
        '<button class="primary-button" data-action="knowledge-review-products" data-query="' + WWUtils.escapeHtml(summary.manufacturer) + '"><span data-icon="package"></span> Review Products</button>',
        '<button class="secondary-button" data-action="knowledge-open-catalog" data-catalog-id="' + WWUtils.escapeHtml((manifest && manifest.catalogId) || "") + '"><span data-icon="book-open"></span> Open Catalog</button>',
        '<button class="secondary-button" data-action="knowledge-import-finish" data-import-id="' + WWUtils.escapeHtml(upload.id) + '"><span data-icon="check-circle"></span> Finish</button>',
        '</div>',
        '</div>'
      ].join("") : "";
      const history = (upload.processingHistory || []).slice(-4).map(function (entry) {
        return '<span>' + WWUtils.escapeHtml(entry.label) + '</span>';
      }).join("");
      return [
        '<article class="import-job glass-panel">',
        '<div class="import-job__top"><span data-icon="' + (upload.supported ? "upload" : "circle-help") + '"></span>',
        '<div><strong>' + WWUtils.escapeHtml(upload.name) + '</strong><small>' + WWUtils.escapeHtml(upload.status + " - " + upload.stage) + '</small></div>',
        '<em>' + WWUtils.escapeHtml(upload.sizeLabel || "") + '</em></div>',
        '<div class="import-progress"><i style="width:' + Number(upload.progress || 0) + '%"></i></div>',
        '<div class="import-job__meta"><span>' + WWUtils.escapeHtml((upload.extension || "").toUpperCase()) + '</span><span>' + WWUtils.escapeHtml("Parser: " + (processor.state || "extractor")) + '</span><span>' + WWUtils.escapeHtml((manifest.manufacturer || "Manufacturer pending") + " - " + (manifest.category || "Catalog")) + '</span><span>' + WWUtils.escapeHtml((manifest.aiMetadata ? manifest.aiMetadata.confidenceScore : 0) + "% confidence") + '</span></div>',
        '<div class="pipeline-steps">' + history + '</div>',
        summaryHtml,
        error,
        skipped,
        '<div class="product-card__actions">',
        '<button class="secondary-button" data-action="knowledge-import-retry" data-import-id="' + WWUtils.escapeHtml(upload.id) + '"><span data-icon="refresh-cw"></span> Retry</button>',
        canCancel ? '<button class="secondary-button" data-action="knowledge-import-cancel" data-import-id="' + WWUtils.escapeHtml(upload.id) + '"><span data-icon="circle-help"></span> Cancel</button>' : "",
        canResume ? '<button class="secondary-button" data-action="knowledge-import-resume" data-import-id="' + WWUtils.escapeHtml(upload.id) + '"><span data-icon="chevron-right"></span> Resume</button>' : "",
        '<button class="secondary-button" data-action="knowledge-import-replace" data-import-id="' + WWUtils.escapeHtml(upload.id) + '"><span data-icon="upload"></span> Replace</button>',
        '<button class="secondary-button" data-action="knowledge-import-delete" data-import-id="' + WWUtils.escapeHtml(upload.id) + '"><span data-icon="trash"></span> Delete</button>',
        '</div>',
        '</article>'
      ].join("");
    }).join("") : '<div class="empty-state glass-panel"><span data-icon="upload"></span><strong>No imports queued</strong><p>Upload supported manufacturer catalogs or technical documents to begin indexing.</p></div>';
    renderIcons(host);
  }

  function renderKnowledgeCatalogs() {
    const host = WWUtils.byId("knowledgeCatalogLibrary");
    if (!host || !window.KnowledgeCenterService) return;
    const catalogs = KnowledgeCenterService.catalogLibrary("");
    host.innerHTML = catalogs.length ? [
      '<table class="data-table knowledge-table"><thead><tr>',
      '<th>Manufacturer</th><th>Catalog Title</th><th>Version</th><th>Upload Date</th><th>Status</th><th>Products</th><th>Documents</th><th>File Size</th><th>Last Updated</th>',
      '</tr></thead><tbody>',
      catalogs.map(function (catalog) {
        return '<tr><td>' + WWUtils.escapeHtml(catalog.manufacturer) + '</td><td>' + WWUtils.escapeHtml(catalog.title) + '</td><td>' + WWUtils.escapeHtml(catalog.version) + '</td><td>' + WWUtils.escapeHtml(catalog.uploadDate ? new Date(catalog.uploadDate).toLocaleDateString() : "Seed") + '</td><td>' + WWUtils.escapeHtml(catalog.processingStatus || catalog.status) + '</td><td>' + Number(catalog.indexedProducts || catalog.productCount || 0).toLocaleString() + '</td><td>' + Number(catalog.indexedDocuments || 0).toLocaleString() + '</td><td>' + WWUtils.escapeHtml(catalog.fileSizeLabel || "N/A") + '</td><td>' + WWUtils.escapeHtml(catalog.lastUpdated || "") + '</td></tr>';
      }).join(""),
      '</tbody></table>'
    ].join("") : '<div class="empty-state glass-panel"><span data-icon="archive"></span><strong>No approved catalogs yet</strong><p>Approved imports will appear in the shared catalog library.</p></div>';
  }

  function renderKnowledgeManufacturers() {
    const host = WWUtils.byId("knowledgeManufacturerLibrary");
    if (!host || !window.KnowledgeCenterService) return;
    const makers = KnowledgeCenterService.manufacturerLibrary();
    host.innerHTML = makers.length ? makers.map(function (maker) {
      return '<article class="manufacturer-card glass-panel"><div class="manufacturer-card__top"><span class="catalog-badge">' + WWUtils.escapeHtml(maker.name.slice(0, 3).toUpperCase()) + '</span><span class="category-pill">' + WWUtils.escapeHtml(maker.status || "Global") + '</span></div><h3>' + WWUtils.escapeHtml(maker.name) + '</h3><p>' + WWUtils.escapeHtml(maker.description || maker.focus || "Approved shared manufacturer record.") + '</p><dl class="catalog-metrics">' + meta("Products", Number(maker.productCount || 0).toLocaleString()) + meta("Catalogs", Number(maker.catalogCount || 0).toLocaleString()) + '</dl></article>';
    }).join("") : '<div class="empty-state glass-panel"><span data-icon="factory"></span><strong>No imported manufacturers</strong><p>Manufacturer records are created when approved imports are published.</p></div>';
    renderIcons(host);
  }

  function renderKnowledgeProducts() {
    const host = WWUtils.byId("knowledgeProductExplorer");
    if (!host || !window.KnowledgeCenterService) return;
    const products = KnowledgeCenterService.productExplorer(state.knowledgeProductQuery);
    host.innerHTML = products.length ? products.map(function (product) {
      return productCard(WWModels.normalizeProduct({}, product, 0), state.knowledgeProductQuery);
    }).join("") : '<div class="empty-state glass-panel"><span data-icon="package"></span><strong>No imported products</strong><p>Approved catalog imports will create product records here.</p></div>';
    renderIcons(host);
  }

  function renderKnowledgeDocuments() {
    if (!window.KnowledgeCenterService) return;
    const specsHost = WWUtils.byId("knowledgeSpecSheetLibrary");
    const docsHost = WWUtils.byId("knowledgeDocumentLibrary");
    const specDocs = KnowledgeCenterService.documentsByType("Specification Sheet");
    const otherDocs = KnowledgeCenterService.documentsByType("").filter(function (doc) { return doc.type !== "Specification Sheet"; });
    if (specsHost) specsHost.innerHTML = documentRows(specDocs, "Spec sheets will appear after approval.");
    if (docsHost) docsHost.innerHTML = documentRows(otherDocs, "Technical manuals and installation guides will appear after approval.");
    renderIcons(document);
  }

  function documentRows(items, emptyText) {
    return items.length ? items.map(function (doc) {
      return '<button data-route="/knowledge"><span data-icon="file-text"></span><strong>' + WWUtils.escapeHtml(doc.title) + '</strong><small>' + WWUtils.escapeHtml([doc.manufacturer, doc.type, (doc.standards || []).slice(0, 2).join(", ")].filter(Boolean).join(" - ")) + '</small></button>';
    }).join("") : '<div class="empty-inline">' + WWUtils.escapeHtml(emptyText) + '</div>';
  }

  function renderKnowledgeReviewQueue() {
    const host = WWUtils.byId("knowledgeReviewQueue");
    if (!host || !window.KnowledgeCenterService) return;
    const reviews = KnowledgeCenterService.reviewQueue();
    host.innerHTML = reviews.length ? reviews.map(function (review) {
      const detections = review.detections || {};
      return [
        '<article class="review-card glass-panel">',
        '<div class="review-card__top"><div><span class="eyebrow">' + WWUtils.escapeHtml(review.status) + '</span><h3>' + WWUtils.escapeHtml(review.title) + '</h3><p>' + WWUtils.escapeHtml(review.manufacturer + " - " + review.conflictSummary) + '</p></div><strong class="confidence-score">' + Number(review.confidence || 0) + '%</strong></div>',
        '<dl class="catalog-metrics">' + meta("Products", String((detections.products || []).length)) + meta("Parts", String((detections.partNumbers || []).length)) + meta("Standards", String((detections.standards || []).length)) + meta("Tables", String((detections.tables || []).length)) + '</dl>',
        '<div class="chip-row">' + (detections.categories || []).slice(0, 6).map(function (item) { return '<span>' + WWUtils.escapeHtml(item) + '</span>'; }).join("") + '</div>',
        '<div class="review-card__actions"><button class="secondary-button" data-action="knowledge-review-reject" data-review-id="' + WWUtils.escapeHtml(review.id) + '"><span data-icon="trash"></span> Reject</button><button class="primary-button" data-action="knowledge-review-approve" data-review-id="' + WWUtils.escapeHtml(review.id) + '"><span data-icon="check-circle"></span> Approve Global Knowledge</button></div>',
        '</article>'
      ].join("");
    }).join("") : '<div class="empty-state glass-panel"><span data-icon="file-check"></span><strong>Review queue is clear</strong><p>Processed imports that need administrator approval will appear here.</p></div>';
    renderIcons(host);
  }

  function renderKnowledgeHistory() {
    const host = WWUtils.byId("knowledgeImportHistory");
    if (!host || !window.KnowledgeCenterService) return;
    const items = KnowledgeCenterService.uploads("");
    host.innerHTML = items.length ? items.map(function (item) {
      return '<article class="history-row"><span data-icon="' + (item.status === "approved" ? "check-circle" : "clock") + '"></span><div><strong>' + WWUtils.escapeHtml(item.name) + '</strong><small>' + WWUtils.escapeHtml(item.status + " - " + item.stage) + '</small></div><time>' + WWUtils.escapeHtml(item.createdAt ? new Date(item.createdAt).toLocaleString() : "") + '</time></article>';
    }).join("") : '<div class="empty-inline">No import history yet.</div>';
    renderIcons(host);
  }

  function renderKnowledgeLogs() {
    const host = WWUtils.byId("knowledgeImportLogs");
    if (!host || !window.KnowledgeCenterService) return;
    const logs = KnowledgeCenterService.logs();
    host.innerHTML = logs.length ? logs.map(function (log) {
      return '<article class="log-row log-row--' + WWUtils.escapeHtml(log.level) + '"><strong>' + WWUtils.escapeHtml(log.level) + '</strong><span>' + WWUtils.escapeHtml(log.message) + '</span><time>' + WWUtils.escapeHtml(new Date(log.createdAt).toLocaleTimeString()) + '</time></article>';
    }).join("") : '<div class="empty-inline">Import processing logs will appear here.</div>';
  }

  function renderMaterialBuilder() {
    const host = WWUtils.byId("materialBuilderList");
    const suggestionsHost = WWUtils.byId("materialBuilderSuggestions");
    if (!host) return;
    const rows = state.materialList.map(function (entry) {
      const product = WaterWorksData.byId[entry.productId];
      return product ? { entry: entry, product: product } : null;
    }).filter(Boolean);
    host.innerHTML = rows.length ? rows.map(function (row) {
      const product = row.product;
      return [
        '<article class="material-row" data-product-id="' + WWUtils.escapeHtml(product.id) + '">',
        '<span class="square-icon soft" data-icon="package"></span>',
        '<div><strong>' + WWUtils.escapeHtml(product.name) + '</strong><small>' + WWUtils.escapeHtml(product.manufacturer + " - " + product.partNumber + " - " + product.category) + '</small></div>',
        '<div class="quantity-stepper"><button data-action="material-quantity-dec" data-product-id="' + WWUtils.escapeHtml(product.id) + '">-</button><strong>' + Number(row.entry.quantity || 1) + '</strong><button data-action="material-quantity-inc" data-product-id="' + WWUtils.escapeHtml(product.id) + '">+</button></div>',
        '<button class="icon-button" data-action="material-remove" data-product-id="' + WWUtils.escapeHtml(product.id) + '" aria-label="Remove item"><span data-icon="trash"></span></button>',
        '</article>'
      ].join("");
    }).join("") : '<div class="empty-state"><span data-icon="clipboard"></span><strong>No material list items yet</strong><p>Add products from Product Intelligence to build a quote-ready list.</p></div>';
    if (suggestionsHost) {
      const suggestionIds = WWUtils.unique(rows.reduce(function (ids, row) {
        return ids.concat(row.product.compatible || [], row.product.related || []);
      }, [])).filter(function (id) {
        return !state.materialList.some(function (entry) { return entry.productId === id; });
      }).slice(0, 6);
      suggestionsHost.innerHTML = suggestionIds.length ? '<div class="card-heading"><span><small>Automatic Suggestions</small><strong>Frequently Purchased Together</strong></span></div><div class="compatible-product-grid">' + suggestionIds.map(function (id) {
        const product = WaterWorksData.byId[id];
        return product ? '<button class="compatible-product-card" data-action="workflow-add-material" data-product-id="' + WWUtils.escapeHtml(product.id) + '">' + productArt(product) + '<span><strong>' + WWUtils.escapeHtml(product.name) + '</strong><small>' + WWUtils.escapeHtml(product.manufacturer + " - " + product.partNumber) + '</small></span></button>' : "";
      }).join("") + '</div>' : "";
    }
    renderIcons(document);
  }

  function initModule(pageName) {
    const host = WWUtils.byId(pageName + "Module");
    const cards = WaterWorksData.moduleCards[pageName] || [];
    if (host) {
      host.innerHTML = cards.map(function (card, index) {
        return '<article class="module-card glass-panel"><span class="square-icon" data-icon="' + ["package", "shield", "chart-line"][index % 3] + '"></span><small>' + WWUtils.escapeHtml(card.title) + '</small><strong>' + WWUtils.escapeHtml(card.value) + '</strong><p>' + WWUtils.escapeHtml(card.body) + '</p></article>';
      }).join("");
    }
    renderModuleTables(pageName);
    renderIcons(document);
  }

  function renderModuleTables(pageName) {
    const maps = {
      projectsTable: WaterWorksData.projects.map(function (p) { return [p.name, p.owner, p.status, p.value, p.due]; }),
      standardsTable: WaterWorksData.standards.map(function (s) { return [s.name, s.owner, s.topic, s.status]; }),
      specificationsTable: WaterWorksData.specifications.map(function (s) { return [s.name, s.owner, s.status]; })
    };
    Object.keys(maps).forEach(function (id) {
      const host = WWUtils.byId(id);
      if (!host) return;
      host.innerHTML = '<table class="data-table"><tbody>' + maps[id].map(function (row) {
        return '<tr>' + row.map(function (cell) { return '<td>' + WWUtils.escapeHtml(cell) + '</td>'; }).join("") + '</tr>';
      }).join("") + '</tbody></table>';
    });
  }

  function initCrossReferences() {
    renderCrossReferenceEngine();
    bindCrossReferenceEngine();
  }

  function setSelectOptions(id, values, selected) {
    const select = WWUtils.byId(id);
    if (!select) return;
    select.innerHTML = values.map(function (value) {
      return '<option value="' + WWUtils.escapeHtml(value) + '"' + (selected === value ? " selected" : "") + '>' + WWUtils.escapeHtml(value) + '</option>';
    }).join("");
  }

  function renderCrossReferenceEngine() {
    if (!window.CrossReferenceService) return;
    const entries = CrossReferenceService.list();
    const stats = CrossReferenceService.stats();
    const statsHost = WWUtils.byId("crossReferenceStats");
    const input = WWUtils.byId("crossReferenceSearchInput");
    const resultsHost = WWUtils.byId("crossReferenceResults");
    const metaHost = WWUtils.byId("crossReferenceResultMeta");
    if (input && input.value !== state.crossReferenceFilters.query) input.value = state.crossReferenceFilters.query;
    setSelectOptions("xrefManufacturerFilter", ["All"].concat(WWUtils.unique(entries.reduce(function (all, entry) {
      return all.concat(entry.originalManufacturer, entry.equivalentManufacturer);
    }, [])).sort()), state.crossReferenceFilters.manufacturer);
    setSelectOptions("xrefCategoryFilter", ["All"].concat(WWUtils.unique(entries.map(function (entry) { return entry.category; })).sort()), state.crossReferenceFilters.category);
    setSelectOptions("xrefVerificationFilter", ["All"].concat(WWUtils.unique(entries.map(function (entry) { return entry.verificationStatus; })).sort()), state.crossReferenceFilters.verification);
    if (statsHost) {
      statsHost.innerHTML = [
        statTile("Cross References", String(stats.total), "shuffle", "Indexed equivalencies"),
        statTile("Manufacturers", String(stats.manufacturers), "factory", "Mapped network"),
        statTile("Verified", String(stats.verified), "badge-check", "Catalog-backed"),
        statTile("Avg Confidence", stats.averageConfidence + "%", "chart-line", "Review signal")
      ].join("");
    }
    const results = CrossReferenceService.search(state.crossReferenceFilters.query, {
      filters: state.crossReferenceFilters,
      limit: 60
    });
    if (metaHost) metaHost.textContent = results.length + " cross reference matches";
    if (resultsHost) {
      resultsHost.innerHTML = results.length ? results.map(function (entry) {
        return CrossReferenceRenderer.card(entry, state.crossReferenceFilters.query);
      }).join("") : '<div class="empty-state glass-panel"><span data-icon="shuffle"></span><strong>No cross references found</strong><p>Try a manufacturer, part number, size, material, category, or pressure class.</p></div>';
    }
    renderCrossReferenceHistory();
    renderCrossReferenceImporter();
    renderIcons(document);
  }

  function bindCrossReferenceEngine() {
    const form = WWUtils.byId("crossReferenceSearchForm");
    const input = WWUtils.byId("crossReferenceSearchInput");
    const maker = WWUtils.byId("xrefManufacturerFilter");
    const category = WWUtils.byId("xrefCategoryFilter");
    const verification = WWUtils.byId("xrefVerificationFilter");
    if (input) input.addEventListener("input", WWUtils.debounce(function () {
      state.crossReferenceFilters.query = input.value;
      renderCrossReferenceEngine();
    }, 80));
    if (form) form.addEventListener("submit", function (event) {
      event.preventDefault();
      state.crossReferenceFilters.query = input ? input.value : "";
      renderCrossReferenceEngine();
    });
    if (maker) maker.addEventListener("change", function () {
      state.crossReferenceFilters.manufacturer = maker.value;
      renderCrossReferenceEngine();
    });
    if (category) category.addEventListener("change", function () {
      state.crossReferenceFilters.category = category.value;
      renderCrossReferenceEngine();
    });
    if (verification) verification.addEventListener("change", function () {
      state.crossReferenceFilters.verification = verification.value;
      renderCrossReferenceEngine();
    });
  }

  function renderCrossReferenceHistory() {
    const host = WWUtils.byId("crossReferenceHistory");
    if (!host || !window.CrossReferenceHistory) return;
    const history = CrossReferenceHistory.all();
    host.innerHTML = history.length ? history.map(function (item) {
      return '<button data-route="/crossreferences"><span data-icon="' + WWUtils.escapeHtml(item.icon || "shuffle") + '"></span><strong>' + WWUtils.escapeHtml(item.title) + '</strong><small>' + WWUtils.escapeHtml((item.subtitle || "Reviewed") + " - " + (item.viewedAt || "Recent")) + '</small></button>';
    }).join("") : '<div class="empty-inline">Reviewed cross references will appear here.</div>';
    renderIcons(host);
  }

  function renderCrossReferenceImporter() {
    const host = WWUtils.byId("crossReferenceImporter");
    if (!host || !window.CrossReferenceImporter) return;
    host.innerHTML = '<p>' + WWUtils.escapeHtml(CrossReferenceImporter.describe()) + '</p><div class="chip-row">' + CrossReferenceImporter.supportedFormats.map(function (format) {
      return '<span>' + WWUtils.escapeHtml(format) + '</span>';
    }).join("") + '</div>';
  }

  function initSettings() {
    document.querySelectorAll(".settings-panel input, .settings-panel select").forEach(function (input) {
      input.addEventListener("change", function () {
        WWUtils.setStored("workspace-preferences", {
          name: WWUtils.byId("settingWorkspaceName") ? WWUtils.byId("settingWorkspaceName").value : "Acme Construction Co.",
          region: WWUtils.byId("settingRegion") ? WWUtils.byId("settingRegion").value : "Mountain West",
          brain: WWUtils.byId("settingBrain") ? WWUtils.byId("settingBrain").checked : true
        });
        toast("Workspace preferences saved.");
      });
    });
  }

  function statTile(label, value, iconName, note) {
    return '<article class="knowledge-stat glass-panel"><span data-icon="' + iconName + '"></span><div><strong>' + WWUtils.escapeHtml(value) + '</strong><small>' + WWUtils.escapeHtml(label) + '</small><em>' + WWUtils.escapeHtml(note || "Indexed") + '</em></div></article>';
  }

  function initCatalogs() {
    renderCatalogDashboard();
    const searchInput = WWUtils.byId("catalogSearchInput");
    const searchForm = WWUtils.byId("catalogSearchForm");
    const category = WWUtils.byId("catalogCategoryFilter");
    const sort = WWUtils.byId("catalogSortSelect");
    const favorites = WWUtils.byId("catalogFavoritesOnly");
    if (searchInput) searchInput.addEventListener("input", WWUtils.debounce(function () {
      state.catalogFilters.query = searchInput.value;
      renderCatalogDashboard();
    }, 80));
    if (searchForm) searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      state.catalogFilters.query = searchInput ? searchInput.value : "";
      renderCatalogDashboard();
    });
    if (category) category.addEventListener("change", function () {
      state.catalogFilters.category = category.value;
      renderCatalogDashboard();
    });
    if (sort) sort.addEventListener("change", function () {
      state.catalogFilters.sort = sort.value;
      renderCatalogDashboard();
    });
    if (favorites) favorites.addEventListener("change", function () {
      state.catalogFilters.favoritesOnly = favorites.checked;
      renderCatalogDashboard();
    });
  }

  function renderCatalogDashboard() {
    const statsHost = WWUtils.byId("catalogStats");
    const grid = WWUtils.byId("catalogGrid");
    if (!grid) return;
    const stats = WaterWorksCatalogService.stats();
    const categories = ["All"].concat(WWUtils.unique(WaterWorksCatalogService.list().map(function (catalog) { return catalog.category; })));
    const categorySelect = WWUtils.byId("catalogCategoryFilter");
    if (categorySelect) {
      categorySelect.innerHTML = categories.map(function (category) {
        return '<option value="' + WWUtils.escapeHtml(category) + '"' + (state.catalogFilters.category === category ? " selected" : "") + '>' + WWUtils.escapeHtml(category) + '</option>';
      }).join("");
    }
    const input = WWUtils.byId("catalogSearchInput");
    if (input && input.value !== state.catalogFilters.query) input.value = state.catalogFilters.query;
    const sort = WWUtils.byId("catalogSortSelect");
    if (sort) sort.value = state.catalogFilters.sort;
    const favorites = WWUtils.byId("catalogFavoritesOnly");
    if (favorites) favorites.checked = state.catalogFilters.favoritesOnly;
    if (statsHost) {
      statsHost.innerHTML = [
        statTile("Catalogs", String(stats.catalogCount), "archive", "Governed library"),
        statTile("Products", stats.productCount.toLocaleString(), "package", "Catalog-linked"),
        statTile("Pages", stats.pageCount.toLocaleString(), "file-text", "Viewer ready"),
        statTile("Manufacturers", String(stats.manufacturerCount), "factory", "Source network")
      ].join("");
    }
    const results = WaterWorksCatalogService.filter(state.catalogFilters);
    const metaHost = WWUtils.byId("catalogResultsMeta");
    if (metaHost) metaHost.textContent = results.length + " catalogs found in the knowledge library";
    grid.innerHTML = results.map(catalogCard).join("") || '<div class="empty-state"><span data-icon="archive"></span><strong>No catalogs found</strong><p>Adjust search, category, sorting, or favorite filters.</p></div>';
    renderRecentCatalogs();
    renderCatalogPipeline();
    renderIcons(document);
  }

  function catalogCard(catalog) {
    const favorite = WaterWorksCatalogService.isFavorite(catalog.id);
    return [
      '<article class="catalog-card glass-panel" data-catalog-id="' + catalog.id + '">',
      '<div class="catalog-card__top"><span class="catalog-badge">' + WWUtils.escapeHtml(catalog.manufacturer.slice(0, 3).toUpperCase()) + '</span><span class="card-icon-actions"><button class="icon-button ' + (isPinnedCatalog(catalog.id) ? "is-active" : "") + '" data-action="workflow-pin-catalog" data-catalog-id="' + catalog.id + '" aria-label="Pin catalog"><span data-icon="badge-check"></span></button><button class="icon-button ' + (favorite ? "is-active" : "") + '" data-catalog-action="favorite" aria-label="Favorite catalog"><span data-icon="heart"></span></button></span></div>',
      '<span class="category-pill">' + WWUtils.escapeHtml(catalog.category) + '</span>',
      '<h3>' + WaterWorksSearch.highlight(catalog.title, state.catalogFilters.query) + '</h3>',
      '<p>' + WWUtils.escapeHtml(catalog.manufacturer + " - " + catalog.status + " - " + catalog.ocrStatus) + '</p>',
      '<dl class="catalog-metrics">' + meta("Products", Number(catalog.productCount || 0).toLocaleString()) + meta("Pages", Number(catalog.pageCount || 0).toLocaleString()) + meta("Version", catalog.version) + meta("Updated", catalog.lastUpdated) + '</dl>',
      '<div class="version-line"><strong>Version history</strong><span>' + WWUtils.escapeHtml((catalog.versionHistory[0] && catalog.versionHistory[0].note) || "Ready for revision tracking") + '</span></div>',
      '<div class="product-card__actions"><button class="secondary-button" data-catalog-action="download"><span data-icon="download"></span> Download</button><button class="primary-button" data-catalog-action="open"><span data-icon="book-open"></span> Open Viewer</button></div>',
      '</article>'
    ].join("");
  }

  function renderRecentCatalogs() {
    const host = WWUtils.byId("recentCatalogs");
    if (!host) return;
    host.innerHTML = WaterWorksCatalogService.recent().map(function (catalog) {
      return '<button data-route="/catalogs/' + catalog.id + '"><span data-icon="archive"></span><strong>' + WWUtils.escapeHtml(catalog.title) + '</strong><small>' + WWUtils.escapeHtml(catalog.manufacturer + " - Page " + ((catalog.recentPages || [1])[0] || 1)) + '</small></button>';
    }).join("");
  }

  function renderCatalogPipeline() {
    const host = WWUtils.byId("catalogPipeline");
    if (!host) return;
    host.innerHTML = WaterWorksImportService.supportedFormats.map(function (format) {
      return '<article><strong>' + WWUtils.escapeHtml(format.type) + '</strong><span>' + WWUtils.escapeHtml(format.extension.toUpperCase()) + '</span><small>' + WWUtils.escapeHtml(format.futureService) + '</small></article>';
    }).join("");
  }

  function renderCatalogViewer(id) {
    const host = WWUtils.byId("catalogViewerHost");
    const catalog = WaterWorksCatalogService.get(id);
    if (!host) return;
    if (!catalog) {
      host.innerHTML = '<div class="notfound-card glass-panel"><h1>Catalog not found</h1><p>This catalog is not available in the local knowledge library.</p><button class="primary-button" data-route="/catalogs">Back to Catalogs</button></div>';
      return;
    }
    WaterWorksCatalogService.recordView(catalog, catalog.recentPages[0] || 1);
    const favorite = WaterWorksCatalogService.isFavorite(catalog.id);
    host.innerHTML = [
      '<div class="catalog-viewer-shell">',
      '<aside class="catalog-viewer-sidebar glass-panel" data-catalog-id="' + catalog.id + '">',
      '<button class="secondary-button" data-route="/catalogs"><span data-icon="chevron-right"></span> Library</button>',
      '<div class="card-heading compact"><span><small>Page thumbnails</small><strong>' + WWUtils.escapeHtml(catalog.title) + '</strong></span></div>',
      '<div id="catalogThumbnails" class="catalog-thumbnails">' + thumbnailButtons(catalog).join("") + '</div>',
      '<div class="card-heading compact"><span><small>Bookmarks</small><strong>Saved pages</strong></span></div>',
      '<div class="knowledge-list">' + catalog.bookmarks.map(function (bookmark) { return '<button data-catalog-page="' + bookmark.page + '"><span data-icon="book-open"></span><strong>Page ' + bookmark.page + '</strong><small>' + WWUtils.escapeHtml(bookmark.label) + '</small></button>'; }).join("") + '</div>',
      '</aside>',
      '<main class="catalog-viewer-main glass-panel" data-catalog-id="' + catalog.id + '">',
      '<header class="catalog-viewer-header"><div><span class="eyebrow">' + WWUtils.escapeHtml(catalog.manufacturer) + '</span><h1>' + WWUtils.escapeHtml(catalog.title) + '</h1><p>' + WWUtils.escapeHtml(catalog.category + " - " + catalog.pageCount + " pages - " + catalog.status + " - " + catalog.ocrStatus) + '</p></div><div class="detail-actions"><button class="secondary-button" data-catalog-action="favorite"><span data-icon="heart"></span> ' + (favorite ? "Favorited" : "Favorite") + '</button><button class="secondary-button" data-catalog-action="download"><span data-icon="download"></span> Download</button></div></header>',
      '<section class="catalog-viewer-toolbar"><form id="catalogJumpForm"><input id="catalogPageInput" type="number" min="1" max="' + catalog.pageCount + '" value="' + ((catalog.recentPages || [1])[0] || 1) + '"><button class="secondary-button">Jump</button></form><label><span data-icon="search"></span><input id="catalogViewerSearch" type="search" placeholder="Search inside catalog"></label><button class="icon-button" data-action="module-action" title="Zoom out"><span data-icon="search"></span></button><button class="icon-button" data-action="module-action" title="Zoom in"><span data-icon="plus"></span></button></section>',
      '<section id="catalogPageCanvas" class="catalog-page-canvas"></section>',
      '<section class="catalog-viewer-bottom"><div><h3>Search Results</h3><div id="catalogViewerResults" class="viewer-results"></div></div><div><h3>Metadata</h3><table class="data-table"><tbody><tr><th>Version</th><td>' + WWUtils.escapeHtml(catalog.version) + '</td></tr><tr><th>Updated</th><td>' + WWUtils.escapeHtml(catalog.lastUpdated) + '</td></tr><tr><th>Products</th><td>' + Number(catalog.productCount || 0).toLocaleString() + '</td></tr><tr><th>OCR</th><td>' + WWUtils.escapeHtml(catalog.ocrStatus) + '</td></tr></tbody></table></div></section>',
      '</main></div>'
    ].join("");
    bindCatalogViewer(catalog);
    selectCatalogPage(catalog, (catalog.recentPages || [1])[0] || 1);
    renderCatalogSearchResults(catalog, "");
    renderIcons(host);
  }

  function thumbnailButtons(catalog) {
    const pages = WWUtils.unique([1, 2, 3].concat(catalog.recentPages || [], (catalog.bookmarks || []).map(function (bookmark) { return bookmark.page; }), [catalog.pageCount])).filter(function (page) {
      return page >= 1 && page <= catalog.pageCount;
    }).slice(0, 12);
    return pages.map(function (page) {
      return '<button data-catalog-page="' + page + '"><span>Page</span><strong>' + page + '</strong></button>';
    });
  }

  function bindCatalogViewer(catalog) {
    const host = WWUtils.byId("catalogViewerHost");
    const jump = WWUtils.byId("catalogJumpForm");
    const search = WWUtils.byId("catalogViewerSearch");
    if (host) {
      host.addEventListener("click", function (event) {
        const pageButton = event.target.closest("[data-catalog-page]");
        if (!pageButton) return;
        selectCatalogPage(catalog, Number(pageButton.getAttribute("data-catalog-page")) || 1);
      });
    }
    if (jump) {
      jump.addEventListener("submit", function (event) {
        event.preventDefault();
        selectCatalogPage(catalog, Number(WWUtils.byId("catalogPageInput").value) || 1);
      });
    }
    if (search) {
      search.addEventListener("input", WWUtils.debounce(function () {
        renderCatalogSearchResults(catalog, search.value);
      }, 80));
    }
  }

  function selectCatalogPage(catalog, page) {
    const bounded = Math.max(1, Math.min(Number(page) || 1, catalog.pageCount));
    const canvas = WWUtils.byId("catalogPageCanvas");
    const input = WWUtils.byId("catalogPageInput");
    if (input) input.value = bounded;
    if (canvas) {
      canvas.innerHTML = '<div class="catalog-page-preview"><span>Catalog Page</span><strong>' + bounded + '</strong><p>' + WWUtils.escapeHtml(catalog.title) + '</p><small>Future PDF rendering and OCR highlight layer placeholder</small></div>';
    }
    document.querySelectorAll("[data-catalog-page]").forEach(function (button) {
      button.classList.toggle("is-active", Number(button.getAttribute("data-catalog-page")) === bounded);
    });
  }

  function renderCatalogSearchResults(catalog, query) {
    const host = WWUtils.byId("catalogViewerResults");
    if (!host) return;
    const results = WaterWorksCatalogService.searchInsideCatalog(catalog, query);
    host.innerHTML = results.length ? results.map(function (result) {
      return '<button data-catalog-page="' + result.page + '"><strong>Page ' + result.page + ' - ' + WWUtils.escapeHtml(result.title) + '</strong><small>' + WaterWorksSearch.highlight(result.snippet, query) + '</small></button>';
    }).join("") : '<div class="empty-inline">Search catalog metadata, bookmarks, and future OCR text.</div>';
  }

  function initManufacturers() {
    renderManufacturerDirectory();
    const input = WWUtils.byId("manufacturerSearchInput");
    const form = WWUtils.byId("manufacturerSearchForm");
    if (input) input.addEventListener("input", WWUtils.debounce(function () {
      state.manufacturerQuery = input.value;
      renderManufacturerDirectory();
    }, 80));
    if (form) form.addEventListener("submit", function (event) {
      event.preventDefault();
      state.manufacturerQuery = input ? input.value : "";
      renderManufacturerDirectory();
    });
  }

  function renderManufacturerDirectory() {
    const statsHost = WWUtils.byId("manufacturerStats");
    const grid = WWUtils.byId("manufacturerGrid");
    if (!grid) return;
    const stats = WaterWorksManufacturerService.stats();
    if (statsHost) {
      statsHost.innerHTML = [
        statTile("Manufacturers", String(stats.manufacturerCount), "factory", "Approved network"),
        statTile("Products", stats.productCount.toLocaleString(), "package", "Linked records"),
        statTile("Catalogs", stats.catalogCount.toLocaleString(), "archive", "Source library"),
        statTile("Specifications", stats.specCount.toLocaleString(), "file-check", "Indexed references")
      ].join("");
    }
    const input = WWUtils.byId("manufacturerSearchInput");
    if (input && input.value !== state.manufacturerQuery) input.value = state.manufacturerQuery;
    const makers = WaterWorksManufacturerService.filter(state.manufacturerQuery);
    grid.innerHTML = makers.map(manufacturerCard).join("") || '<div class="empty-state"><span data-icon="factory"></span><strong>No manufacturers found</strong><p>Try ADS, Mueller, Ford, Tyler Union, Romac, JM Eagle, EBAA, Sigma, Star Pipe, US Pipe, Kennedy, Clow, AVK, or Smith Blair.</p></div>';
    renderIcons(document);
  }

  function manufacturerCard(maker) {
    const products = WaterWorksManufacturerService.productsFor(maker.id).slice(0, 3);
    return [
      '<article class="manufacturer-card glass-panel">',
      '<div class="manufacturer-card__top">' + makerLogo(maker) + '<span class="card-icon-actions"><span class="category-pill">' + Number(maker.catalogCount || 0) + ' catalogs</span><button class="icon-button ' + (isPinnedManufacturer(maker.id) ? "is-active" : "") + '" data-action="workflow-pin-manufacturer" data-manufacturer-id="' + maker.id + '" aria-label="Pin manufacturer"><span data-icon="badge-check"></span></button></span></div>',
      '<h3>' + WaterWorksSearch.highlight(maker.name, state.manufacturerQuery) + '</h3>',
      '<p>' + WaterWorksSearch.highlight(maker.description, state.manufacturerQuery) + '</p>',
      '<dl class="catalog-metrics">' + meta("Products", Number(maker.productCount || 0).toLocaleString()) + meta("Catalogs", Number(maker.catalogCount || 0).toLocaleString()) + meta("Downloads", String((maker.downloads || []).length)) + meta("Specs", String((maker.specifications || []).length)) + '</dl>',
      '<div class="chip-row">' + (maker.specifications || []).slice(0, 3).map(function (spec) { return '<span>' + WWUtils.escapeHtml(spec) + '</span>'; }).join("") + '</div>',
      '<div class="featured-line">' + (products.length ? products.map(function (product) { return '<small>' + WWUtils.escapeHtml(product.name) + '</small>'; }).join("") : '<small>Featured products ready for catalog mapping</small>') + '</div>',
      '<div class="product-card__actions"><button class="secondary-button" data-route="/catalogs"><span data-icon="archive"></span> Catalogs</button><button class="primary-button" data-route="/manufacturers/' + maker.id + '"><span data-icon="external-link"></span> Profile</button></div>',
      '</article>'
    ].join("");
  }

  function renderManufacturerDetail(id) {
    const host = WWUtils.byId("manufacturerDetailHost");
    const maker = WaterWorksManufacturerService.get(id);
    if (!host) return;
    if (!maker) {
      host.innerHTML = '<div class="notfound-card glass-panel"><h1>Manufacturer not found</h1><p>This manufacturer is not available in the local knowledge library.</p><button class="primary-button" data-route="/manufacturers">Back to Manufacturers</button></div>';
      return;
    }
    const products = WaterWorksManufacturerService.productsFor(id);
    const catalogs = WaterWorksManufacturerService.catalogsFor(id);
    host.innerHTML = [
      '<section class="manufacturer-profile-hero glass-panel">',
      makerLogo(maker, true),
      '<div><span class="eyebrow">Manufacturer Profile</span><h1>' + WWUtils.escapeHtml(maker.name) + '</h1><p>' + WWUtils.escapeHtml(maker.description) + '</p><div class="chip-row"><span>' + Number(maker.productCount || 0).toLocaleString() + ' products</span><span>' + Number(maker.catalogCount || 0).toLocaleString() + ' catalogs</span><span>' + WWUtils.escapeHtml(maker.website) + '</span></div></div>',
      '<button class="primary-button" data-route="/catalogs"><span data-icon="archive"></span> View Catalogs</button>',
      '</section>',
      '<section class="manufacturer-profile-grid">',
      detailSection("Downloads", (maker.downloads || []).map(function (item) { return '<button class="download-row"><span data-icon="download"></span>' + WWUtils.escapeHtml(item) + '<small>Placeholder</small></button>'; }).join("") || '<div class="empty-inline">Downloads ready for import.</div>'),
      detailSection("Specifications", '<div class="chip-row">' + (maker.specifications || []).map(function (spec) { return '<span>' + WWUtils.escapeHtml(spec) + '</span>'; }).join("") + '</div>'),
      detailSection("Catalogs", '<div class="knowledge-list">' + catalogs.map(function (catalog) { return '<button data-route="/catalogs/' + catalog.id + '"><span data-icon="archive"></span><strong>' + WWUtils.escapeHtml(catalog.title) + '</strong><small>' + WWUtils.escapeHtml(catalog.pageCount + " pages - " + catalog.status) + '</small></button>'; }).join("") + '</div>'),
      detailSection("Featured Products", '<div class="related-grid">' + products.slice(0, 4).map(function (product) { return productCard(product, "", true); }).join("") + '</div>'),
      '</section>'
    ].join("");
    renderIcons(host);
  }

  function openCommandPalette() {
    const palette = WWUtils.byId("commandPalette");
    const input = WWUtils.byId("commandInput");
    if (!palette || !input) return;
    palette.hidden = false;
    input.value = "";
    renderCommandResults("");
    window.setTimeout(function () { input.focus(); }, 20);
  }

  function closeCommandPalette() {
    const palette = WWUtils.byId("commandPalette");
    if (palette) palette.hidden = true;
  }

  function renderCommandResults(query) {
    const host = WWUtils.byId("commandResults");
    if (!host) return;
    const extra = [].concat(
      WWUtils.getStored("recent-searches", []),
      WWUtils.getStored("recent-viewed-products", []),
      WWUtils.getStored("recent-conversations", [])
    );
    const results = WaterWorksSearch.searchCommand(query, extra);
    host.innerHTML = results.map(function (result) {
      return '<button class="command-row" data-command-path="' + WWUtils.escapeHtml(result.path) + '"><span data-icon="' + result.icon + '"></span><span><strong>' + WaterWorksSearch.highlight(result.title, query) + '</strong><small>' + WWUtils.escapeHtml(result.type + " - " + result.subtitle) + '</small></span></button>';
    }).join("") || '<div class="empty-state"><span data-icon="search"></span><strong>No matches</strong><p>Try a product, page, project, standard, or command.</p></div>';
    renderIcons(host);
  }

  function bindCommandPalette() {
    const input = WWUtils.byId("commandInput");
    const results = WWUtils.byId("commandResults");
    if (input) input.addEventListener("input", WWUtils.debounce(function () { renderCommandResults(input.value); }, 50));
    if (results) {
      results.addEventListener("click", function (event) {
        const row = event.target.closest("[data-command-path]");
        if (!row) return;
        executeCommand(row.getAttribute("data-command-path"));
      });
    }
  }

  function executeCommand(path) {
    closeCommandPalette();
    if (path.indexOf("command:") === 0) {
      const command = path.replace("command:", "");
      if (command === "clear-searches") {
        WWUtils.setStored("recent-searches", []);
        toast("Recent searches cleared.");
      } else if (command === "toggle-sidebar") {
        toggleSidebar();
      } else if (command === "ask-brain") {
        navigate("/brain");
      } else if (command === "open-search") {
        navigate("/search");
      } else if (command === "open-knowledge" || command === "review-queue") {
        navigate("/knowledge");
      } else if (command === "new-project") {
        navigate("/projects");
        toast("New project workflow placeholder opened.");
      } else if (command === "new-quote") {
        navigate("/quotes");
        toast("Quote builder placeholder opened.");
      }
      return;
    }
    navigate(path);
  }

  function initPage(pageName, params) {
    document.body.setAttribute("data-current-page", pageName);
    renderIcons(document);
    if (pageName === "dashboard") renderWorkspace();
    if (pageName === "search") initUniversalSearch();
    if (pageName === "knowledge") initKnowledgeCenter();
    if (pageName === "products") initProducts();
    if (pageName === "productdetail") renderProductDetail(params && params.id);
    if (pageName === "catalogs") initCatalogs();
    if (pageName === "catalogviewer") renderCatalogViewer(params && params.id);
    if (pageName === "manufacturers") initManufacturers();
    if (pageName === "manufacturerdetail") renderManufacturerDetail(params && params.id);
    if (pageName === "brain") initBrain();
    if (pageName === "crossreferences") initCrossReferences();
    if (WaterWorksData.moduleCards[pageName] && ["catalogs", "manufacturers", "crossreferences"].indexOf(pageName) === -1) initModule(pageName);
    if (pageName === "quotes") renderMaterialBuilder();
    if (pageName === "settings") initSettings();
  }

  function initShell() {
    if (window.ThemeService) ThemeService.apply();
    renderNav();
    renderIcons(document);
    renderNotificationCenter();
    bindShell();
    bindCommandPalette();
    if (!window.__waterworksHubKnowledgeListener) {
      window.__waterworksHubKnowledgeListener = true;
      window.addEventListener("knowledgecenter:updated", function () {
        if (document.body.getAttribute("data-current-page") === "knowledge") renderKnowledgeCenter();
        if (document.body.getAttribute("data-current-page") === "search") renderUniversalSearch();
        if (document.body.getAttribute("data-current-page") === "dashboard") renderDashboardImportQueue();
      });
    }
  }

  window.WWState = {
    isFavorite,
    state
  };

  window.WWUI = {
    initShell,
    initPage,
    renderIcons,
    setActiveNav,
    navigate,
    toast
  };
})();
