(() => {
  "use strict";

  /* ========================================================================
     PORTFOLIO CONFIG — Paste your GitHub link and customize below
     ======================================================================== */
  const CONFIG = {
    // Paste your GitHub profile URL here (avatar, stats & repos load automatically)
    githubUrl: "https://github.com/MGXARNAB",
    fetchGithubRepos: true,

    name: "Arnab",
    handle: "@mgxarnab",
    tagline: "Building lightweight Android tools, offline web apps, and Linux utilities.",
    quote: "Build it fast, make it work offline, and never ship bloat you wouldn't run on your own device.",
    bio: "I build open-source tools for Android modding, custom ROMs, Linux, and the web — clean, lightweight, and built to stay useful offline.",

    links: {
      telegram: "https://t.me/mgxarnab",
      instagram: "https://instagram.com/aosp_arnab",
      email: "",
    },

    // Top skills — rendered directly beside their official CDN logo (zero pills)
    skills: [
      {
        name: "Android Modding",
        note: "ROMs · KernelSU",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg",
      },
      {
        name: "HTML",
        note: "Semantic structure",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
      },
      {
        name: "CSS",
        note: "Material 3 Expressive",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        note: "Offline-first web apps",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      },
      {
        name: "Python",
        note: "Flask · CLI utilities",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      },
      {
        name: "Shell / Bash",
        note: "Module scripts · Automation",
        logo: "https://cdn.simpleicons.org/gnubash/4EAA25",
      },
      {
        name: "Flask",
        note: "Local web backends",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg",
        monoInvert: true,
      },
      {
        name: "Linux",
        note: "Mint · Arch · Termux",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
      },
      {
        name: "FFmpeg",
        note: "Video & frame pipelines",
        logo: "https://cdn.simpleicons.org/ffmpeg/2EA043",
      },
      {
        name: "Git",
        note: "Open-source workflows",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      },
    ],

    spokenLanguages: [
      { name: "Bengali", detail: "বাংলা · Native" },
      { name: "English", detail: "Fluent" },
    ],

    // Curated projects (categories: "android", "web", "tools")
    projects: [
      {
        title: "Boot Animation Builder",
        category: "android",
        badge: "Featured",
        featured: true,
        description:
          "Material 3 Expressive studio for building, previewing, and packaging verified KernelSU, KernelSU Next, Magisk, and APatch boot animation modules. Ships as a Flask + FFmpeg desktop app and a standalone browser edition.",
        tags: ["Python", "Flask", "FFmpeg", "JavaScript", "GPL-3.0"],
        repo: "https://github.com/MGXARNAB/Boot-Animation-Builder",
        live: "https://mgxarnab.github.io/Boot-Animation-Builder/web-edition/",
      },
      {
        title: "SkyBound",
        category: "web",
        badge: "Web App",
        description:
          "Single-file open-source weather app powered by Open-Meteo. Clean forecasts, zero trackers, and no build step required.",
        tags: ["HTML", "CSS", "JavaScript", "Open-Meteo"],
        repo: "",
        live: "",
      },
      {
        title: "Smooth UPI",
        category: "web",
        badge: "Offline Tool",
        description:
          "Offline UPI QR code generator built to run locally in any mobile or desktop browser without third-party servers.",
        tags: ["JavaScript", "QR", "Offline"],
        repo: "",
        live: "",
      },
      {
        title: "ZENEX Device Monitor",
        category: "tools",
        badge: "Termux API",
        description:
          "Single-file Python Flask backend and dashboard for exposing non-rooted Android telemetry over a local network via Termux.",
        tags: ["Python", "Flask", "Termux"],
        repo: "",
        live: "",
      },
      {
        title: "PrivateScanner",
        category: "tools",
        badge: "Privacy",
        description:
          "Local offline QR code scanner and XML parser built with jsQR. Processes scans entirely on-device.",
        tags: ["JavaScript", "jsQR", "Offline"],
        repo: "",
        live: "",
      },
      {
        title: "THE NERDY BOOK",
        category: "android",
        badge: "Handbook",
        description:
          "10-chapter technical reference covering Android partitions, MediaTek BROM/Preloader mechanics, bootloader unlocking, vbmeta patching, and mtkclient unbricking.",
        tags: ["Android Modding", "MediaTek", "mtkclient"],
        repo: "",
        live: "",
      },
    ],

    focusAreas: [
      {
        icon: "phone",
        title: "Android Modding",
        summary: "Custom ROM testing, KernelSU Next modules, systemless boot animations, ADB/Fastboot, and MediaTek unbricking.",
      },
      {
        icon: "layers",
        title: "Web & UI",
        summary: "Pure Material 3 Expressive interfaces and portable single-file apps that work cleanly offline.",
      },
      {
        icon: "terminal",
        title: "Python, Shell & Linux",
        summary: "Terminal-first automation scripts, Flask backends, FFmpeg pipelines, and FOSS Linux setups.",
      },
    ],
  };

  /* ── Helpers ──────────────────────────────────────────────────────────── */
  const $ = (id) => document.getElementById(id);
  const PREF_KEY = "m3_portfolio_prefs_v5";
  const GH_CACHE_TTL = 15 * 60 * 1000;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  const icon = (name) => `<svg class="ic" aria-hidden="true"><use href="#i-${name}" /></svg>`;

  function parseGithubUsername(input) {
    const raw = String(input || "").trim();
    if (!raw) return "";
    const cleaned = raw.replace(/^@/, "");
    const m = cleaned.match(/^(?:https?:\/\/)?(?:www\.)?github\.com\/([A-Za-z0-9-]+)(?:[/?#].*)?$/i);
    if (m) return m[1];
    return /^[A-Za-z0-9-]+$/.test(cleaned) ? cleaned : "";
  }

  function safeUrl(u) {
    const s = String(u || "").trim();
    return /^https?:\/\//i.test(s) ? s : "";
  }

  let snackTimer = null;
  function showToast(msg) {
    const el = $("snackbar");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(snackTimer);
    snackTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function avatarFallbackDataUri(name) {
    const letter = (String(name || "A").trim()[0] || "A").toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220"><rect width="220" height="220" fill="%234f378b"/><text x="110" y="138" text-anchor="middle" font-family="system-ui,sans-serif" font-size="96" font-weight="800" fill="%23f0e6ff">${letter}</text></svg>`;
    return `data:image/svg+xml,${svg}`;
  }

  /* ── Scroll-Reveal Observer ───────────────────────────────────────────── */
  let revealObs = null;
  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("in-view");
          revealObs.unobserve(el);
          setTimeout(() => el.classList.add("settled"), 820);
        });
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.05 }
    );
  }

  function observeReveals(scope = document) {
    scope.querySelectorAll(".reveal:not(.in-view)").forEach((el) => {
      if (revealObs) revealObs.observe(el);
      else el.classList.add("in-view", "settled");
    });
  }

  /* ── Profile & GitHub Fetch ───────────────────────────────────────────── */
  const ghUser = parseGithubUsername(CONFIG.githubUrl);
  const ghProfileUrl = ghUser ? `https://github.com/${ghUser}` : safeUrl(CONFIG.githubUrl);

  function hydrateProfile() {
    document.title = `${CONFIG.name} — ${CONFIG.handle}`;
    $("brandBadge").textContent = (CONFIG.name[0] || "A").toUpperCase();
    $("brandHandle").textContent = CONFIG.handle;
    $("handleChipText").textContent = CONFIG.handle;
    $("heroName").textContent = CONFIG.name;
    $("heroTagline").textContent = CONFIG.tagline;
    $("quoteText").textContent = CONFIG.quote;
    $("aboutBio").textContent = CONFIG.bio;
    $("footerCopy").textContent = `${CONFIG.name} · ${CONFIG.handle}`;

    if (ghProfileUrl) {
      $("heroGithubBtn").href = ghProfileUrl;
      $("allReposLink").href = `${ghProfileUrl}?tab=repositories`;
    } else {
      $("heroGithubBtn").classList.add("hidden");
    }

    const tgUrl = safeUrl(CONFIG.links.telegram);
    if (tgUrl) $("heroTelegramBtn").href = tgUrl;
    else $("heroTelegramBtn").classList.add("hidden");

    loadGithubAvatarAndData();
  }

  function setAvatarImage(src) {
    const img = $("githubAvatar");
    img.alt = `${CONFIG.name} GitHub avatar`;
    img.onload = () => {
      img.classList.add("loaded");
      if (src.startsWith("https://")) {
        const fav = $("faviconLink");
        if (fav) fav.href = src;
        const badge = $("brandBadge");
        if (badge) {
          const dp = document.createElement("img");
          dp.src = src;
          dp.alt = `${CONFIG.name} avatar`;
          dp.width = 36;
          dp.height = 36;
          dp.decoding = "async";
          badge.replaceChildren(dp);
        }
      }
    };
    img.onerror = () => {
      img.onerror = null;
      img.src = avatarFallbackDataUri(CONFIG.name);
      img.classList.add("loaded");
    };
    img.src = src;
  }

  async function fetchJsonCached(key, url) {
    try {
      const raw = sessionStorage.getItem(key);
      if (raw) {
        const cached = JSON.parse(raw);
        if (Date.now() - cached.ts < GH_CACHE_TTL) return cached.data;
      }
    } catch {}

    const res = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    try {
      sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
    } catch {}
    return data;
  }

  async function loadGithubAvatarAndData() {
    if (!ghUser) {
      setAvatarImage(avatarFallbackDataUri(CONFIG.name));
      return;
    }

    setAvatarImage(`https://github.com/${encodeURIComponent(ghUser)}.png?size=460`);

    try {
      const user = await fetchJsonCached(
        `gh_user_${ghUser}`,
        `https://api.github.com/users/${encodeURIComponent(ghUser)}`
      );
      if (user && typeof user.public_repos === "number") {
        const repos = user.public_repos;
        const followers = user.followers ?? 0;
        $("statRepos").innerHTML = `<strong>${repos}</strong> ${repos === 1 ? "repo" : "repos"}`;
        $("statFollowers").innerHTML = `<strong>${followers}</strong> ${followers === 1 ? "follower" : "followers"}`;
        $("ghStats").classList.remove("hidden");
      }
      if (user && user.avatar_url && !$("githubAvatar").classList.contains("loaded")) {
        setAvatarImage(`${user.avatar_url}${user.avatar_url.includes("?") ? "&" : "?"}s=460`);
      }
    } catch {}

    if (CONFIG.fetchGithubRepos) {
      try {
        const repos = await fetchJsonCached(
          `gh_repos_${ghUser}`,
          `https://api.github.com/users/${encodeURIComponent(ghUser)}/repos?sort=updated&per_page=12`
        );
        if (Array.isArray(repos)) renderGithubRepos(repos);
      } catch {}
    }
  }

  /* ── 01 · Top Skills with CDN Logos (Zero Pills) & Spoken Languages ───── */
  function renderSkills() {
    const grid = $("skillsGrid");
    grid.innerHTML = "";

    (CONFIG.skills || []).forEach((sk, idx) => {
      const row = document.createElement("div");
      row.className = "skill-row reveal";
      row.style.setProperty("--delay", `${Math.min(idx * 35, 280)}ms`);

      const img = document.createElement("img");
      img.className = "skill-logo" + (sk.monoInvert ? " mono-invert" : "");
      img.alt = `${sk.name} logo`;
      img.width = 24;
      img.height = 24;
      img.loading = "lazy";
      img.decoding = "async";
      img.onerror = () => {
        const fb = document.createElement("span");
        fb.className = "skill-logo-fallback";
        fb.textContent = sk.name.slice(0, 2).toUpperCase();
        img.replaceWith(fb);
      };
      img.src = sk.logo;

      const text = document.createElement("div");
      text.className = "skill-text";

      const name = document.createElement("span");
      name.className = "skill-name";
      name.textContent = sk.name;
      text.appendChild(name);

      if (sk.note) {
        const note = document.createElement("span");
        note.className = "skill-note";
        note.textContent = sk.note;
        text.appendChild(note);
      }

      row.append(img, text);
      grid.appendChild(row);
    });

    const langWrap = $("spokenLanguages");
    langWrap.innerHTML = "";
    (CONFIG.spokenLanguages || []).forEach((lang) => {
      const item = document.createElement("span");
      item.className = "lang-item";
      item.append(document.createTextNode(lang.name));
      if (lang.detail) {
        const sm = document.createElement("small");
        sm.textContent = `(${lang.detail})`;
        item.appendChild(sm);
      }
      langWrap.appendChild(item);
    });
  }

  /* ── 02 · Projects (Minimalist Cards & Pills) ─────────────────────────── */
  function renderProjects(filter = "all", immediate = false) {
    const grid = $("projectsGrid");
    grid.innerHTML = "";
    const items = CONFIG.projects.filter((p) => filter === "all" || p.category === filter);

    items.forEach((p, idx) => {
      const card = document.createElement("article");
      card.className = "proj-card reveal" + (p.featured && filter === "all" ? " featured" : "");
      card.style.setProperty("--delay", `${Math.min(idx * 50, 240)}ms`);

      const top = document.createElement("div");
      top.className = "proj-top";

      const badge = document.createElement("span");
      badge.className = "proj-badge";
      badge.textContent = p.badge || p.category;
      top.appendChild(badge);

      const links = document.createElement("div");
      links.className = "proj-links";
      const repoUrl = safeUrl(p.repo);
      const liveUrl = safeUrl(p.live);
      if (repoUrl) {
        const a = document.createElement("a");
        a.className = "proj-link";
        a.href = repoUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = `${icon("github")}<span>Code</span>`;
        links.appendChild(a);
      }
      if (liveUrl) {
        const a = document.createElement("a");
        a.className = "proj-link";
        a.href = liveUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = `<span>Live</span>${icon("arrow-up-right")}`;
        links.appendChild(a);
      }
      if (links.childElementCount) top.appendChild(links);

      const title = document.createElement("h3");
      title.className = "proj-name";
      title.textContent = p.title;

      const desc = document.createElement("p");
      desc.className = "proj-desc";
      desc.textContent = p.description;

      const tags = document.createElement("div");
      tags.className = "tag-row";
      (p.tags || []).forEach((t) => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = t;
        tags.appendChild(span);
      });

      card.append(top, title, desc, tags);
      grid.appendChild(card);

      if (immediate) {
        requestAnimationFrame(() => {
          card.classList.add("in-view");
          setTimeout(() => card.classList.add("settled"), 680);
        });
      }
    });

    if (!immediate) observeReveals(grid);
  }

  /* ── 03 · Live GitHub Repositories ────────────────────────────────────── */
  function renderGithubRepos(repos) {
    const clean = repos.filter((r) => !r.fork && !r.archived).slice(0, 6);
    if (!clean.length) return;

    const grid = $("repoGrid");
    grid.innerHTML = "";
    clean.forEach((r, idx) => {
      const a = document.createElement("a");
      a.className = "repo-card reveal";
      a.style.setProperty("--delay", `${Math.min(idx * 50, 220)}ms`);
      a.href = safeUrl(r.html_url) || ghProfileUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      const head = document.createElement("div");
      head.className = "repo-head";
      const name = document.createElement("span");
      name.className = "repo-name";
      name.textContent = r.name;
      head.appendChild(name);
      head.insertAdjacentHTML("beforeend", icon("arrow-up-right"));

      const desc = document.createElement("p");
      desc.className = "repo-desc";
      desc.textContent = r.description || "Open-source repository on GitHub.";

      const foot = document.createElement("div");
      foot.className = "repo-foot";
      if (r.language) {
        const lang = document.createElement("span");
        lang.textContent = r.language;
        foot.appendChild(lang);
      }
      const stars = document.createElement("span");
      stars.innerHTML = `${icon("star")}<span>${r.stargazers_count || 0}</span>`;
      const forks = document.createElement("span");
      forks.innerHTML = `${icon("fork")}<span>${r.forks_count || 0}</span>`;
      foot.append(stars, forks);

      a.append(head, desc, foot);
      grid.appendChild(a);
    });

    const sec = $("githubSection");
    sec.classList.remove("hidden");
    $("focusKicker").textContent = "04 · Areas";
    $("connectKicker").textContent = "05 · Links";
    observeReveals(sec);
  }

  /* ── 04 · Focus Areas & 05 · Connect Links ────────────────────────────── */
  function renderFocusAndSocials() {
    const fg = $("focusGrid");
    fg.innerHTML = "";
    (CONFIG.focusAreas || []).forEach((area, idx) => {
      const card = document.createElement("article");
      card.className = "focus-card reveal";
      card.style.setProperty("--delay", `${idx * 65}ms`);

      const icWrap = document.createElement("div");
      icWrap.className = "focus-icon";
      icWrap.innerHTML = icon(area.icon || "terminal");

      const h3 = document.createElement("h3");
      h3.textContent = area.title;

      const p = document.createElement("p");
      p.textContent = area.summary;

      card.append(icWrap, h3, p);
      fg.appendChild(card);
    });

    const wrap = $("socialLinks");
    wrap.innerHTML = "";
    const addLink = (href, icName, label, variant = "tonal") => {
      const a = document.createElement("a");
      a.className = `m3-btn ${variant}`;
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `${icon(icName)}<span>${label}</span>`;
      wrap.appendChild(a);
    };

    if (ghProfileUrl) addLink(ghProfileUrl, "github", `GitHub · ${ghUser}`, "filled");
    if (safeUrl(CONFIG.links.telegram)) {
      const tg = CONFIG.links.telegram.replace(/\/+$/, "").split("/").pop();
      addLink(safeUrl(CONFIG.links.telegram), "telegram", `Telegram · @${tg}`, "tonal");
    }
    if (safeUrl(CONFIG.links.instagram)) {
      const ig = CONFIG.links.instagram.replace(/\/+$/, "").split("/").pop();
      addLink(safeUrl(CONFIG.links.instagram), "insta", `Instagram · @${ig}`, "outlined");
    }
    if (CONFIG.links.email && CONFIG.links.email.includes("@")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "m3-btn outlined";
      btn.innerHTML = `${icon("copy")}<span>Copy email</span>`;
      btn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(CONFIG.links.email);
          showToast("Email copied");
        } catch {
          location.href = `mailto:${CONFIG.links.email}`;
        }
      };
      wrap.appendChild(btn);
    }
  }

  /* ── Theme, Color Seed & AMOLED Controls ──────────────────────────────── */
  const root = document.documentElement;
  const mqLight = matchMedia("(prefers-color-scheme: light)");

  function savePrefs(patch) {
    try {
      const cur = JSON.parse(localStorage.getItem(PREF_KEY) || "{}");
      localStorage.setItem(PREF_KEY, JSON.stringify({ ...cur, ...patch }));
    } catch {}
  }

  function syncThemeUI() {
    const isDark = root.dataset.theme === "dark";
    $("iconSun").classList.toggle("hidden", !isDark);
    $("iconMoon").classList.toggle("hidden", isDark);
    $("amoledToggle").checked = root.dataset.amoled === "true";
    document.querySelectorAll(".swatch").forEach((s) => {
      s.classList.toggle("active", s.dataset.accent === root.dataset.accent);
    });
    const bg = getComputedStyle(root).getPropertyValue("--surface").trim();
    if (bg) $("themeColorMeta").content = bg;
  }

  function toggleTheme() {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    savePrefs({ theme: next });
    syncThemeUI();
  }

  function initThemeControls() {
    syncThemeUI();
    $("themeToggle").addEventListener("click", toggleTheme);

    const palBtn = $("paletteBtn");
    const palMenu = $("paletteMenu");
    const setMenu = (open) => {
      palMenu.classList.toggle("open", open);
      palMenu.setAttribute("aria-hidden", String(!open));
      palBtn.setAttribute("aria-expanded", String(open));
    };

    palBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setMenu(!palMenu.classList.contains("open"));
    });
    document.addEventListener("click", (e) => {
      if (palMenu.classList.contains("open") && !palMenu.contains(e.target) && !palBtn.contains(e.target)) {
        setMenu(false);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && palMenu.classList.contains("open")) {
        setMenu(false);
        palBtn.focus();
      } else if (
        e.key.toLowerCase() === "t" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)
      ) {
        toggleTheme();
      }
    });

    document.querySelectorAll(".swatch").forEach((sw) => {
      sw.addEventListener("click", () => {
        root.dataset.accent = sw.dataset.accent;
        savePrefs({ accent: sw.dataset.accent });
        syncThemeUI();
      });
    });

    $("amoledToggle").addEventListener("change", (e) => {
      const on = e.target.checked;
      root.dataset.amoled = String(on);
      if (on && root.dataset.theme !== "dark") {
        root.dataset.theme = "dark";
        savePrefs({ theme: "dark", amoled: true });
      } else {
        savePrefs({ amoled: on });
      }
      syncThemeUI();
    });

    mqLight.addEventListener("change", () => {
      try {
        const p = JSON.parse(localStorage.getItem(PREF_KEY) || "{}");
        if (!p.theme || p.theme === "auto") {
          root.dataset.theme = mqLight.matches ? "light" : "dark";
          syncThemeUI();
        }
      } catch {}
    });
  }

  /* ── Interactions ─────────────────────────────────────────────────────── */
  function initInteractions() {
    const scrollTopClean = (e) => {
      if (e) e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    };
    $("brandLink").addEventListener("click", scrollTopClean);
    $("backTopBtn").addEventListener("click", scrollTopClean);

    $("handleChip").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.handle);
        showToast(`Copied ${CONFIG.handle}`);
      } catch {
        showToast(CONFIG.handle);
      }
    });

    document.querySelectorAll("#filterGroup .filter-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#filterGroup .filter-chip").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", String(on));
        });
        renderProjects(btn.dataset.filter, true);
      });
    });

    const shapes = ["cookie", "squircle", "circle"];
    let shapeIdx = 0;
    $("avatarStage").addEventListener("click", () => {
      shapeIdx = (shapeIdx + 1) % shapes.length;
      $("avatarStage").dataset.shape = shapes[shapeIdx];
    });

    // Back-to-Top FAB visibility
    const fab = $("backTopBtn");
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        fab.classList.toggle("show", window.scrollY > 300);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Desktop nav scrollspy
    const setActiveNav = (secId) => {
      document.querySelectorAll("[data-sec]").forEach((el) => {
        el.classList.toggle("active", el.dataset.sec === secId);
      });
    };
    const sections = ["top", "skills", "projects", "connect"].map((id) => $(id)).filter(Boolean);
    if ("IntersectionObserver" in window) {
      const navObs = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible) setActiveNav(visible.target.id);
        },
        { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.4] }
      );
      sections.forEach((s) => navObs.observe(s));
    }
    document.querySelectorAll("[data-sec]").forEach((link) => {
      link.addEventListener("click", () => setActiveNav(link.dataset.sec));
    });

    // Pointer-origin M3 ink ripple
    document.addEventListener(
      "pointerdown",
      (e) => {
        if (reduceMotion.matches || e.button > 0) return;
        const el = e.target.closest(".m3-btn, .icon-btn, .filter-chip, .proj-link, .nav-pill, .repo-card, .copy-chip, .m3-fab");
        if (!el) return;
        const r = el.getBoundingClientRect();
        const sz = Math.hypot(r.width, r.height) * 2.1;
        const rip = document.createElement("span");
        rip.className = "m3-rip";
        rip.style.cssText = `width:${sz}px;height:${sz}px;left:${e.clientX - r.left - sz / 2}px;top:${e.clientY - r.top - sz / 2}px`;
        el.appendChild(rip);
        const rm = () => rip.remove();
        rip.addEventListener("animationend", rm, { once: true });
        setTimeout(rm, 650);
      },
      { passive: true }
    );
  }

  /* ── Boot ─────────────────────────────────────────────────────────────── */
  hydrateProfile();
  renderSkills();
  renderProjects("all", false);
  renderFocusAndSocials();
  initThemeControls();
  initInteractions();
  observeReveals(document);
})();
