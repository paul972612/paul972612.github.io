(function () {
  "use strict";

  var DATA = window.PROJECTS_DATA;
  var allProjects = DATA.projects;

  var state = {
    sortMode: "random",
    selectedTopics: new Set(),
    selectedSkills: new Set(),
    flippedId: null,
    randomOrder: null
  };

  var grid = document.getElementById("project-grid");
  var topicsList = document.getElementById("topics-list");
  var skillsList = document.getElementById("skills-list");
  var siteName = document.getElementById("site-name");

  /* ---------------------------------------------------------------- */
  /* Helpers                                                            */
  /* ---------------------------------------------------------------- */

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function chronologicalOrder() {
    return allProjects.slice().sort(function (a, b) {
      return parseInt(b.id, 10) - parseInt(a.id, 10);
    });
  }

  function hasAny(list, set) {
    return set.size === 0 || list.some(function (x) { return set.has(x); });
  }

  function matchesFilters(project) {
    return hasAny(project.topics, state.selectedTopics) &&
      hasAny(project.skills, state.selectedSkills);
  }

  function escapeHtml(str) {
    var div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  /*
   * Largest font size (px) at which el still fits into maxW x maxH.
   * Binary search; el must be laid out (visible) when this runs.
   */
  function fitText(el, maxW, maxH, min, max) {
    var lo = min;
    var hi = max;
    for (var i = 0; i < 12; i++) {
      var mid = (lo + hi) / 2;
      el.style.fontSize = mid + "px";
      var fits = el.scrollWidth <= maxW && (maxH === null || el.offsetHeight <= maxH);
      if (fits) lo = mid; else hi = mid;
    }
    el.style.fontSize = Math.floor(lo) + "px";
  }

  function fitTitles() {
    grid.querySelectorAll(".tile-title-box").forEach(function (box) {
      var title = box.firstElementChild;
      var h = box.clientHeight;
      if (!h) return;
      fitText(title, box.clientWidth, h, 14, h * 0.55);
    });
  }

  // The name spans about 2/3 of the bar on desktop, the full width on mobile.
  function fitName() {
    var bar = siteName.parentElement;
    var style = getComputedStyle(bar);
    var width = bar.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    var share = window.matchMedia("(max-width: 860px)").matches ? 1 : 2 / 3;
    fitText(siteName, width * share, null, 32, 600);
  }

  function fitAll() {
    fitName();
    fitTitles();
  }

  /* ---------------------------------------------------------------- */
  /* Rendering: project grid                                            */
  /* ---------------------------------------------------------------- */

  function currentBaseOrder() {
    if (state.sortMode === "chronological") {
      return chronologicalOrder();
    }
    if (!state.randomOrder) {
      state.randomOrder = shuffle(allProjects);
    }
    return state.randomOrder;
  }

  // Placeholder texts ("Lorem ipsum ...") stay in the data but are not shown;
  // a real description appears as soon as it is filled in.
  // A description is either one text or a list of three steps
  // (aim, approach, outcome), shown as a short bullet list.
  function descriptionSteps(project) {
    var d = project.description || "";
    var steps = Array.isArray(d) ? d : [d];
    steps = steps.map(function (s) { return String(s).trim(); })
      .filter(function (s) { return s !== ""; });
    if (!steps.length || /^lorem ipsum/i.test(steps[0])) return [];
    return steps;
  }

  var STEP_LABELS = ["Aim", "Approach", "Outcome"];

  function descriptionHtml(project) {
    var steps = descriptionSteps(project);
    if (!steps.length) return "";
    if (steps.length === 1) {
      return '<p class="tile-description">' + escapeHtml(steps[0]) + "</p>";
    }
    return '<ul class="tile-steps">' + steps.map(function (s, i) {
      return "<li>" +
        (STEP_LABELS[i] ? '<strong class="tile-step-label">' + STEP_LABELS[i] + ":</strong> " : "") +
        escapeHtml(s) + "</li>";
    }).join("") + "</ul>";
  }

  function tileTop(project) {
    return '<div class="tile-top">' +
      '<span class="tile-id">' + escapeHtml(project.id) + "</span>" +
      '<span class="tile-year">' + escapeHtml(project.year) + "</span>" +
    "</div>";
  }

  function renderGrid() {
    var visible = currentBaseOrder().filter(matchesFilters);

    grid.innerHTML = "";
    grid.classList.toggle("is-empty", visible.length === 0);

    visible.forEach(function (project) {
      var cell = document.createElement("div");
      cell.className = "tile-cell";

      var flipped = project.id === state.flippedId;

      // own project page on this site: a wide button under the summary, same tab
      var moreHtml = project.page
        ? '<a class="tile-more" href="' + escapeHtml(project.page) + '">' +
            "<span>MORE</span><span>→</span></a>"
        : "";

      // a live tool: the same wide button, opens in a new tab
      if (project.tool) {
        moreHtml += '<a class="tile-more" href="' + escapeHtml(project.tool) +
          '" target="_blank" rel="noopener"><span>OPEN THE TOOL</span><span>↗</span></a>';
      }

      var linkHtml = "";
      if (project.link) {
        linkHtml =
          '<a class="tile-link" href="' + escapeHtml(project.link) +
          '" target="_blank" rel="noopener">VIEW PROJECT →</a>';
      }

      var tags = project.topics.concat(project.skills).map(escapeHtml).join(" · ");

      cell.innerHTML =
        '<div class="tile' + (flipped ? " is-flipped" : "") + '" data-id="' + escapeHtml(project.id) +
          '" role="button" tabindex="0" aria-pressed="' + flipped + '">' +
          '<div class="tile-inner">' +
            '<div class="tile-face tile-front">' +
              tileTop(project) +
              '<div class="tile-title-box"><h3 class="tile-title">' + escapeHtml(project.title) + "</h3></div>" +
              '<div class="tile-meta"></div>' +
            "</div>" +
            '<div class="tile-face tile-back">' +
              tileTop(project) +
              '<div class="tile-back-body">' +
                '<h3 class="tile-back-title">' + escapeHtml(project.title) + "</h3>" +
                '<p class="tile-summary">' + escapeHtml(project.summary) + "</p>" +
                moreHtml +
                descriptionHtml(project) +
                '<p class="tile-tags">' + tags + "</p>" +
              "</div>" +
              '<div class="tile-meta">' + linkHtml + "</div>" +
            "</div>" +
          "</div>" +
        "</div>";

      grid.appendChild(cell);
    });

    fitTitles();
  }

  // Flipping only toggles classes (no re-render), so the CSS turn animates.
  function setFlipped(id) {
    state.flippedId = id;
    grid.querySelectorAll(".tile").forEach(function (tile) {
      var on = tile.dataset.id === id;
      tile.classList.toggle("is-flipped", on);
      tile.setAttribute("aria-pressed", on);
    });
  }

  grid.addEventListener("click", function (e) {
    // Clicks inside the grid never mean "outside the grid" — stop them here so
    // the document-level "click outside closes it" listener below never sees them.
    e.stopPropagation();

    if (e.target.closest(".tile-link, .tile-more")) {
      // let the link navigate; don't flip the tile
      return;
    }
    var tile = e.target.closest(".tile");
    if (!tile) return;

    var id = tile.dataset.id;
    setFlipped(state.flippedId === id ? null : id);
  });

  grid.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var tile = e.target.closest(".tile");
    if (!tile || e.target !== tile) return;
    e.preventDefault();
    var id = tile.dataset.id;
    setFlipped(state.flippedId === id ? null : id);
  });

  document.addEventListener("click", function () {
    if (state.flippedId) setFlipped(null);
  });

  /* ---------------------------------------------------------------- */
  /* Rendering: topic / skill filter lists                             */
  /* ---------------------------------------------------------------- */

  // Number of projects with this topic that also match the current skills
  // (topics are OR-ed among each other, so other selected topics don't count).
  function topicCount(topic) {
    return allProjects.filter(function (p) {
      return p.topics.indexOf(topic) !== -1 && hasAny(p.skills, state.selectedSkills);
    }).length;
  }

  function skillCount(skill) {
    return allProjects.filter(function (p) {
      return p.skills.indexOf(skill) !== -1 && hasAny(p.topics, state.selectedTopics);
    }).length;
  }

  function renderFilterList(listEl, items, selectedSet, countFn, kind) {
    listEl.innerHTML = "";
    items.forEach(function (item) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "plate-btn filter-item";
      btn.dataset.value = item;
      btn.dataset.kind = kind;

      var count = countFn(item);
      var isActive = selectedSet.has(item);

      btn.innerHTML = escapeHtml(item) + '<span class="filter-count">' + count + "</span>";
      if (isActive) btn.classList.add("is-active");
      if (!isActive && count === 0) btn.classList.add("is-disabled");

      li.appendChild(btn);
      listEl.appendChild(li);
    });
  }

  function renderFilters() {
    renderFilterList(topicsList, DATA.topics, state.selectedTopics, topicCount, "topic");
    renderFilterList(skillsList, DATA.skills, state.selectedSkills, skillCount, "skill");
  }

  function onFilterClick(e) {
    var btn = e.target.closest(".filter-item");
    if (!btn || btn.classList.contains("is-disabled")) return;

    var value = btn.dataset.value;
    var set = btn.dataset.kind === "topic" ? state.selectedTopics : state.selectedSkills;

    if (set.has(value)) {
      set.delete(value);
    } else {
      set.add(value);
    }

    state.flippedId = null;
    renderFilters();
    renderGrid();
  }

  topicsList.addEventListener("click", onFilterClick);
  skillsList.addEventListener("click", onFilterClick);

  /* ---------------------------------------------------------------- */
  /* Sort toggle                                                       */
  /* ---------------------------------------------------------------- */

  var sortButtons = document.querySelectorAll(".sort-btn");

  sortButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.dataset.sort;
      if (mode === "random") {
        state.randomOrder = shuffle(allProjects);
      }
      state.sortMode = mode;
      state.flippedId = null;

      sortButtons.forEach(function (b) {
        b.classList.toggle("is-active", b.dataset.sort === mode);
      });

      renderGrid();
    });
  });

  /* ---------------------------------------------------------------- */
  /* Mobile accordion for topics / skills                               */
  /* ---------------------------------------------------------------- */

  var mobileQuery = window.matchMedia("(max-width: 860px)");

  document.querySelectorAll(".filter-label").forEach(function (label) {
    label.addEventListener("click", function () {
      if (!mobileQuery.matches) return;
      var listEl = document.getElementById(label.dataset.toggle);
      var isOpen = listEl.classList.toggle("is-open");
      label.classList.toggle("is-open", isOpen);
    });
  });

  /* ---------------------------------------------------------------- */
  /* Init                                                               */
  /* ---------------------------------------------------------------- */

  renderFilters();
  renderGrid();
  fitName();

  // refit once Geist has loaded (metrics differ from the fallback font)
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitAll);
  }

  // Refit whenever the grid or the name bar changes width (window resize,
  // columns jumping, zoom), not only on window resize events.
  if (window.ResizeObserver) {
    var widths = new WeakMap();
    var observer = new ResizeObserver(function (entries) {
      entries.forEach(function (entry) {
        var w = Math.round(entry.contentRect.width);
        if (widths.get(entry.target) === w) return; // height-only change
        widths.set(entry.target, w);
        if (entry.target === grid) fitTitles(); else fitName();
      });
    });
    observer.observe(grid);
    observer.observe(siteName.parentElement);
  } else {
    var resizeTimer = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(fitAll, 120);
    });
  }
})();
