(function () {
  "use strict";

  const staticRoutes = {
    "/dashboard": "dashboard",
    "/search": "search",
    "/products": "products",
    "/manufacturers": "manufacturers",
    "/knowledge": "knowledge",
    "/catalogs": "catalogs",
    "/projects": "projects",
    "/crossreferences": "crossreferences",
    "/brain": "brain",
    "/standards": "standards",
    "/specifications": "specifications",
    "/quotes": "quotes",
    "/inventory": "inventory",
    "/analytics": "analytics",
    "/customers": "customers",
    "/companies": "companies",
    "/administration": "administration",
    "/settings": "settings"
  };

  let current = { path: "/dashboard", page: "dashboard", params: {} };

  function parseRoute() {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash || hash === "/") return { path: "/dashboard", page: "dashboard", params: {}, redirect: true };
    if (staticRoutes[hash]) return { path: hash, page: staticRoutes[hash], params: {} };
    const productMatch = hash.match(/^\/products\/([a-z0-9-]+)$/i);
    if (productMatch) return { path: hash, page: "productdetail", params: { id: productMatch[1] } };
    const catalogMatch = hash.match(/^\/catalogs\/([a-z0-9-]+)$/i);
    if (catalogMatch) return { path: hash, page: "catalogviewer", params: { id: catalogMatch[1] } };
    const manufacturerMatch = hash.match(/^\/manufacturers\/([a-z0-9-]+)$/i);
    if (manufacturerMatch) return { path: hash, page: "manufacturerdetail", params: { id: manufacturerMatch[1] } };
    return { path: hash, page: "notfound", params: {} };
  }

  function loadingTemplate() {
    return '<div class="loading-panel glass-panel"><span class="loading-spinner"></span><strong>Loading WaterWorks Hub...</strong></div>';
  }

  function render() {
    const app = WWUtils.byId("app");
    if (!app) return;
    const route = parseRoute();
    if (route.redirect) {
      window.location.replace("#/dashboard");
      return;
    }
    current = route;
    const palette = WWUtils.byId("commandPalette");
    if (palette) palette.hidden = true;
    WWUI.setActiveNav(route.path);
    app.innerHTML = loadingTemplate();
    WWUI.renderIcons(app);
    window.fetch("pages/" + route.page + ".html", { cache: "no-cache" })
      .then(function (response) {
        if (!response.ok) throw new Error("Missing page " + route.page);
        return response.text();
      })
      .then(function (html) {
        app.innerHTML = html;
        WWUI.setActiveNav(route.path);
        WWUI.initPage(route.page, route.params);
        window.scrollTo({ top: 0, behavior: "smooth" });
      })
      .catch(function () {
        app.innerHTML = '<div class="notfound-card glass-panel"><h1>Page failed to load</h1><p>WaterWorks Hub could not load this module. Check that the pages folder is published with the app.</p><button class="primary-button" data-route="/dashboard">Go to Dashboard</button></div>';
        WWUI.renderIcons(app);
      });
  }

  function init() {
    window.addEventListener("hashchange", render);
    render();
  }

  window.WWRouter = {
    init,
    refresh: render,
    get current() {
      return current;
    }
  };
})();
