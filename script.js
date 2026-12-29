/* =========================================================
   So Phorn Studio — Main Script
   - Easy GitHub Releases Config (owner / repo)
   - Dynamic Multi-App Grid (add items to APPS_DATA to expand)
   - Live GitHub API download_count fetcher
   - Full Bilingual i18n (Khmer / English)
   - Smooth Scroll & Active Nav Tracking
========================================================= */

/**
 * 1. CONFIGURATION — ងាយស្រួលប្ដូរ GitHub Username / Repo
 */
const SITE_CONFIG = {
  telegramUsername: "Sophorn22",
  phoneNumber: "0977974575",
  githubDefaultOwner: "spbarber2016", // <-- ប្ដូរជា spbarber2016 របស់អ្នកនៅទីនេះ

};

/**
 * 2. DYNAMIC APPS ARRAY (បញ្ជីកម្មវិធី)
 * បច្ចុប្បន្នបង្ហាញ 2 កម្មវិធីពិត។ ពេលបន្ថែម Item ថ្មីចូល Array នេះ វានឹងបង្ហាញកាតថ្មីដោយស្វ័យប្រវត្តិ។
 */
const APPS_DATA = [
  {
    id: "sp-studio",
    accent: "blue",
    platformType: "windows",
    fileExt: ".exe",
    defaultVersion: "v1.1.4", downloadUrl: "https://github.com/spbarber2016/SP-Studio/releases/download/v1.1.4/SP_Dub_Video_Translator_Setup_v1.1.4.exe",

    github: {
      owner: SITE_CONFIG.githubDefaultOwner,
      repo: "SP-Studio", // <-- ប្ដូរឈ្មោះ Repo របស់ SP Studio នៅទីនេះ
    },
    name: {
      km: "SP Dub-Video translator",
      en: "SP Dub-Video translator",
    },
    platformLabel: {
      km: "Windows (.exe)",
      en: "Windows (.exe)",
    },
    description: {
      km: "កម្មវិធីជំនួយការផលិត និងកាត់តវីដេអូសម្រាប់កុំព្យូទ័រ Windows — ដំណើរការលឿន ស្រាលម៉ាស៊ីន គ្មានពាណិជ្ជកម្ម និងងាយស្រួលប្រើ។",
      en: "Professional AI-assisted video & media production desktop app for Windows — fast, lightweight, ad-free, and effortless.",
    },
    features: {
      km: [
        "ដំណើរការរលូន និងស្រាលលើ Windows 10 / 11",
        "គ្មានពាណិជ្ជកម្មរំខាន (100% Ad-Free)",
        "Export គុណភាពច្បាស់ រហ័សទាន់ចិត្ត",
      ],
      en: [
        "Smooth & lightweight on Windows 10 / 11",
        "100% Ad-Free workspace",
        "Fast, crisp media exports",
      ],
    },
    downloadLabel: {
      km: "ទាញយក SP Dub-Video translator (.exe)",
      en: "Download SP Dub-Video translator (.exe)",
    },

  },
  {
    id: "sp-dub-android",
    accent: "blue",
    platformType: "spdub-apk",
    fileExt: ".apk",
    defaultVersion: "v1.0.2",
    downloadUrl: "https://github.com/spbarber2016/SP-Studio/releases/download/v1.0.2/SP.Dub-Video.translator.PRO.v1.0.2",
    github: {
      owner: SITE_CONFIG.githubDefaultOwner,
      repo: "SP-Studio",
    },
    name: {
      km: "SP Dub-Video translator (Android)",
      en: "SP Dub-Video translator (Android)",
    },
    platformLabel: {
      km: "Android (APK)",
      en: "Android (APK)",
    },
    description: {
      km: "កម្មវិធីបកប្រែ និងបញ្ចូលសំឡេងវីដេអូ AI លើទូរស័ព្ទ Android — ដំណើរការលឿន ងាយស្រួលប្រើ និងគ្មានពាណិជ្ជកម្មរំខាន។",
      en: "AI-powered video dubbing and translation app for Android — fast, intuitive, and completely ad-free.",
    },
    features: {
      km: [
        "បកប្រែ និងបញ្ចូលសំឡេងវីដេអូ AI ផ្ទាល់លើទូរស័ព្ទ",
        "គ្មានពាណិជ្ជកម្មរំខាន (100% Ad-Free)",
        "ដំឡើងងាយស្រួលតាមឯកសារ APK ផ្ទាល់",
      ],
      en: [
        "AI video translation & dubbing right on your phone",
        "100% Ad-Free experience",
        "Quick direct APK installation",
      ],
    },
    downloadLabel: {
      km: "ទាញយក SP Dub-Video translator (APK)",
      en: "Download SP Dub-Video translator (APK)",
    },
  },
  {
    id: "sp-musicflow",
    accent: "teal",
    platformType: "android",
    fileExt: ".apk",
    defaultVersion: "Latest APK",
    github: {
      owner: SITE_CONFIG.githubDefaultOwner,
      repo: "SP-Studio", // <-- ប្ដូរឈ្មោះ Repo របស់ SP-Studio នៅទីនេះ
    },
    name: {
      km: "SP-MusicFlow",
      en: "SP-MusicFlow",
    },
    platformLabel: {
      km: "Android (APK)",
      en: "Android (APK)",
    },
    description: {
      km: "កម្មវិធីស្ដាប់តន្ត្រីលើទូរស័ព្ទ Android រចនាបថទំនើបស្រាលភ្នែក សំឡេងពិរោះ រលូន គ្មាន Ads និងងាយស្រួលគ្រប់គ្រងបទចម្រៀង។",
      en: "Modern, clean Android music player crafted for crystal-clear audio, smooth playback, and distraction-free listening.",
    },
    features: {
      km: [
        "រចនាបថស្អាត ស្រាល សន្សំថ្មទូរស័ព្ទ",
        "គ្មានពាណិជ្ជកម្មរំខានពេលស្ដាប់តន្ត្រី",
        "ដំឡើងងាយស្រួលតាមឯកសារ APK ផ្ទាល់",
      ],
      en: [
        "Sleek, battery-friendly Android design",
        "Zero ads while enjoying your music",
        "Quick direct APK installation",
      ],
    },
    downloadLabel: {
      km: "ទាញយក SP-MusicFlow (APK)",
      en: "Download SP-MusicFlow (APK)",
    },
  },
];

