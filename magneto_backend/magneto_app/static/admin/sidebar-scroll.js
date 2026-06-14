/**
 * Keep Jazzmin sidebar scroll position when opening a model from the bottom of the list.
 */
(function () {
  var STORAGE_KEY = "magneto_admin_sidebar_scroll";

  function getSidebar() {
    return (
      document.querySelector(".main-sidebar .sidebar") ||
      document.querySelector(".main-sidebar") ||
      document.querySelector("aside.main-sidebar")
    );
  }

  function saveScroll() {
    var sidebar = getSidebar();
    if (!sidebar) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, String(sidebar.scrollTop));
    } catch (e) {
      /* ignore */
    }
  }

  function restoreScroll() {
    var sidebar = getSidebar();
    if (!sidebar) return;
    try {
      var value = sessionStorage.getItem(STORAGE_KEY);
      if (value === null) return;
      var top = parseInt(value, 10);
      if (!Number.isFinite(top)) return;
      sidebar.scrollTop = top;
    } catch (e) {
      /* ignore */
    }
  }

  document.addEventListener(
    "click",
    function (event) {
      var link = event.target.closest(".main-sidebar a[href]");
      if (!link) return;
      saveScroll();
    },
    true
  );

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", restoreScroll);
  } else {
    restoreScroll();
  }

  window.addEventListener("load", restoreScroll);
})();
