(function () {
  "use strict";

  const storageKey = "theme-preference";
  const modes = ["system", "light", "dark"];

  function systemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function preference() {
    return WWUtils.getStored(storageKey, "system");
  }

  function resolvedTheme() {
    const pref = preference();
    return pref === "system" ? systemTheme() : pref;
  }

  function apply() {
    const pref = preference();
    const resolved = resolvedTheme();
    document.documentElement.setAttribute("data-theme-preference", pref);
    document.documentElement.setAttribute("data-theme", resolved);
    document.body.setAttribute("data-theme", resolved);
    return { preference: pref, resolved: resolved };
  }

  function set(mode) {
    const next = modes.indexOf(mode) === -1 ? "system" : mode;
    WWUtils.setStored(storageKey, next);
    return apply();
  }

  function cycle() {
    const current = preference();
    const next = modes[(modes.indexOf(current) + 1) % modes.length];
    return set(next);
  }

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
      if (preference() === "system") apply();
    });
  }

  window.ThemeService = {
    modes,
    preference,
    resolvedTheme,
    apply,
    set,
    cycle
  };
})();
