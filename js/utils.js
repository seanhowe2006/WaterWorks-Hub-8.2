(function () {
  "use strict";

  const storagePrefix = "waterworks-hub-alpha:";

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokenize(value) {
    return normalizeText(value).split(" ").filter(Boolean);
  }

  function unique(values) {
    return Array.from(new Set((values || []).filter(Boolean)));
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function slug(value) {
    return normalizeText(value).replace(/\s+/g, "-");
  }

  function getStored(key, fallback) {
    try {
      const raw = window.localStorage.getItem(storagePrefix + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function setStored(key, value) {
    try {
      window.localStorage.setItem(storagePrefix + key, JSON.stringify(value));
    } catch (error) {
      console.warn("WaterWorks Hub could not persist", key, error);
    }
  }

  function pushRecent(key, item, idField, limit) {
    const max = limit || 12;
    const field = idField || "id";
    const existing = getStored(key, []);
    const next = [item].concat(existing.filter(function (entry) {
      return entry && entry[field] !== item[field];
    })).slice(0, max);
    setStored(key, next);
    return next;
  }

  function debounce(callback, delay) {
    let timeoutId;
    return function debounced() {
      const args = arguments;
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(function () {
        callback.apply(null, args);
      }, delay);
    };
  }

  function formatList(values, fallback) {
    return Array.isArray(values) && values.length ? values.join(", ") : (fallback || "Not specified");
  }

  function formatDateTime(date) {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }).format(date || new Date());
  }

  function byId(id) {
    return document.getElementById(id);
  }

  window.WWUtils = {
    normalizeText,
    tokenize,
    unique,
    escapeHtml,
    slug,
    getStored,
    setStored,
    pushRecent,
    debounce,
    formatList,
    formatDateTime,
    byId
  };
})();