/**
 * 3. BILINGUAL I18N DICTIONARY (Khmer / English)
 */
const I18N = {
  km: {
    pageTitle: "So Phorn Studio — កម្មវិធី និងឧបករណ៍ AI ជំនួយការផលិតមាតិកា",
    "nav.home": "ទំព័រដើម",
    "nav.apps": "កម្មវិធី",
    "nav.contact": "ទំនាក់ទំនង",

    "hero.title": "កម្មវិធី និងឧបករណ៍ AI ជំនួយការផលិតមាតិកា",
    "hero.subtitle": "ទាញយកកម្មវិធីអាជីព គ្មានពាណិជ្ជកម្ម និងងាយស្រួលប្រើប្រាស់បំផុត",

    "apps.downloadsLabel": "ទាញយកសរុប",
    "apps.downloadsUnit": "ដង",
    "apps.loading": "កំពុងទាញ...",
    "apps.releasePage": "GitHub Releases",

    "contact.title": "ទំនាក់ទំនង និងជំនួយ",
    "contact.subtitle": "ឆាតមកកាន់ Telegram ឬទូរស័ព្ទមកយើងខ្ញុំផ្ទាល់សម្រាប់ជំនួយបច្ចេកទេស និងព័ត៌មានបន្ថែម។",
    "contact.telegramBtn": "ឆាតតាម Telegram (@Sophorn22)",
    "contact.qrLabel": "ស្កេន Telegram QR",

    "footer.copy": "© 2026 So Phorn Studio. រក្សាសិទ្ធិគ្រប់យ៉ាង។",
  },

  en: {
    pageTitle: "So Phorn Studio — AI & Media Tools",
    "nav.home": "Home",
    "nav.apps": "Apps",
    "nav.contact": "Contact",

    "hero.title": "So Phorn Studio — AI & Media Tools",
    "hero.subtitle": "Download professional, ad-free, and effortless apps built for creators.",

    "apps.downloadsLabel": "Downloads",
    "apps.downloadsUnit": "",
    "apps.loading": "Loading...",
    "apps.releasePage": "GitHub Releases",

    "contact.title": "Contact & Support",
    "contact.subtitle": "Chat with us on Telegram or call directly for technical assistance and inquiries.",
    "contact.telegramBtn": "Chat on Telegram (@Sophorn22)",
    "contact.qrLabel": "Scan Telegram QR",

    "footer.copy": "© 2026 So Phorn Studio. All rights reserved.",
  },
};

