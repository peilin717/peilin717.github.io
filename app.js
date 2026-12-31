(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const ICONS = {
    location: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    scholar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    orcid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="9" y1="10" x2="9" y2="16"/><circle cx="9" cy="7.5" r="0.5" fill="currentColor"/><path d="M12.5 16v-6h2.2a3 3 0 0 1 0 6h-2.2z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
  };

  let state = {
    lang: getInitialLang(),
    pubFilter: "all"
  };

  let toastTimer = null;

  function getInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = params.get("lang");
      if (qLang === "en" || qLang === "zh") return qLang;
      const saved = localStorage.getItem("site-lang");
      if (saved === "en" || saved === "zh") return saved;
    } catch (e) {}
    return DATA.meta.defaultLang || "en";
  }

  (function applyQueryTheme() {
    try {
      const qTheme = new URLSearchParams(window.location.search).get("theme");
      if (qTheme === "dark" || qTheme === "light") {
        document.documentElement.setAttribute("data-theme", qTheme);
      }
    } catch (e) {}
  })();

  function t(val) {
    if (val && typeof val === "object" && (val.en !== undefined || val.zh !== undefined)) {
      return val[state.lang] !== undefined ? val[state.lang] : val.en;
    }
    return val || "";
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg);
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {}
    document.body.removeChild(ta);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderNav() {
    const ui = DATA.ui[state.lang];
    document.title = ui.pageTitle;
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.getElementById("nav-brand-name").textContent = t(DATA.profile.name);
    document.getElementById("lang-toggle-label").textContent = ui.langSwitch;

    const navHtml = ui.nav.map(function (item) {
      return '<a class="nav-link" href="#' + item.id + '" data-target="' + item.id + '">' + escapeHtml(item.label) + "</a>";
    }).join("");

    document.getElementById("nav-links").innerHTML = navHtml;
    const drawer = document.getElementById("mobile-drawer");
    drawer.innerHTML = navHtml;
    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        drawer.hidden = true;
        document.getElementById("mobile-menu-toggle").setAttribute("aria-expanded", "false");
      });
    });
  }

  function renderSidebar() {
    const p = DATA.profile;
    const ui = DATA.ui[state.lang];

    const avatar = document.getElementById("profile-avatar");
    avatar.src = p.avatar;
    avatar.alt = t(p.name);

    document.getElementById("profile-name").textContent = t(p.name);
    document.getElementById("profile-alt-name").textContent = t(p.altName);
    document.getElementById("profile-role").innerHTML = t(p.role);
    document.getElementById("profile-affiliation").textContent = t(p.affiliation);

    document.getElementById("profile-meta").innerHTML =
      '<div class="meta-item">' + ICONS.location + "<span>" + escapeHtml(t(p.location)) + "</span></div>" +
      '<div class="meta-item">' + ICONS.mail +
      '<button type="button" class="copy-email-btn" id="copy-email-btn" title="Click to copy email">' + escapeHtml(p.email) + "</button></div>";

    document.getElementById("copy-email-btn").addEventListener("click", function () {
      copyText(p.email, ui.buttons.copiedEmail);
    });

    const cvBtn = p.cvUrl
      ? '<a class="social-pill primary" href="' + escapeHtml(p.cvUrl) + '" target="_blank" rel="noopener noreferrer">' +
        ICONS.file + "<span>" + escapeHtml(ui.buttons.cv || "CV") + "</span></a>"
      : "";

    const linkBtns = p.links.map(function (lnk) {
      const icon = ICONS[lnk.icon] || ICONS.globe;
      return '<a class="social-pill" href="' + escapeHtml(lnk.url) + '" target="_blank" rel="noopener noreferrer">' +
        icon + "<span>" + escapeHtml(lnk.label) + "</span></a>";
    }).join("");

    document.getElementById("profile-links").innerHTML = cvBtn + linkBtns;
  }

  function renderSectionTitles() {
    const sec = DATA.ui[state.lang].sections;
    document.querySelectorAll("[data-i18n-section]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-section");
      if (sec[key]) el.textContent = sec[key];
    });
    document.getElementById("interests-title").textContent = sec.interests;
    document.getElementById("edu-subtitle").textContent = sec.eduSub;
    document.getElementById("research-exp-subtitle").textContent = sec.researchExpSub;
    document.getElementById("industry-exp-subtitle").textContent = sec.industryExpSub;
    const hobbyLitEl = document.getElementById("hobby-lit-subtitle");
    if (hobbyLitEl && sec.hobbyLitSub) hobbyLitEl.textContent = sec.hobbyLitSub;
  }

  function renderAbout() {
    const paras = DATA.about.paragraphs[state.lang] || [];
    document.getElementById("about-bio").innerHTML = paras.map(function (p) {
      return "<p>" + p + "</p>";
    }).join("");

    const chips = DATA.about.interests[state.lang] || [];
    document.getElementById("research-interests").innerHTML = chips.map(function (c) {
      return '<span class="chip' + (c.accent ? " purple" : "") + '">' + escapeHtml(c.text) + "</span>";
    }).join("");
  }

  function renderNews() {
    document.getElementById("news-list").innerHTML = DATA.news.map(function (item) {
      return '<li class="news-item">' +
        '<span class="news-date">' + escapeHtml(item.date) + "</span>" +
        '<div class="news-text"><span class="news-badge">' + escapeHtml(t(item.badge)) + "</span>" + t(item.text) + "</div>" +
        "</li>";
    }).join("");
  }

  function renderPublications() {
    const ui = DATA.ui[state.lang];

    const filterKeys = ["all", "conference", "preprint"];
    const filterEl = document.getElementById("pub-filters");
    filterEl.innerHTML = filterKeys.map(function (k) {
      const active = state.pubFilter === k ? " active" : "";
      return '<button type="button" class="filter-btn' + active + '" data-filter="' + k + '">' +
        escapeHtml(ui.filters[k]) + "</button>";
    }).join("");

    filterEl.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.pubFilter = btn.getAttribute("data-filter");
        renderPublications();
      });
    });

    const filtered = DATA.publications.filter(function (pub) {
      return state.pubFilter === "all" || pub.category === state.pubFilter;
    });

    const listEl = document.getElementById("pub-list");
    listEl.innerHTML = filtered.map(function (pub) {
      const authorsHtml = pub.authors.map(function (a) {
        return a.self
          ? '<span class="self-author">' + escapeHtml(a.name) + "</span>"
          : escapeHtml(a.name);
      }).join(", ");

      const linksHtml = pub.links.map(function (l) {
        return '<a class="action-chip" href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(l.label) + "</a>";
      }).join("");

      const badgeThemeClass = pub.badgeTheme ? " is-" + pub.badgeTheme : "";
      const badgeClass = (pub.category === "preprint"
        ? "venue-badge preprint"
        : (pub.featured ? "venue-badge is-featured" : "venue-badge")) + badgeThemeClass;
      const highlightText = t(pub.highlightBadge);
      const highlightHtml = highlightText
        ? '<span class="highlight-badge">' + escapeHtml(highlightText) + "</span>"
        : "";
      const hasThumb = Boolean(pub.thumbnail);
      const titleText = t(pub.title);

      const mediaHtml = hasThumb
        ? '<div class="pub-media">' +
            '<div class="pub-top"><span class="' + badgeClass + '">' + escapeHtml(pub.venueShort) + "</span>" + highlightHtml + "</div>" +
            '<button type="button" class="pub-thumb-btn" data-zoom-src="' + escapeHtml(pub.thumbnail) + '" data-zoom-caption="' + escapeHtml(titleText) + '" title="' + escapeHtml(ui.buttons.zoomHint || "Zoom") + '">' +
              '<img src="' + escapeHtml(pub.thumbnail) + '" alt="' + escapeHtml(titleText) + ' figure" loading="lazy">' +
            "</button>" +
          "</div>"
        : "";

      const topBarHtml = hasThumb
        ? '<div class="pub-top"><span class="pub-tag">' + escapeHtml(t(pub.tag)) + "</span></div>"
        : '<div class="pub-top"><span class="' + badgeClass + '">' + escapeHtml(pub.venueShort) + "</span>" + highlightHtml + '<span class="pub-tag">' + escapeHtml(t(pub.tag)) + "</span></div>";

      return '<article class="pub-card' + (pub.featured ? " is-featured" : "") + '" data-pub-id="' + escapeHtml(pub.id) + '">' +
        '<div class="pub-main' + (hasThumb ? "" : " no-thumb") + '">' +
          mediaHtml +
          '<div class="pub-content">' +
            topBarHtml +
            '<h3 class="pub-title">' + escapeHtml(titleText) + "</h3>" +
            '<p class="pub-authors">' + authorsHtml + "</p>" +
            '<p class="pub-venue-full">' + escapeHtml(t(pub.venueFull)) + "</p>" +
            '<div class="pub-actions">' +
              linksHtml +
              '<button type="button" class="action-chip" data-toggle-drawer="abstract">' + escapeHtml(ui.buttons.abstract) + "</button>" +
              '<button type="button" class="action-chip" data-toggle-drawer="bibtex">' + escapeHtml(ui.buttons.bibtex) + "</button>" +
            "</div>" +
          "</div>" +
        "</div>" +
        '<div class="pub-drawer" data-drawer="abstract" hidden>' + escapeHtml(t(pub.abstract)) + "</div>" +
        '<div class="pub-drawer" data-drawer="bibtex" hidden>' +
          '<div class="bibtex-wrap">' +
            '<button type="button" class="copy-bib-btn">' + escapeHtml(ui.buttons.copyBib) + "</button>" +
            '<pre class="bibtex-pre">' + escapeHtml(pub.bibtex) + "</pre>" +
          "</div>" +
        "</div>" +
      "</article>";
    }).join("");

    listEl.querySelectorAll(".pub-card").forEach(function (card) {
      const absBtn = card.querySelector('[data-toggle-drawer="abstract"]');
      const bibBtn = card.querySelector('[data-toggle-drawer="bibtex"]');
      const absDrawer = card.querySelector('[data-drawer="abstract"]');
      const bibDrawer = card.querySelector('[data-drawer="bibtex"]');
      const copyBtn = card.querySelector(".copy-bib-btn");
      const bibPre = card.querySelector(".bibtex-pre");
      const thumbBtn = card.querySelector(".pub-thumb-btn");

      function toggle(targetBtn, targetDrawer, otherBtn, otherDrawer) {
        const willOpen = targetDrawer.hidden;
        otherDrawer.hidden = true;
        otherBtn.classList.remove("is-open");
        targetDrawer.hidden = !willOpen;
        targetBtn.classList.toggle("is-open", willOpen);
      }

      absBtn.addEventListener("click", function () {
        toggle(absBtn, absDrawer, bibBtn, bibDrawer);
      });
      bibBtn.addEventListener("click", function () {
        toggle(bibBtn, bibDrawer, absBtn, absDrawer);
      });
      copyBtn.addEventListener("click", function () {
        copyText(bibPre.textContent, DATA.ui[state.lang].buttons.copiedBib);
      });
      if (thumbBtn) {
        thumbBtn.addEventListener("click", function () {
          openLightbox(thumbBtn.getAttribute("data-zoom-src"), thumbBtn.getAttribute("data-zoom-caption"));
        });
      }
    });
  }

  function renderService() {
    const el = document.getElementById("service-list");
    if (!el || !DATA.service) return;
    el.innerHTML = DATA.service.map(function (s) {
      const noteText = t(s.note);
      const noteHtml = noteText ? '<span class="service-note">' + escapeHtml(noteText) + "</span>" : "";
      const logoHtml = s.logo
        ? '<div class="timeline-logo"><img src="' + escapeHtml(s.logo) + '" alt="' + escapeHtml(s.logoAlt || "") + '" loading="lazy"></div>'
        : '<div class="timeline-logo"></div>';
      return '<li class="service-item">' +
        logoHtml +
        '<div class="service-body">' +
          '<div><span class="service-role">' + escapeHtml(t(s.role)) + "</span>" + noteHtml + "</div>" +
          '<span class="service-period">' + escapeHtml(s.period) + "</span>" +
        "</div>" +
      "</li>";
    }).join("");
  }

  function renderHobby() {
    const introEl = document.getElementById("hobby-intro");
    const gridEl = document.getElementById("story-grid");
    const extrasEl = document.getElementById("hobby-extras");
    if (!introEl || !gridEl || !DATA.hobby) return;
    introEl.textContent = t(DATA.hobby.intro);
    gridEl.innerHTML = DATA.hobby.works.map(function (w) {
      const subText = t(w.titleSub);
      const subHtml = subText ? '<span class="story-card-subtitle">' + escapeHtml(subText) + "</span>" : "";
      return '<a class="story-card" href="' + escapeHtml(w.url) + '">' +
        "<div>" +
          '<div class="story-card-meta"><span>' + escapeHtml(t(w.genre)) + "</span><span>" + escapeHtml(w.year) + "</span></div>" +
          '<h3 class="story-card-title">' + escapeHtml(t(w.title)) + subHtml + "</h3>" +
          '<p class="story-card-blurb">' + escapeHtml(t(w.blurb)) + "</p>" +
        "</div>" +
        '<span class="story-card-cta">' + escapeHtml(t(w.cta)) + " &rarr;</span>" +
      "</a>";
    }).join("");

    if (extrasEl && Array.isArray(DATA.hobby.extras)) {
      const ui = DATA.ui[state.lang];
      extrasEl.innerHTML = DATA.hobby.extras.map(function (item) {
        const tags = (item.tags && item.tags[state.lang]) || [];
        const tagsHtml = tags.length
          ? '<div class="hobby-tag-list">' + tags.map(function (tg) {
              return '<span class="hobby-tag">' + escapeHtml(tg) + "</span>";
            }).join("") + "</div>"
          : "";

        const caption = t(item.imageCaption);
        const fitClass = item.imageFit === "natural" ? " is-natural" : "";
        const mediaHtml = item.image
          ? '<figure class="hobby-photo-wrap">' +
              '<button type="button" class="hobby-photo-btn' + fitClass + '" data-zoom-src="' + escapeHtml(item.image) + '" data-zoom-caption="' + escapeHtml(caption) + '" title="' + escapeHtml(ui.buttons.zoomHint) + '">' +
                '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(caption) + '" loading="lazy">' +
              "</button>" +
              (caption ? '<figcaption class="hobby-photo-cap">' + escapeHtml(caption) + "</figcaption>" : "") +
            "</figure>"
          : "";

        return '<div class="hobby-feature-block">' +
          '<h3 class="subsection-title hobby-sub-title">' + escapeHtml(t(item.subtitle)) + "</h3>" +
          '<div class="hobby-feature-card' + (item.image ? "" : " no-media") + '">' +
            '<div class="hobby-feature-body">' +
              '<p class="hobby-feature-text">' + escapeHtml(t(item.text)) + "</p>" +
              tagsHtml +
            "</div>" +
            mediaHtml +
          "</div>" +
        "</div>";
      }).join("");

      extrasEl.querySelectorAll(".hobby-photo-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          openLightbox(btn.getAttribute("data-zoom-src"), btn.getAttribute("data-zoom-caption"));
        });
      });
    }
  }

  function renderFooter() {
    const ui = DATA.ui[state.lang];
    const year = new Date().getFullYear();
    document.getElementById("site-footer").innerHTML =
      "<span>&copy; " + year + " " + escapeHtml(t(DATA.profile.name)) + " · " + escapeHtml(t(DATA.meta.lastUpdated)) + "</span>" +
      (ui.footerRight ? "<span>" + escapeHtml(ui.footerRight) + "</span>" : "");
  }

  function renderTimeline(items, containerId) {
    const container = document.getElementById(containerId);
    if (!container || !items) return;
    container.innerHTML = items.map(function (item) {
      const bleedClass = item.logoFullBleed ? " full-bleed" : "";
      const logoHtml = item.logo
        ? '<div class="timeline-logo' + bleedClass + '"><img src="' + escapeHtml(item.logo) + '" alt="' + escapeHtml(item.logoAlt || "") + '" loading="lazy"></div>'
        : '<div class="timeline-logo"></div>';

      const detailText = t(item.detail);
      const detailHtml = detailText ? '<p class="timeline-detail">' + detailText + "</p>" : "";

      return '<div class="timeline-item">' +
        logoHtml +
        "<div>" +
          '<div class="timeline-head">' +
            '<h4 class="timeline-title">' + t(item.title) + "</h4>" +
            '<span class="timeline-period">' + escapeHtml(item.period) + "</span>" +
          "</div>" +
          '<p class="timeline-org">' + t(item.org) + "</p>" +
          detailHtml +
        "</div>" +
      "</div>";
    }).join("");
  }

  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    if (!lb || !img) return;
    img.src = src;
    img.alt = caption || "";
    cap.textContent = caption || "";
    lb.hidden = false;
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (lb) lb.hidden = true;
  }

  function setActiveNav(id) {
    document.querySelectorAll(".nav-link").forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("data-target") === id);
    });
  }

  function setupScrollSpy() {
    setActiveNav("about");
    if (!("IntersectionObserver" in window)) return;
    const sections = Array.from(document.querySelectorAll("main .section"));
    const visible = new Set();
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      });
      if (window.scrollY < 40) {
        setActiveNav("about");
        return;
      }
      const firstVisible = sections.find(function (s) { return visible.has(s.id); });
      if (firstVisible) setActiveNav(firstVisible.id);
    }, { rootMargin: "-15% 0px -60% 0px" });

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  function renderAll() {
    renderNav();
    renderSidebar();
    renderSectionTitles();
    renderAbout();
    renderNews();
    renderPublications();
    renderTimeline(DATA.education, "education-list");
    renderTimeline(DATA.experience, "experience-list");
    renderTimeline(DATA.industry, "industry-list");
    renderService();
    renderHobby();
    renderFooter();
  }

  // Event Listeners
  document.getElementById("lang-toggle").addEventListener("click", function () {
    state.lang = state.lang === "en" ? "zh" : "en";
    try { localStorage.setItem("site-lang", state.lang); } catch (e) {}
    renderAll();
  });

  document.getElementById("theme-toggle").addEventListener("click", function () {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("site-theme", next); } catch (e) {}
  });

  document.getElementById("mobile-menu-toggle").addEventListener("click", function () {
    const drawer = document.getElementById("mobile-drawer");
    const willShow = drawer.hidden;
    drawer.hidden = !willShow;
    this.setAttribute("aria-expanded", String(willShow));
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox").addEventListener("click", function (e) {
    if (e.target === this) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  renderAll();
  setupScrollSpy();
})();
