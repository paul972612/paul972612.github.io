/* CV page: a vertical timeline. Year marks run down the left at equal
   spacing; every tile reaches from its end date (top) down to its start date
   (bottom), so its height is how long the station lasted (short ones get a
   minimum height). Stations that overlap sit side by side, the one that
   began first on the left.
   Edit the entries below; leave url empty to hide the website link. */
(function () {
  "use strict";

  var TOP_YEAR = 2027;   // first mark on the axis; running stations start here
  var YEAR_PX = 300;     // distance between two year marks (desktop)
  var MIN_TILE_H = 230;  // short stations get at least this height, in px
  var TILE_MAX = 340;    // widest a tile gets, in px
  var TILE_MIN = 200;    // below this the timeline falls back to a list
  var TILE_GAP = 8;      // space between back-to-back stations in one column
  var AXIS_PAD = 12;     // room above the first mark

  var CV = [
    // ---------------------------------------------------------------- work
    {
      type: "work",
      name: "MOND – Mobility New Designs",
      role: "Consultant for mobility and transformation",
      from: "04/2023", to: "today",
      url: "https://mond.org",
      points: [
        "Worked on 13 consulting projects (€5k–80k) for industrial groups, listed property developers, housing companies, economic development agencies and cities, often alongside public transport operators; led 3 of them as the clients’ main contact",
        "Business development: proposals incl. 10+ competitive tenders and an 18-month consortium project (€228,800 in total), including its business case; secured €264,000 in EU funding",
        "Designed and ran data-driven analyses (employee surveys, site, HR and public transport data) and turned them into prioritised packages of measures",
        "Shaped organisational development, process optimisation and strategy; prepared decision papers for the management",
        "Co-designed and delivered transformation trainings, e.g. for two cohorts of middle managers at an automotive group and for the managing directors of municipal economic development agencies",
        "Built an AI agent (Claude API) that screens public tenders automatically"
      ]
    },
    {
      type: "work",
      name: "brand eins Agentur für Konstruktive Wirtschaft",
      role: "Founding member and project manager (freelance)",
      from: "09/2024", to: "today",
      url: "https://www.brandeins.de/akw",
      points: [
        "Built up the agency as one of four founding members and developed its business model and focus together with the management",
        "Co-led three pilot projects for an industrial company, a city and a chamber of commerce",
        "Designed and facilitated six workshops with 10–30 participants, mostly C-level and middle management"
      ]
    },
    {
      type: "work",
      name: "TH Wildau",
      role: "Lecturer (adjunct)",
      from: "06/2026", to: "01/2027",
      url: "https://www.th-wildau.de/studieren-und-weiterbilden/studiengaenge/mobilitaet-umwelt-logistik-b-sc",
      linkLabel: "programme",
      points: [
        "Teaching in the B.Sc. Mobility, Environment, Logistics, a programme that treats the environment as the link between sustainable mobility and logistics",
        "Designed and taught a new module (5 ECTS) on social-science and social-psychology perspectives and human–machine interaction in mobility and logistics, for more than 40 students"
      ]
    },
    {
      type: "work",
      name: "JobRad",
      role: "Working student, marketing",
      from: "03/2022", to: "03/2023",
      url: "https://www.jobrad.org",
      points: [
        "Ran and further developed the “Demoday” event format, operationally and strategically",
        "Researched local political positions for the political communications team"
      ]
    },
    {
      type: "work",
      name: "University of Freiburg",
      role: "Tutor, teaching assistant and student assistant",
      from: "03/2019", to: "03/2022",
      url: "https://uni-freiburg.de",
      points: [
        "Ran a tutorial for more than 25 students of history",
        "Technical and organisational support for courses of several chairs and the Centre for Key Qualifications"
      ]
    },
    {
      type: "work",
      name: "Bundestag constituency office",
      role: "Intern",
      from: "08/2021", to: "09/2021",
      url: "",
      points: [
        "Researched and prepared briefing dossiers for public appearances of a Member of the Bundestag",
        "Coordinated and supported the federal election campaign",
        "Office administration"
      ]
    },
    {
      type: "work",
      name: "Side jobs",
      role: "Stagehand, assembly and manufacturing",
      from: "08/2016", to: "12/2018",
      url: "",
      points: [
        "Stagehand for a concert service",
        "Agency worker in assembly at an industrial manufacturer",
        "Holiday jobs in parts manufacturing"
      ]
    },

    // ----------------------------------------------------------- education
    {
      type: "education",
      name: "FH Potsdam",
      role: "M.A. Urban Futures",
      from: "09/2023", to: "09/2026",
      url: "https://www.fh-potsdam.de",
      points: [
        "Thesis: Urban governance and sustainable mobility – an empirical cluster analysis",
        "Focus on data science and modelling, quantitative governance, mobility and social research, and transformation management",
        "Final grade 1.2"
      ]
    },
    {
      type: "education",
      name: "University of Freiburg",
      role: "B.A. History and Sociology",
      from: "04/2020", to: "09/2023",
      url: "https://uni-freiburg.de",
      points: [
        "Focus on spatial theory and historical research on the state, the 19th and early 20th century, systems theory and organisational sociology",
        "Final grade 1.6"
      ]
    },
    {
      type: "education",
      name: "University of Freiburg",
      role: "B.A. Political Science and History",
      from: "09/2017", to: "04/2022",
      url: "https://uni-freiburg.de",
      points: [
        "Focus on political theory, qualitative research in political science and research on local politics",
        "Final grade 1.3"
      ]
    },
    {
      type: "education",
      name: "Masaryk University Brno",
      role: "Social Science (Erasmus)",
      from: "09/2019", to: "03/2020",
      url: "https://www.muni.cz/en",
      points: [
        "Focus on EU governance and European studies"
      ]
    },
    {
      type: "education",
      name: "Gymnasium",
      role: "Abitur (university entrance qualification)",
      from: "09/2008", to: "06/2016",
      url: "",
      points: [
        "Final grade 2.1",
        "Awarded the Franz Schnabel Memorial Medal for history"
      ]
    }
  ];

  // ------------------------------------------------------------------ helpers

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // "04/2023" -> 2023.25 (start of that month); end dates count to the end
  // of their month; "today" is today
  function toYears(mmYYYY, isEnd) {
    if (mmYYYY === "today") {
      var d = new Date();
      return d.getFullYear() + (d.getMonth() + d.getDate() / 31) / 12;
    }
    var p = mmYYYY.split("/");
    return +p[1] + (+p[0] - 1 + (isEnd ? 1 : 0)) / 12;
  }

  function dates(e) {
    return escapeHtml(e.from) + " – " + escapeHtml(e.to);
  }

  // ------------------------------------------------------------------ render

  var timeline = document.getElementById("cv-timeline");
  var buttons = document.querySelectorAll(".cv-view-btn");
  var currentView = "work";
  var flipped = {}; // index -> true, kept across re-layouts

  function tileHtml(e, i) {
    var link = e.url
      ? '<a class="cv-link" href="' + escapeHtml(e.url) + '" target="_blank" rel="noopener">' +
          "<span>" + escapeHtml(e.linkLabel || "website") + "</span><span>&nearr;</span></a>"
      : "";
    var on = !!flipped[i];
    return (
      '<div class="cv-cell">' +
        '<div class="tile cv-tile' + (on ? " is-flipped" : "") + '" role="button" tabindex="0" aria-pressed="' + on + '" data-i="' + i + '">' +
          '<div class="tile-inner">' +
            '<div class="tile-face tile-front cv-front">' +
              '<div class="tile-top"><span>' + dates(e) + "</span><span>+</span></div>" +
              '<div class="cv-front-body">' +
                '<h3 class="cv-name">' + escapeHtml(e.name) + "</h3>" +
                '<p class="cv-role">' + escapeHtml(e.role) + "</p>" +
              "</div>" +
            "</div>" +
            '<div class="tile-face tile-back cv-back">' +
              '<div class="tile-top"><span>' + dates(e) + "</span><span>&minus;</span></div>" +
              '<div class="tile-back-body">' +
                '<h3 class="tile-back-title">' + escapeHtml(e.name) + "</h3>" +
                '<ul class="tile-steps">' +
                  e.points.map(function (p) { return "<li>" + escapeHtml(p) + "</li>"; }).join("") +
                "</ul>" +
              "</div>" +
              link +
            "</div>" +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  // y position (px from the top) of a point in time. The year labels are
  // marks: "2026" stands for January 2026, so 09/2026 sits 9/12 of the way
  // from the 2026 mark up to the 2027 mark.
  function yOf(years, yearPx) {
    return AXIS_PAD + (TOP_YEAR - years) * yearPx;
  }

  // put each station into a column: oldest first, each into the leftmost
  // column where it does not overlap anything already there
  function assignLanes(items) {
    var lanes = []; // per lane: the highest (smallest) y already taken
    items.slice()
      .sort(function (a, b) { return a.start - b.start; })
      .forEach(function (it) {
        var lane = 0;
        while (lane < lanes.length && lanes[lane] < it.top + it.height - 1) lane++;
        lanes[lane] = it.top;
        it.lane = lane;
      });
    return lanes.length;
  }

  function render(view) {
    currentView = view;
    var styles = getComputedStyle(timeline);
    var gap = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--gap")) * 16 || 16;
    var yearCol = parseFloat(styles.getPropertyValue("--cv-year-col")) * 16 || 96;
    var yearPx = window.innerWidth < 860 ? YEAR_PX * 0.8 : YEAR_PX;
    var avail = timeline.clientWidth - yearCol;

    var items = [];
    CV.forEach(function (e, i) {
      if (e.type !== view) return;
      var start = toYears(e.from, false);
      // anything still running (or ending after the top mark) starts at the top
      var end = e.to === "today" ? TOP_YEAR : Math.min(toYears(e.to, true), TOP_YEAR);
      var top = yOf(end, yearPx);
      // as long as the station lasted, but never too small to read
      var height = Math.max(yOf(start, yearPx) - top, MIN_TILE_H);
      items.push({ e: e, i: i, start: start, top: top, height: height });
    });

    var n = assignLanes(items);
    var tileW = Math.min(TILE_MAX, (avail - (n - 1) * gap) / n);
    if (tileW < TILE_MIN) tileW = 0;

    var html;
    if (!tileW) {
      // narrow screens: newest first, one under the other
      timeline.classList.add("is-list");
      timeline.style.height = "";
      html = items
        .sort(function (a, b) { return a.top - b.top || b.start - a.start; })
        .map(function (it) { return '<div class="cv-track">' + tileHtml(it.e, it.i) + "</div>"; })
        .join("");
    } else {
      timeline.classList.remove("is-list");
      var minYear = Math.floor(Math.min.apply(null, items.map(function (it) { return it.start; })));
      var height = yOf(minYear, yearPx) + AXIS_PAD;
      items.forEach(function (it) { height = Math.max(height, it.top + it.height); });

      html = '<div class="cv-axis">';
      for (var y = TOP_YEAR; y >= minYear; y--) {
        html += '<span class="cv-year-label" style="top:' + yOf(y, yearPx) + 'px">' + y + "</span>";
      }
      html += "</div>";
      items.forEach(function (it) {
        // a small gap so back-to-back stations in one column don't touch
        html +=
          '<div class="cv-track" style="top:' + it.top + "px;height:" + (it.height - TILE_GAP) +
            "px;left:" + (yearCol + it.lane * (tileW + gap)) + "px;width:" + tileW + 'px">' +
            tileHtml(it.e, it.i) +
          "</div>";
      });
      timeline.style.height = height + "px";
    }
    timeline.innerHTML = html;

    buttons.forEach(function (b) {
      var on = b.getAttribute("data-view") === view;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });

    fitNames();
  }

  // shrink each name until no word sticks out of the tile
  function fitNames() {
    timeline.querySelectorAll(".cv-name").forEach(function (el) {
      el.style.fontSize = "";
      var size = parseFloat(getComputedStyle(el).fontSize);
      var guard = 0;
      var body = el.parentNode;
      while ((el.scrollWidth > el.clientWidth + 1 || body.scrollHeight > body.clientHeight + 1) &&
             size > 16 && guard++ < 80) {
        size -= 1;
        el.style.fontSize = size + "px";
      }
    });
  }

  // ------------------------------------------------------------------ events

  function flip(tile) {
    var on = !tile.classList.contains("is-flipped");
    tile.classList.toggle("is-flipped", on);
    tile.setAttribute("aria-pressed", on);
    var i = tile.getAttribute("data-i");
    if (on) flipped[i] = true; else delete flipped[i];
  }

  timeline.addEventListener("click", function (ev) {
    if (ev.target.closest(".cv-link")) return; // follow the link, don't flip
    var tile = ev.target.closest(".cv-tile");
    if (tile) flip(tile);
  });

  timeline.addEventListener("keydown", function (ev) {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    if (ev.target.closest(".cv-link")) return;
    var tile = ev.target.closest(".cv-tile");
    if (!tile) return;
    ev.preventDefault();
    flip(tile);
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.key !== "Escape") return;
    timeline.querySelectorAll(".cv-tile.is-flipped").forEach(flip);
  });

  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      var view = b.getAttribute("data-view");
      history.replaceState(null, "", view === "work" ? location.pathname : "#" + view);
      render(view);
    });
  });

  var resizeTimer, lastWidth = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth === lastWidth) return; // ignore mobile toolbar jumps
    lastWidth = window.innerWidth;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { render(currentView); }, 150);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNames);

  render(location.hash === "#education" ? "education" : "work");
})();