/* =========================================================
   State & Helpers
========================================================= */
let currentLang = localStorage.getItem("sp_studio_lang") === "en" ? "en" : "km";
const githubReleaseCache = new Map();

function t(key) {
  const dict = I18N[currentLang] || I18N.km;
  return dict[key] !== undefined ? dict[key] : key;
}

function getPlatformIconSvg(platformType) {
  if (platformType === "android") {
    return `<img src="SPmusicflow.png" alt="SP-MusicFlow" style="width:100%; height:100%; border-radius:14px; object-fit:cover;" />`;
  }
  if (platformType === "spdub-apk") {
    return `<img src="SPdub-apk.png" alt="SP Dub-Video translator (Android)" style="width:100%; height:100%; border-radius:14px; object-fit:cover;" />`;
  }
  return `<img src="SPdub.png" alt="SP Dub-Video translator" style="width:100%; height:100%; border-radius:14px; object-fit:cover;" />`;
}





function getDefaultReleaseUrl(app) {
  return `https://github.com/${app.github.owner}/${app.github.repo}/releases/latest`;
}

function getAllReleasesUrl(app) {
  return `https://github.com/${app.github.owner}/${app.github.repo}/releases`;
}

/* =========================================================
   Dynamic Multi-App Grid Renderer (Glassmorphism & 3D Depth)
========================================================= */
function renderAppsGrid() {
  const grid = document.getElementById("appsGrid");


  if (!grid) return;

  grid.innerHTML = APPS_DATA.map((app) => {
    const isTeal = app.accent === "teal";
    const cached = githubReleaseCache.get(app.id);
    const versionText = app.defaultVersion;
    const downloadHref = app.downloadUrl || cached?.downloadUrl || getDefaultReleaseUrl(app);
    const releaseHref = cached?.releaseUrl || getAllReleasesUrl(app);



    let countText = t("apps.loading");
    if (cached) {
      if (typeof cached.downloadCount === "number") {
        const unit = t("apps.downloadsUnit");
        countText = `${cached.downloadCount.toLocaleString()}${unit ? " " + unit : ""}`;
      } else {
        countText = "—";
      }
    }

    const glowClass = isTeal ? "glow-teal" : "glow-blue";
    const iconClass = isTeal ? "app-icon-teal" : "app-icon-blue";
    const badgeClass = isTeal ? "platform-badge-teal" : "platform-badge-blue";
    const featClass = isTeal ? "feat-check-teal" : "feat-check-blue";
    const statClass = isTeal ? "download-stat-teal" : "download-stat-blue";
    const btnClass = isTeal ? "btn-download-teal" : "btn-download-blue";

    const featuresHtml = (app.features[currentLang] || app.features.km)
      .map(
        (feat) =>
          `<li><span class="feat-check ${featClass}" aria-hidden="true">✓</span><span>${feat}</span></li>`
      )
      .join("");

    return `
      <article class="app-card" id="app-card-${app.id}">
        <div class="app-card-content" style="display:flex; flex-direction:column; gap:18px;">
          <div class="app-card-top">
            <div class="app-icon-wrap ${glowClass}">
              <div class="app-icon ${iconClass}">
                ${getPlatformIconSvg(app.platformType)}
              </div>
            </div>
            <div class="app-heading">
              <h2 class="app-title">${app.name[currentLang] || app.name.km}</h2>
              <div class="app-badges">
                <span class="platform-badge ${badgeClass}">${app.platformLabel[currentLang] || app.platformLabel.km}</span>
                <span class="version-tag" data-version-for="${app.id}">${versionText}</span>
              </div>
            </div>
          </div>

          <p class="app-desc">${app.description[currentLang] || app.description.km}</p>

          <ul class="app-features">
            ${featuresHtml}
          </ul>
        </div>

        <div class="app-card-bottom">
          <div class="app-meta-row">
            <div class="download-stat ${statClass}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>${t("apps.downloadsLabel")}:</span>
              <span class="download-count-value" data-count-for="${app.id}">${countText}</span>
            </div>

            <a href="${releaseHref}" target="_blank" rel="noopener noreferrer" class="release-link">
              <span>${t("apps.releasePage")}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <a
            id="download-${app.id}"
            href="${downloadHref}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-download ${btnClass}"
            data-download-for="${app.id}"
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span>${app.downloadLabel[currentLang] || app.downloadLabel.km}</span>
          </a>
        </div>
      </article>
    `;
  }).join("");
}

