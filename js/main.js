/*
 * Main UI controller: navigation, project filtering & details,
 * live GitHub status sync, and scroll-reveal observer.
 */
(function (global, doc) {
  "use strict";

  function createEl(tag, className, text) {
    var el = doc.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function createExternalArrowIcon() {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = doc.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    var p1 = doc.createElementNS(svgNS, "path");
    p1.setAttribute("d", "M7 17 17 7");
    var p2 = doc.createElementNS(svgNS, "path");
    p2.setAttribute("d", "M8 7h9v9");

    svg.appendChild(p1);
    svg.appendChild(p2);
    return svg;
  }

  function createDownloadIcon() {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = doc.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    var p1 = doc.createElementNS(svgNS, "path");
    p1.setAttribute("d", "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4");
    var p2 = doc.createElementNS(svgNS, "polyline");
    p2.setAttribute("points", "7 10 12 15 17 10");
    var p3 = doc.createElementNS(svgNS, "line");
    p3.setAttribute("x1", "12");
    p3.setAttribute("x2", "12");
    p3.setAttribute("y1", "15");
    p3.setAttribute("y2", "3");

    svg.appendChild(p1);
    svg.appendChild(p2);
    svg.appendChild(p3);
    return svg;
  }

  function renderProjectCard(project) {
    var card = createEl("article", "project-card");
    card.dataset.domains = project.domains.join(",");

    var topBlock = createEl("div");

    var metaRow = createEl("div", "project-card-top");
    metaRow.appendChild(createEl("span", "project-category", project.category));

    var liveMeta = createEl("span", "project-meta-live tabular");
    var langText = project.primaryLanguage || project.fallbackLanguage;
    var yearText = project.updatedYear || project.fallbackUpdated;
    var starsVal = typeof project.stars === "number" ? project.stars : project.fallbackStars;
    var metaParts = [langText, yearText];
    if (starsVal > 0) {
      metaParts.push(starsVal + (starsVal === 1 ? " star" : " stars"));
    }
    liveMeta.textContent = metaParts.join(" · ");
    metaRow.appendChild(liveMeta);

    var title = createEl("h3", "project-title");
    var titleLink = createEl("a", "", project.title);
    titleLink.href = project.repoUrl;
    titleLink.target = "_blank";
    titleLink.rel = "noopener noreferrer";
    title.appendChild(titleLink);

    var summary = createEl("p", "project-summary", project.summary);

    var detailsId = "details-" + project.id;
    var details = createEl("div", "project-details");
    details.id = detailsId;
    details.hidden = true;
    details.appendChild(createEl("p", "", project.architectureNote));

    if (Array.isArray(project.highlights) && project.highlights.length > 0) {
      details.appendChild(
        createEl("p", "", "Highlights: " + project.highlights.join("; ") + ".")
      );
    }

    var techList = createEl("ul", "project-tech");
    techList.setAttribute("aria-label", "Technologies used");
    project.technologies.forEach(function (tech) {
      techList.appendChild(createEl("li", "", tech));
    });

    topBlock.appendChild(metaRow);
    topBlock.appendChild(title);
    topBlock.appendChild(summary);
    topBlock.appendChild(details);
    topBlock.appendChild(techList);

    var actions = createEl("div", "project-actions");
    var links = createEl("div", "project-links");

    var repoLink = createEl("a", "project-link");
    repoLink.href = project.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.appendChild(createEl("span", "", "Repository"));
    repoLink.appendChild(createExternalArrowIcon());
    links.appendChild(repoLink);

    if (project.liveUrl) {
      var demoLink = createEl("a", "project-link");
      demoLink.href = project.liveUrl;
      demoLink.target = "_blank";
      demoLink.rel = "noopener noreferrer";
      demoLink.appendChild(createEl("span", "", "Live App"));
      demoLink.appendChild(createExternalArrowIcon());
      links.appendChild(demoLink);
    }

    var toggleBtn = createEl("button", "project-toggle", "Technical notes");
    toggleBtn.type = "button";
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-controls", detailsId);
    toggleBtn.addEventListener("click", function () {
      var expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
      toggleBtn.textContent = expanded ? "Technical notes" : "Hide notes";
      details.hidden = expanded;
    });

    actions.appendChild(links);
    actions.appendChild(toggleBtn);

    card.appendChild(topBlock);
    card.appendChild(actions);

    return card;
  }

  function renderProjects(projects, activeFilter) {
    var grid = doc.getElementById("projects-grid");
    if (!grid) return;

    grid.innerHTML = "";
    var filtered = projects.filter(function (project) {
      return activeFilter === "all" || project.domains.indexOf(activeFilter) !== -1;
    });

    filtered.forEach(function (project) {
      grid.appendChild(renderProjectCard(project));
    });
  }

  function initProjects() {
    var baseProjects = global.PortfolioProjects ? global.PortfolioProjects.list : [];
    var currentProjects = baseProjects.slice();
    var activeFilter = "all";
    var statusTextEl = doc.getElementById("github-status-text");
    var statusDotEl = doc.getElementById("github-status-dot");

    renderProjects(currentProjects, activeFilter);

    var filterButtons = doc.querySelectorAll(".filter-btn[data-filter]");
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeFilter = btn.dataset.filter || "all";
        filterButtons.forEach(function (other) {
          other.setAttribute("aria-pressed", String(other === btn));
        });
        renderProjects(currentProjects, activeFilter);
      });
    });

    if (global.PortfolioGitHub) {
      global.PortfolioGitHub.loadEnrichedProjects(baseProjects).then(function (result) {
        currentProjects = result.projects;
        renderProjects(currentProjects, activeFilter);
        if (statusTextEl) {
          statusTextEl.textContent = result.statusText;
        }
        if (statusDotEl) {
          var anyLive = result.projects.some(function (p) {
            return Boolean(p.isLiveSynced);
          });
          statusDotEl.classList.toggle("is-live", anyLive);
        }
      });
    }
  }

  function initMobileNav() {
    var toggle = doc.getElementById("nav-toggle");
    var drawer = doc.getElementById("mobile-drawer");
    var iconOpen = doc.getElementById("nav-icon-open");
    var iconClose = doc.getElementById("nav-icon-close");
    if (!toggle || !drawer) return;

    function setOpen(isOpen) {
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      drawer.hidden = !isOpen;
      drawer.classList.toggle("is-open", isOpen);
      if (iconOpen && iconClose) {
        iconOpen.hidden = isOpen;
        iconClose.hidden = !isOpen;
      }
    }

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    global.addEventListener("resize", function () {
      if (global.innerWidth > 768 && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
      }
    });
  }

  function initActiveSectionNav() {
    var navLinks = Array.prototype.slice.call(doc.querySelectorAll(".site-nav a[href^='#']"));
    if (!navLinks.length || typeof IntersectionObserver === "undefined") return;

    var linkById = Object.create(null);
    navLinks.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      if (id) linkById[id] = link;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var activeLink = linkById[entry.target.id];
          if (!activeLink) return;
          navLinks.forEach(function (link) {
            link.removeAttribute("aria-current");
          });
          activeLink.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    Object.keys(linkById).forEach(function (id) {
      var section = doc.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  function initRevealAnimations() {
    var elements = doc.querySelectorAll(".reveal");
    if (!elements.length) return;

    var reducedMotion =
      global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || typeof IntersectionObserver === "undefined") {
      elements.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initFooterYear() {
    var yearEl = doc.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function renderBookCard(book) {
    var card = createEl("article", "book-card");

    var metaRow = createEl("div", "project-card-top");
    metaRow.appendChild(createEl("span", "project-category", book.category));
    metaRow.appendChild(
      createEl(
        "span",
        "project-meta-live tabular",
        [book.format, book.pages, book.fileSize, book.edition].join(" · ")
      )
    );

    var title = createEl("h3", "project-title", book.title);
    var subtitle = createEl("p", "book-subtitle", book.subtitle);
    var summary = createEl("p", "project-summary", book.summary);

    var specsGrid = createEl("dl", "book-specs");
    book.specs.forEach(function (spec) {
      var item = createEl("div", "book-spec-item");
      item.appendChild(createEl("dt", "", spec.label));
      item.appendChild(createEl("dd", "tabular", spec.value));
      specsGrid.appendChild(item);
    });

    var topicList = createEl("ul", "project-tech");
    topicList.setAttribute("aria-label", "Topics covered");
    book.topics.forEach(function (topic) {
      topicList.appendChild(createEl("li", "", topic));
    });

    var tocId = "toc-" + book.id;
    var details = createEl("div", "project-details");
    details.id = tocId;
    details.hidden = true;

    var tocList = createEl("ul", "book-toc-list");
    book.parts.forEach(function (part) {
      tocList.appendChild(createEl("li", "", part));
    });
    details.appendChild(tocList);

    var actions = createEl("div", "project-actions");
    var links = createEl("div", "project-links");

    var downloadBtn = createEl("a", "btn btn-primary");
    downloadBtn.href = book.fileUrl;
    downloadBtn.setAttribute("download", book.downloadName);
    downloadBtn.appendChild(createDownloadIcon());
    downloadBtn.appendChild(createEl("span", "", "Download Free PDF (" + book.fileSize + ")"));
    links.appendChild(downloadBtn);

    var readLink = createEl("a", "project-link");
    readLink.href = book.fileUrl;
    readLink.target = "_blank";
    readLink.rel = "noopener noreferrer";
    readLink.appendChild(createEl("span", "", "Open in Browser"));
    readLink.appendChild(createExternalArrowIcon());
    links.appendChild(readLink);

    var toggleBtn = createEl("button", "project-toggle", "Table of contents");
    toggleBtn.type = "button";
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-controls", tocId);
    toggleBtn.addEventListener("click", function () {
      var expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
      toggleBtn.textContent = expanded ? "Table of contents" : "Hide contents";
      details.hidden = expanded;
    });

    actions.appendChild(links);
    actions.appendChild(toggleBtn);

    card.appendChild(metaRow);
    card.appendChild(title);
    card.appendChild(subtitle);
    card.appendChild(summary);
    card.appendChild(specsGrid);
    card.appendChild(topicList);
    card.appendChild(details);
    card.appendChild(actions);

    return card;
  }

  function initBooks() {
    var grid = doc.getElementById("books-grid");
    var books = global.PortfolioBooks ? global.PortfolioBooks.list : [];
    if (!grid || !books.length) return;

    grid.innerHTML = "";
    books.forEach(function (book) {
      grid.appendChild(renderBookCard(book));
    });
  }

  doc.addEventListener("DOMContentLoaded", function () {
    initProjects();
    initBooks();
    initMobileNav();
    initActiveSectionNav();
    initRevealAnimations();
    initFooterYear();
  });
})(window, document);
