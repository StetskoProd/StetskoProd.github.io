(function () {
  "use strict";

  var translations = {
    en: {
      "meta.title": "Serhiy Stetsko — Full-Stack Developer",
      "nav.focus": "Focus",
      "nav.stack": "Stack",
      "nav.work": "Work",
      "nav.analytics": "Analytics",
      "nav.contact": "Contact",
      "hero.status": "Available for interesting projects",
      "hero.location": "Ukraine",
      "hero.name": "Serhiy Stetsko",
      "hero.subtitle": "Full-Stack Developer \u00b7 Backend Systems \u00b7 API & AI Automation",
      "hero.bio": "Building modern web applications, reliable backend services, API integrations, and AI-powered automation tools.",
      "hero.chip1": "Web Applications",
      "hero.chip2": "Backend & APIs",
      "hero.chip3": "AI-Powered Tools",
      "hero.ctaWork": "View Projects",
      "hero.ctaGithub": "GitHub Profile",
      "telemetry.role": "\"Full-Stack Engineer\"",
      "telemetry.focus": "\"APIs, Telemetry & AI\"",
      "telemetry.repos": "Public Repos",
      "telemetry.followers": "Followers",
      "telemetry.year": "2026",
      "telemetry.active": "Active Build",
      "telemetry.readmeLink": "Open Profile README Repo",
      "focus.eyebrow": "Now",
      "focus.title": "Current Focus",
      "focus.c1Title": "Full-Stack Web Apps",
      "focus.c1Desc": "Modern, responsive interfaces and real-time operational monitoring dashboards.",
      "focus.c2Title": "Backend & API Gateways",
      "focus.c2Desc": "High-reliability services, REST integrations, schema validation, and OAuth 2.0 flows.",
      "focus.c3Title": "AI & Automation",
      "focus.c3Desc": "Custom developer tooling, data pipelines, and AI-assisted workflow automation.",
      "focus.c4Title": "Containerized Delivery",
      "focus.c4Desc": "Reproducible Docker environments, clean deployments, and automated CI/CD checks.",
      "stack.eyebrow": "Toolkit",
      "stack.title": "Core Tech Stack",
      "stack.languages": "Languages",
      "stack.backend": "Backend & APIs",
      "stack.frontend": "Frontend",
      "stack.infra": "Infra & Workflow",
      "work.eyebrow": "Portfolio",
      "work.title": "Selected Work & Engineering Domains",
      "work.featuredBadge": "Featured Public Repo",
      "work.featuredDesc": "Real-time GPS-to-GTFS Realtime (VehiclePositions) gateway that ingests live transit telemetry and exposes standardized protocol feeds.",
      "work.d1Title": "Real-Time Telemetry & Monitoring",
      "work.d1Desc": "Live status boards, event streams, and operational dashboards designed for continuous visibility.",
      "work.d2Title": "Third-Party & Enterprise APIs",
      "work.d2Desc": "Resilient reverse-channel receivers, OAuth token services, and strict payload validation.",
      "work.d3Title": "Automated Data Pipelines",
      "work.d3Desc": "Scheduled ingestion, structured transformation, and lightweight service orchestration.",
      "analytics.eyebrow": "Metrics",
      "analytics.title": "Live GitHub Analytics",
      "contact.eyebrow": "Connect",
      "contact.title": "Let's build something reliable",
      "contact.desc": "Open to backend architecture, full-stack web apps, API integrations, and AI automation projects.",
      "contact.githubBtn": "Follow on GitHub",
      "footer.copy": "\u00a9 2026 Serhiy Stetsko (@StetskoProd)",
      "footer.source": "Source on GitHub"
    },
    uk: {
      "meta.title": "Сергій Стецько — Full-Stack розробник",
      "nav.focus": "Фокус",
      "nav.stack": "Стек",
      "nav.work": "Проєкти",
      "nav.analytics": "Аналітика",
      "nav.contact": "Контакти",
      "hero.status": "Відкритий до цікавих проєктів",
      "hero.location": "Україна",
      "hero.name": "Сергій Стецько",
      "hero.subtitle": "Full-Stack розробник \u00b7 Backend-системи \u00b7 API та AI-автоматизація",
      "hero.bio": "Створюю сучасні вебдодатки, надійні backend-сервіси, API-інтеграції та інструменти автоматизації на базі AI.",
      "hero.chip1": "Вебдодатки",
      "hero.chip2": "Backend та API",
      "hero.chip3": "AI-інструменти",
      "hero.ctaWork": "Дивитись проєкти",
      "hero.ctaGithub": "Профіль GitHub",
      "telemetry.role": "\"Full-Stack інженер\"",
      "telemetry.focus": "\"API, телеметрія та AI\"",
      "telemetry.repos": "Публічні репо",
      "telemetry.followers": "Підписники",
      "telemetry.year": "2026",
      "telemetry.active": "Активна розробка",
      "telemetry.readmeLink": "Відкрити Profile README",
      "focus.eyebrow": "Зараз",
      "focus.title": "Поточний фокус",
      "focus.c1Title": "Full-Stack вебдодатки",
      "focus.c1Desc": "Сучасні адаптивні інтерфейси та дашборди моніторингу в реальному часі.",
      "focus.c2Title": "Backend та API-шлюзи",
      "focus.c2Desc": "Надійні сервіси, REST-інтеграції, валідація схем та потоки авторизації OAuth 2.0.",
      "focus.c3Title": "AI та автоматизація",
      "focus.c3Desc": "Власні інструменти для розробки, пайплайни даних та AI-автоматизація процесів.",
      "focus.c4Title": "Контейнеризована доставка",
      "focus.c4Desc": "Відтворювані середовища Docker, чисті деплої та автоматичні перевірки CI/CD.",
      "stack.eyebrow": "Інструменти",
      "stack.title": "Основний стек технологій",
      "stack.languages": "Мови програмування",
      "stack.backend": "Backend та API",
      "stack.frontend": "Frontend",
      "stack.infra": "Інфраструктура та процеси",
      "work.eyebrow": "Портфоліо",
      "work.title": "Проєкти та напрямки розробки",
      "work.featuredBadge": "Публічний проєкт",
      "work.featuredDesc": "Шлюз реального часу для конвертації GPS-даних у формат GTFS Realtime (VehiclePositions) зі стандартизованим API.",
      "work.d1Title": "Телеметрія та моніторинг",
      "work.d1Desc": "Панелі стану в реальному часі, потоки подій та операційні дашборди.",
      "work.d2Title": "Зовнішні та корпоративні API",
      "work.d2Desc": "Надійні приймачі даних, сервіси токенів OAuth та сувора валідація запитів.",
      "work.d3Title": "Автоматизовані пайплайни даних",
      "work.d3Desc": "Регулярний збір, структурована трансформація та легка оркестрація сервісів.",
      "analytics.eyebrow": "Метрики",
      "analytics.title": "Жива аналітика GitHub",
      "contact.eyebrow": "Зв'язок",
      "contact.title": "Створімо щось надійне разом",
      "contact.desc": "Відкритий до проєктів з backend-архітектури, full-stack вебдодатків, API-інтеграцій та AI-автоматизації.",
      "contact.githubBtn": "Профіль на GitHub",
      "footer.copy": "\u00a9 2026 Сергій Стецько (@StetskoProd)",
      "footer.source": "Код на GitHub"
    }
  };

  function getSaved(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (e) {
      return fallback;
    }
  }

  function setSaved(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {}
  }

  function syncThemeImages(theme) {
    var imgs = document.querySelectorAll(".theme-sync-img");
    for (var i = 0; i < imgs.length; i++) {
      var targetSrc = theme === "dark" ? imgs[i].getAttribute("data-dark-src") : imgs[i].getAttribute("data-light-src");
      if (targetSrc && imgs[i].getAttribute("src") !== targetSrc) {
        imgs[i].setAttribute("src", targetSrc);
      }
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0d1117" : "#ffffff");
    }
    syncThemeImages(theme);
    setSaved("stetsko-theme", theme);
  }

  function applyLanguage(lang) {
    var dict = translations[lang] || translations.en;
    document.documentElement.setAttribute("lang", lang);
    document.title = dict["meta.title"];

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key]) {
        nodes[i].textContent = dict[key];
      }
    }

    var langBtnCode = document.querySelector(".lang-code");
    if (langBtnCode) {
      langBtnCode.textContent = lang === "en" ? "UA" : "EN";
    }
    setSaved("stetsko-lang", lang);
  }

  function hydrateGitHubProfile() {
    var cacheKey = "stetsko-gh-profile-v1";
    var reposEl = document.getElementById("gh-repos");
    var followersEl = document.getElementById("gh-followers");
    var locationEl = document.getElementById("gh-location");

    function renderData(data) {
      if (!data) return;
      if (reposEl && typeof data.public_repos === "number") {
        reposEl.textContent = String(data.public_repos);
      }
      if (followersEl && typeof data.followers === "number") {
        followersEl.textContent = String(data.followers);
      }
      if (locationEl && data.location && document.documentElement.getAttribute("lang") === "en") {
        locationEl.textContent = data.location;
      }
    }

    try {
      var cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        var parsed = JSON.parse(cached);
        if (Date.now() - parsed.ts < 600000) {
          renderData(parsed.data);
          return;
        }
      }
    } catch (e) {}

    if (typeof fetch !== "function") return;
    fetch("https://api.github.com/users/StetskoProd")
      .then(function (res) {
        if (!res.ok) throw new Error("GitHub API error");
        return res.json();
      })
      .then(function (data) {
        renderData(data);
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), data: data }));
        } catch (e) {}
      })
      .catch(function () {});
  }

  function initReveal() {
    var cards = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < cards.length; i++) {
        cards[i].classList.add("is-visible");
      }
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    for (var j = 0; j < cards.length; j++) {
      observer.observe(cards[j]);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(currentTheme);

    var browserLang = (navigator.language || "").toLowerCase().indexOf("uk") === 0 ? "uk" : "en";
    var currentLang = getSaved("stetsko-lang", browserLang);
    applyLanguage(currentLang);

    var themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }

    var langToggle = document.getElementById("lang-toggle");
    if (langToggle) {
      langToggle.addEventListener("click", function () {
        var nextLang = document.documentElement.getAttribute("lang") === "uk" ? "en" : "uk";
        applyLanguage(nextLang);
      });
    }

    initReveal();
    hydrateGitHubProfile();
  });
})();