/* =========================================================
   GitHub Releases API — Fetch live download_count & asset URL
========================================================= */
async function fetchAppReleaseStats(app) {
  const { owner, repo } = app.github;
  const fallbackReleaseUrl = getDefaultReleaseUrl(app);
  const fallbackAllUrl = getAllReleasesUrl(app);
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/releases/latest`;

  try {
    const response = await fetch(apiUrl, {
      headers: { Accept: "application/vnd.github+json" },
    });

    if (!response.ok) {
      throw new Error(`GitHub API HTTP ${response.status}`);
    }

    const release = await response.json();
    const assets = Array.isArray(release.assets) ? release.assets : [];

    const totalDownloads = assets.reduce(
      (sum, asset) => sum + (typeof asset.download_count === "number" ? asset.download_count : 0),
      0
    );

    const matchingAsset = assets.find(
      (asset) =>
        typeof asset.name === "string" &&
        asset.name.toLowerCase().endsWith(app.fileExt.toLowerCase())
    );

    githubReleaseCache.set(app.id, {
      status: "ok",
      downloadCount: totalDownloads,
      version: release.tag_name || app.defaultVersion,
      downloadUrl: matchingAsset?.browser_download_url || release.html_url || fallbackReleaseUrl,
      releaseUrl: release.html_url || fallbackAllUrl,
    });
  } catch {
    githubReleaseCache.set(app.id, {
      status: "fallback",
      downloadCount: null,
      version: app.defaultVersion,
      downloadUrl: fallbackReleaseUrl,
      releaseUrl: fallbackAllUrl,
    });
  }

  updateAppCardFromCache(app);
}

function updateAppCardFromCache(app) {
  const cached = githubReleaseCache.get(app.id);
  if (!cached) return;

  const countEl = document.querySelector(`[data-count-for="${app.id}"]`);
  const versionEl = document.querySelector(`[data-version-for="${app.id}"]`);
  const downloadBtn = document.querySelector(`[data-download-for="${app.id}"]`);

  if (countEl) {
    if (typeof cached.downloadCount === "number") {
      const unit = t("apps.downloadsUnit");
      countEl.textContent = `${cached.downloadCount.toLocaleString()}${unit ? " " + unit : ""}`;
    } else {
      countEl.textContent = "—";
    }
  }

  if (versionEl) {
    versionEl.textContent = app.defaultVersion;
  }

  const resolvedDownloadUrl = app.downloadUrl || cached.downloadUrl;
  if (downloadBtn && resolvedDownloadUrl) {
    downloadBtn.href = resolvedDownloadUrl;
  }
}

function loadAllGithubStats() {
  APPS_DATA.forEach((app) => {
    fetchAppReleaseStats(app);
  });
}

/* =========================================================
   Apply Language (i18n Switcher)
========================================================= */
function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "km";
  localStorage.setItem("sp_studio_lang", currentLang);

  document.documentElement.lang = currentLang;
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  renderAppsGrid();
}

/* =========================================================
   Smooth Scroll, Mobile Menu & Active Nav
========================================================= */
function setupNavigation() {
  const header = document.querySelector(".site-header");
  const navMenu = document.getElementById("navMenu");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.querySelectorAll(".nav-link[data-scroll]");

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-scroll") === id);
    });
  }

  function closeMobileMenu() {
    if (!navMenu || !menuToggle) return;
    navMenu.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  document.querySelectorAll("[data-scroll]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("data-scroll");
      if (!targetId) return;
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;
      e.preventDefault();
      closeMobileMenu();
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveNav(targetId);
      history.replaceState(null, "", `#${targetId}`);
    });
  });

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!navMenu.classList.contains("open")) return;
      if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMobileMenu();
    });
  }

  const sectionIds = ["home", "apps", "contact"];
  const sectionEls = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  window.addEventListener(
    "scroll",
    () => {
      if (header) {
        header.classList.toggle("scrolled", window.scrollY > 10);
      }

      // Highlight Contact when near bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveNav("contact");
        return;
      }

      let current = "home";
      sectionEls.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 160) {
          current = sec.id;
        }
      });
      setActiveNav(current);
    },
    { passive: true }
  );
}

/* =========================================================
   Initialize
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);
  setupNavigation();

  document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  loadAllGithubStats();
});
