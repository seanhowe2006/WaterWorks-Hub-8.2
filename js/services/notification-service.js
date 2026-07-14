(function () {
  "use strict";

  const storageKey = "notifications-state";

  function seeded() {
    const base = WaterWorksKnowledge ? WaterWorksKnowledge.getCollection("notifications") : (WaterWorksData.notifications || []);
    const stored = WWUtils.getStored(storageKey, {});
    return base.map(function (item) {
      return Object.assign({}, item, stored[item.id] || {});
    });
  }

  function list() {
    return seeded();
  }

  function unreadCount() {
    return list().filter(function (item) { return !item.read; }).length;
  }

  function markAllRead() {
    const state = {};
    list().forEach(function (item) {
      state[item.id] = Object.assign({}, item, { read: true });
    });
    WWUtils.setStored(storageKey, state);
    return list();
  }

  function add(notification) {
    const state = WWUtils.getStored(storageKey, {});
    const id = notification.id || "notif-" + Date.now();
    state[id] = Object.assign({ id: id, read: false, time: "Now", icon: "bell", type: "Workspace" }, notification);
    WWUtils.setStored(storageKey, state);
    return state[id];
  }

  window.NotificationCenterService = {
    list,
    unreadCount,
    markAllRead,
    add
  };
})();
