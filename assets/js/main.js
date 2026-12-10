/* National Museums of Kenya — redesign concept: interactions */
(function () {
  "use strict";

  var body = document.body;
  var header = document.querySelector("[data-header]");
  var navToggle = document.querySelector("[data-nav-toggle]");
  var navPanel = document.querySelector("[data-nav-panel]");
  var openers = document.querySelectorAll("[data-search-open]");
  var dialog = document.querySelector("[data-search-dialog]");

  /* Header: add depth once the page scrolls */
  if (header) {
    var setHeaderState = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    setHeaderState();
    window.addEventListener("scroll", setHeaderState, { passive: true });

    // Keep anchor offsets in sync with the real rendered header height.
    var syncHeaderHeight = function () {
      var h = Math.round(header.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty("--header-h", h + "px");
      }
    };
    syncHeaderHeight();
    window.addEventListener("resize", syncHeaderHeight);
  }

  /* Mobile navigation */
  if (navToggle && navPanel) {
    var sheet = navPanel.querySelector(".mobile-panel__sheet");
    var closeButtons = navPanel.querySelectorAll("[data-nav-close]");
    var lastFocused = null;

    var focusable = function () {
      if (!sheet) return [];
      return Array.prototype.slice
        .call(sheet.querySelectorAll('a[href], button:not([disabled]), summary, input, [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) {
          return el.offsetParent !== null;
        });
    };

    var openNav = function () {
      lastFocused = document.activeElement === body ? navToggle : document.activeElement;
      body.classList.add("nav-open");
      navPanel.setAttribute("aria-hidden", "false");
      navToggle.setAttribute("aria-expanded", "true");
      navToggle.setAttribute("aria-label", "Close menu");

      var focusFirst = function () {
        var items = focusable();
        if (items.length && body.classList.contains("nav-open")) items[0].focus();
      };

      window.requestAnimationFrame(focusFirst);
      window.setTimeout(focusFirst, 40);
    };

    var closeNav = function (restoreFocus) {
      body.classList.remove("nav-open");
      navPanel.setAttribute("aria-hidden", "true");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
      if (restoreFocus !== false) {
        var target = lastFocused && lastFocused !== body ? lastFocused : navToggle;
        target.focus();
      }
    };

    navToggle.addEventListener("click", function () {
      if (body.classList.contains("nav-open")) {
        closeNav();
      } else {
        openNav();
      }
    });

    Array.prototype.forEach.call(closeButtons, function (button) {
      button.addEventListener("click", function () {
        closeNav();
      });
    });

    navPanel.addEventListener("click", function (event) {
      var link = event.target.closest("a[href]");
      if (link && !link.getAttribute("href").startsWith("http")) closeNav(false);
    });

    document.addEventListener("keydown", function (event) {
      if (!body.classList.contains("nav-open")) return;

      if (event.key === "Escape") {
        closeNav();
        return;
      }

      if (event.key === "Tab") {
        var items = focusable();
        if (!items.length) return;
        var first = items[0];
        var last = items[items.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1120 && body.classList.contains("nav-open")) {
        closeNav(false);
      }
    });
  }

  /* Search dialog: live search over the local page index */
  if (dialog && openers.length) {
    var searchForm = dialog.querySelector("[data-search-form]");
    var searchInput = dialog.querySelector("#search-input");
    var searchResults = dialog.querySelector("[data-search-results]");
    var searchHint = dialog.querySelector("[data-search-hint]");
    var searchIndex = window.NMK_SEARCH_INDEX || [];

    var searchData = searchIndex.map(function (item) {
      return {
        title: String(item.t || ""),
        url: String(item.u || ""),
        desc: String(item.d || ""),
        keys: String(item.k || "").toLowerCase(),
        text: String(item.x || "").toLowerCase(),
        lower: String(item.t || "").toLowerCase()
      };
    });

    var escapeHtml = function (value) {
      return String(value).replace(/[&<>"]/g, function (character) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[character];
      });
    };

    var renderSearch = function () {
      if (!searchResults) return;
      var query = (searchInput ? searchInput.value : "").trim().toLowerCase();

      if (query.length < 2) {
        searchResults.hidden = true;
        searchResults.innerHTML = "";
        if (searchHint) searchHint.hidden = false;
        return;
      }

      var tokens = query.split(/\s+/).filter(Boolean);
      var hits = [];

      searchData.forEach(function (item) {
        var score = 0;
        var matchedAll = true;

        tokens.forEach(function (token) {
          var tokenScore = 0;
          if (item.lower.indexOf(token) === 0) tokenScore += 8;
          else if (item.lower.indexOf(token) > -1) tokenScore += 6;
          if (item.desc.toLowerCase().indexOf(token) > -1) tokenScore += 3;
          if (item.keys.indexOf(token) > -1) tokenScore += 2;
          if (item.text.indexOf(token) > -1) tokenScore += 1;

          if (tokenScore === 0) matchedAll = false;
          score += tokenScore;
        });

        if (matchedAll) hits.push({ item: item, score: score });
      });

      hits.sort(function (a, b) {
        return b.score - a.score;
      });

      var shown = hits.slice(0, 8);
      if (searchHint) searchHint.hidden = true;
      searchResults.hidden = false;

      if (!shown.length) {
        searchResults.innerHTML =
          '<p class="search-empty">No pages match &ldquo;' +
          escapeHtml(query) +
          '&rdquo;. Try &ldquo;Fort Jesus&rdquo;, &ldquo;tickets&rdquo; or &ldquo;research&rdquo;.</p>';
        return;
      }

      searchResults.innerHTML = shown
        .map(function (hit) {
          return (
            '<a class="search-result" href="' +
            escapeHtml(hit.item.url) +
            '"><span class="search-result__title">' +
            escapeHtml(hit.item.title) +
            '</span><span class="search-result__desc">' +
            escapeHtml(hit.item.desc) +
            "</span></a>"
          );
        })
        .join("");
    };

    if (searchInput) searchInput.addEventListener("input", renderSearch);

    if (searchForm) {
      searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var first = searchResults && searchResults.querySelector("a");
        if (first) window.location.href = first.getAttribute("href");
      });
    }

    Array.prototype.forEach.call(openers, function (button) {
      button.addEventListener("click", function () {
        if (typeof dialog.showModal === "function") {
          if (searchInput) {
            searchInput.value = "";
            renderSearch();
            searchInput.focus();
          }
          dialog.showModal();
        }
      });
    });

    var closeSearch = dialog.querySelector("[data-search-close]");
    if (closeSearch) {
      closeSearch.addEventListener("click", function () {
        dialog.close();
      });
    }

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
  }

  /* Scroll reveals, only when motion is welcome */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealItems = document.querySelectorAll("[data-reveal]");

  if (!reduceMotion && revealItems.length) {
    document.documentElement.classList.add("reveal-ready");

    var revealInView = function () {
      var limit = window.innerHeight * 0.92;

      Array.prototype.forEach.call(revealItems, function (item) {
        if (item.classList.contains("is-visible")) return;
        var rect = item.getBoundingClientRect();
        if (rect.top < limit && rect.bottom > 0) {
          item.classList.add("is-visible");
        }
      });
    };

    revealInView();
    window.addEventListener("scroll", revealInView, { passive: true });
    window.addEventListener("resize", revealInView);
  }

  /* Scroll spy for in-page navigation */
  var subnavLinks = document.querySelectorAll('.subnav a[href^="#"]');

  if (subnavLinks.length) {
    var linkFor = {};
    var sections = [];

    Array.prototype.forEach.call(subnavLinks, function (link) {
      var id = link.getAttribute("href").slice(1);
      var section = document.getElementById(id);
      if (section) {
        linkFor[id] = link;
        sections.push(section);
      }
    });

    var setActive = function (id) {
      Array.prototype.forEach.call(subnavLinks, function (link) {
        link.removeAttribute("aria-current");
      });
      if (linkFor[id]) linkFor[id].setAttribute("aria-current", "true");
    };

    var spyTicking = false;

    var updateSpy = function () {
      spyTicking = false;
      if (!sections.length) return;

      var header = document.querySelector(".site-header");
      var subnav = document.querySelector(".subnav");
      var offset =
        (header ? header.offsetHeight : 0) +
        (subnav ? subnav.offsetHeight : 0) +
        24;

      // The active section is the last one whose top has passed the reading line.
      var active = sections[0];
      Array.prototype.forEach.call(sections, function (section) {
        if (section.getBoundingClientRect().top - offset <= 0) {
          active = section;
        }
      });
      setActive(active.id);
    };

    var requestSpy = function () {
      if (!spyTicking) {
        spyTicking = true;
        window.requestAnimationFrame(updateSpy);
      }
    };

    updateSpy();
    window.addEventListener("scroll", requestSpy, { passive: true });
    window.addEventListener("resize", requestSpy);
  }

  /* Region filters on the museums index */
  var filterGroups = document.querySelectorAll("[data-filters]");

  Array.prototype.forEach.call(filterGroups, function (group) {
    var buttons = group.querySelectorAll("[data-filter]");
    var items = group.querySelectorAll("[data-region]");
    var count = group.querySelector("[data-filter-count]");
    var total = items.length;

    if (!buttons.length || !items.length) return;

    var apply = function (value) {
      var shown = 0;
      Array.prototype.forEach.call(items, function (item) {
        var match = value === "all" || item.getAttribute("data-region") === value;
        item.classList.toggle("is-hidden", !match);
        if (match) shown += 1;
      });
      if (count) {
        count.textContent =
          value === "all"
            ? "Showing all " + total + " entries."
            : "Showing " + shown + " of " + total + " entries.";
      }
    };

    Array.prototype.forEach.call(buttons, function (button) {
      button.addEventListener("click", function () {
        Array.prototype.forEach.call(buttons, function (other) {
          other.setAttribute("aria-pressed", String(other === button));
        });
        apply(button.getAttribute("data-filter"));
      });
    });

    apply("all");
  });

  /* Static feedback form: compose an email instead of posting */
  var feedbackForms = document.querySelectorAll("[data-feedback-form]");

  Array.prototype.forEach.call(feedbackForms, function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var address = form.getAttribute("data-feedback-email");
      var get = function (name) {
        var field = form.elements.namedItem(name);
        return field ? field.value.trim() : "";
      };
      var subject = get("subject") || "Website enquiry";
      var body =
        "Name: " + get("name") + "\n" +
        "Email: " + get("email") + "\n\n" +
        get("message");
      window.location.href =
        "mailto:" + address +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
    });
  });

  /* Current year */
  var years = document.querySelectorAll("[data-year]");
  Array.prototype.forEach.call(years, function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
