(() => {
  "use strict";

  const CONFIG = {
    githubUrl: "https://github.com/MGXARNAB",
    fetchGithubRepos: true,

    name: "Arnab",
    handle: "@mgxarnab",
    tagline: "Android modding tools, web apps, and Linux utilities.",
    quote: "Build it fast, make it useful, and never ship bloat.",
    bio: "Open-source tools for Android modding, custom ROMs, Linux, and the web.",

    links: {
      telegram: "https://t.me/mgxarnab",
      instagram: "https://instagram.com/aosp_arnab",
      email: "mgxarnab@gmail.com",
    },

    skills: [
      {
        name: "Android Modding",
        note: "ROMs · KernelSU",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/android/android-original.svg",
      },
      {
        name: "HTML",
        note: "Semantic markup",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
      },
      {
        name: "CSS",
        note: "Material 3 Expressive",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
      },
      {
        name: "JavaScript",
        note: "WebRTC · ES Modules",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      },
      {
        name: "Python",
        note: "Flask · Stdlib servers",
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
        note: "Mint · Termux",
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

    projects: [
      {
        title: "DirectDrop",
        category: "tools",
        badge: "P2P & LAN",
        description:
          "Serverless file sharing over WebRTC with X25519 + AES-256-GCM encryption, plus a zero-dependency Python 3 server for fast local Wi-Fi transfers.",
        tags: ["WebRTC", "JavaScript", "Python", "E2EE", "GPL-3.0"],
        repo: "https://github.com/MGXARNAB/DirectDrop",
        live: "https://mgxarnab.github.io/DirectDrop/",
      },
      {
        title: "Boot Animation Builder",
        category: "android",
        badge: "Android",
        description:
          "Build, preview, and package KernelSU, KernelSU Next, Magisk, and APatch boot animation modules. Ships as a Flask + FFmpeg desktop app and a browser edition.",
        tags: ["Python", "Flask", "FFmpeg", "JavaScript", "GPL-3.0"],
        repo: "https://github.com/MGXARNAB/Boot-Animation-Builder",
        live: "https://mgxarnab.github.io/Boot-Animation-Builder/web-edition/",
      },
      {
        title: "SkyBound",
        category: "web",
        badge: "Web App",
        description:
          "Lightweight open-source weather app powered by Open-Meteo with frosted glass UI and zero trackers.",
        tags: ["HTML", "CSS", "JavaScript", "Open-Meteo"],
        repo: "https://github.com/MGXARNAB/SkyBound",
        live: "https://mgxarnab.github.io/SkyBound/",
      },
      {
        title: "Smooth Pay",
        category: "web",
        badge: "Web Tool",
        description:
          "Browser-based payment QR code generator that runs locally on mobile and desktop.",
        tags: ["HTML", "CSS", "JavaScript", "QR"],
        repo: "https://github.com/MGXARNAB/Smooth-Pay",
        live: "https://mgxarnab.github.io/Smooth-Pay/",
      },
    ],
  };

  const $ = (id) => document.getElementById(id);
  const SVG_NS = "http://www.w3.org/2000/svg";
  const PREF_KEY = "m3_portfolio_prefs_v5";
  const GH_CACHE_TTL = 15 * 60 * 1000;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  const repoStarsMap = new Map();
  let currentFilter = "all";

  function makeIcon(name) {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "ic");
    svg.setAttribute("aria-hidden", "true");
    const use = document.createElementNS(SVG_NS, "use");
    use.setAttribute("href", `#i-${name}`);
    svg.appendChild(use);
    return svg;
  }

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

  function normalizeRepoKey(url) {
    const m = String(url || "").trim().match(/github\.com\/([^/?#]+\/[^/?#]+)/i);
    return m ? m[1].replace(/\.git$/i, "").toLowerCase() : "";
  }

  function getLinkedProjects() {
    return (CONFIG.projects || []).filter((p) => Boolean(safeUrl(p.repo) || safeUrl(p.live)));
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

  let revealObs = null;
  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add("in-view");
          revealObs.unobserve(el);
          setTimeout(() => el.classList.add("settled"), 760);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 }
    );
  }

  function observeReveals(scope = document) {
    scope.querySelectorAll(".reveal:not(.in-view)").forEach((el) => {
      if (revealObs) revealObs.observe(el);
      else el.classList.add("in-view", "settled");
    });
  }

  const ghUser = parseGithubUsername(CONFIG.githubUrl);
  const ghProfileUrl = ghUser ? `https://github.com/${ghUser}` : safeUrl(CONFIG.githubUrl);

  function hydrateProfile() {
    document.title = `${CONFIG.name} · ${CONFIG.handle}`;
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
      $("footerRepoLink").href = ghProfileUrl;
      $("footerRepoLink").textContent = `github.com/${ghUser}`;
    } else {
      $("heroGithubBtn").classList.add("hidden");
      $("footerRepoLink").classList.add("hidden");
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
          dp.alt = "";
          dp.width = 36;
          dp.height = 36;
          dp.decoding = "async";
          dp.onerror = () => {
            badge.textContent = (CONFIG.name[0] || "A").toUpperCase();
          };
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

  function setStatPill(el, count, singular, plural) {
    el.replaceChildren();
    const strong = document.createElement("strong");
    strong.textContent = String(count);
    el.append(strong, document.createTextNode(` ${count === 1 ? singular : plural}`));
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
        setStatPill($("statRepos"), user.public_repos, "repo", "repos");
        setStatPill($("statFollowers"), user.followers ?? 0, "follower", "followers");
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
          `https://api.github.com/users/${encodeURIComponent(ghUser)}/repos?sort=updated&per_page=20`
        );
        if (Array.isArray(repos)) {
          repos.forEach((r) => {
            if (r.full_name) repoStarsMap.set(r.full_name.toLowerCase(), r.stargazers_count || 0);
          });
          updateProjectStarBadges();
          renderGithubRepos(repos);
        }
      } catch {}
    }
  }

  function renderSkills() {
    const grid = $("skillsGrid");
    grid.replaceChildren();

    (CONFIG.skills || []).forEach((sk, idx) => {
      const row = document.createElement("div");
      row.className = "skill-row reveal";
      row.style.setProperty("--delay", `${Math.min(idx * 30, 240)}ms`);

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
    langWrap.replaceChildren();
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

  function syncFilterChips() {
    const projects = getLinkedProjects();
    const counts = { all: projects.length };
    projects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    document.querySelectorAll("#filterGroup .filter-chip").forEach((btn) => {
      const cat = btn.dataset.filter;
      const hasItems = (counts[cat] || 0) > 0;
      btn.classList.toggle("hidden", !hasItems);
    });
  }

  function renderProjects(filter = "all", animateSwitch = false) {
    currentFilter = filter;
    const grid = $("projectsGrid");
    grid.replaceChildren();

    const items = getLinkedProjects().filter((p) => filter === "all" || p.category === filter);

    items.forEach((p, idx) => {
      const card = document.createElement("article");
      card.className = animateSwitch ? "proj-card card-enter" : "proj-card reveal";
      card.style.setProperty("--delay", `${Math.min(idx * 45, 200)}ms`);

      const repoKey = normalizeRepoKey(p.repo);
      if (repoKey) card.dataset.repoKey = repoKey;

      const top = document.createElement("div");
      top.className = "proj-top";

      const metaLeft = document.createElement("div");
      metaLeft.className = "proj-meta-left";

      const badge = document.createElement("span");
      badge.className = "proj-badge";
      badge.textContent = p.badge || p.category;
      metaLeft.appendChild(badge);

      const starCount = repoKey ? repoStarsMap.get(repoKey) : 0;
      if (starCount > 0) {
        const starBadge = document.createElement("span");
        starBadge.className = "proj-stars";
        const countEl = document.createElement("span");
        countEl.textContent = String(starCount);
        starBadge.append(makeIcon("star"), countEl);
        metaLeft.appendChild(starBadge);
      }
      top.appendChild(metaLeft);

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
        const lbl = document.createElement("span");
        lbl.textContent = "Code";
        a.append(makeIcon("github"), lbl);
        links.appendChild(a);
      }
      if (liveUrl) {
        const a = document.createElement("a");
        a.className = "proj-link proj-link--live";
        a.href = liveUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        const lbl = document.createElement("span");
        lbl.textContent = "Live";
        a.append(lbl, makeIcon("arrow-up-right"));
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
    });

    if (!animateSwitch) observeReveals(grid);
  }

  function updateProjectStarBadges() {
    document.querySelectorAll("#projectsGrid .proj-card[data-repo-key]").forEach((card) => {
      const count = repoStarsMap.get(card.dataset.repoKey) || 0;
      if (count <= 0) return;
      const metaLeft = card.querySelector(".proj-meta-left");
      if (!metaLeft || metaLeft.querySelector(".proj-stars")) return;
      const starBadge = document.createElement("span");
      starBadge.className = "proj-stars";
      const countEl = document.createElement("span");
      countEl.textContent = String(count);
      starBadge.append(makeIcon("star"), countEl);
      metaLeft.appendChild(starBadge);
    });
  }

  function renderGithubRepos(repos) {
    const listedKeys = new Set(getLinkedProjects().map((p) => normalizeRepoKey(p.repo)).filter(Boolean));
    const userLower = ghUser.toLowerCase();

    const extra = repos
      .filter((r) => {
        if (r.fork || r.archived) return false;
        const nameLower = String(r.name || "").toLowerCase();
        if (nameLower === userLower || nameLower === `${userLower}.github.io`) return false;
        const fullKey = String(r.full_name || "").toLowerCase();
        return !listedKeys.has(fullKey);
      })
      .slice(0, 6);

    if (!extra.length) return;

    const grid = $("repoGrid");
    grid.replaceChildren();
    extra.forEach((r, idx) => {
      const a = document.createElement("a");
      a.className = "repo-card reveal";
      a.style.setProperty("--delay", `${Math.min(idx * 45, 200)}ms`);
      a.href = safeUrl(r.html_url) || ghProfileUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      const head = document.createElement("div");
      head.className = "repo-head";
      const name = document.createElement("span");
      name.className = "repo-name";
      name.textContent = r.name;
      head.append(name, makeIcon("arrow-up-right"));

      const desc = document.createElement("p");
      desc.className = "repo-desc";
      desc.textContent = r.description || "GitHub repository";

      const foot = document.createElement("div");
      foot.className = "repo-foot";
      if (r.language) {
        const lang = document.createElement("span");
        lang.textContent = r.language;
        foot.appendChild(lang);
      }
      const stars = document.createElement("span");
      const starNum = document.createElement("span");
      starNum.textContent = String(r.stargazers_count || 0);
      stars.append(makeIcon("star"), starNum);

      const forks = document.createElement("span");
      const forkNum = document.createElement("span");
      forkNum.textContent = String(r.forks_count || 0);
      forks.append(makeIcon("fork"), forkNum);

      foot.append(stars, forks);
      a.append(head, desc, foot);
      grid.appendChild(a);
    });

    const sec = $("githubSection");
    sec.classList.remove("hidden");
    observeReveals(sec);
  }

  function renderSocials() {
    const wrap = $("socialLinks");
    wrap.replaceChildren();

    const addLink = (href, icName, label, variant = "tonal") => {
      const a = document.createElement("a");
      a.className = `m3-btn ${variant}`;
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      const span = document.createElement("span");
      span.textContent = label;
      a.append(makeIcon(icName), span);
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
      const span = document.createElement("span");
      span.textContent = "Copy email";
      btn.append(makeIcon("copy"), span);
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(CONFIG.links.email);
          showToast("Email copied");
        } catch {
          location.href = `mailto:${CONFIG.links.email}`;
        }
      });
      wrap.appendChild(btn);
    }
  }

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
    $("amoledToggle").checked = isDark && root.dataset.amoled === "true";

    document.querySelectorAll(".swatch").forEach((s) => {
      const active = s.dataset.accent === root.dataset.accent;
      s.classList.toggle("active", active);
      s.setAttribute("aria-checked", String(active));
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
      palMenu.inert = !open;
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

  function initInteractions() {
    const setActiveNav = (secId) => {
      document.querySelectorAll("[data-sec]").forEach((el) => {
        el.classList.toggle("active", el.dataset.sec === secId);
      });
    };

    const scrollTopClean = (e) => {
      if (e) e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
      setActiveNav("home");
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    };

    $("brandLink").addEventListener("click", scrollTopClean);
    $("backTopBtn").addEventListener("click", scrollTopClean);
    document.querySelector('[data-sec="home"]')?.addEventListener("click", scrollTopClean);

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
        if (btn.dataset.filter === currentFilter) return;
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

    const fab = $("backTopBtn");
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        fab.classList.toggle("show", y > 300);
        if (y < 140) setActiveNav("home");
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sections = ["home", "skills", "projects", "connect"].map((id) => $(id)).filter(Boolean);
    if ("IntersectionObserver" in window) {
      const navObs = new IntersectionObserver(
        (entries) => {
          if (window.scrollY < 140) {
            setActiveNav("home");
            return;
          }
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible) setActiveNav(visible.target.id);
        },
        { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.4] }
      );
      sections.forEach((s) => navObs.observe(s));
    }

    document.querySelectorAll("[data-sec]:not([data-sec='home'])").forEach((link) => {
      link.addEventListener("click", () => setActiveNav(link.dataset.sec));
    });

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

  hydrateProfile();
  renderSkills();
  syncFilterChips();
  renderProjects("all", false);
  renderSocials();
  initThemeControls();
  initInteractions();
  observeReveals(document);
})();
