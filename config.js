// ChampLens Site Quick Configuration (Public Beta Edition)
// Replace URLs or enable community / mirror links anytime without touching HTML:
window.CHAMPLENS_CONFIG = {
  // 1. Official support & Beta feedback email
  supportEmail: "jpkiwihe5611@gmail.com",

  // 2. Creator Tip Pages (consolidated in #pricing Supporter Card & Footer)
  afdianUrl: "https://afdian.com/a/champlens",
  kofiUrl: "https://ko-fi.com/champlens",

  // 3. Windows Desktop Companion & Android APK Downloads
  desktopDownloadUrl: "https://github.com/HQY0502/champlens/releases/download/v1.7.0-rc2/ChampLens-1.7.0-rc2-win-x64-scrcpy.zip",
  desktopReleaseUrl: "https://github.com/HQY0502/champlens/releases/tag/v1.7.0-rc2",
  apkDownloadUrl: "https://github.com/HQY0502/champlens/releases/download/android-v1.7.2.1/ChampLens-1.7.2.1-android-debug.apk",
  androidReleaseUrl: "https://github.com/HQY0502/champlens/releases/tag/android-v1.7.2.1",
  releaseNotesUrl: "https://github.com/HQY0502/champlens/releases",

  // 4. Optional China Cloud-Drive Mirror (e.g. 123pan / Lanzou / Quark)
  // Leave "" to keep hidden; paste a URL here to automatically display the backup mirror link!
  cnMirrorUrl: "",

  // 5. Player Community & Instant Bug Feedback Channels
  // githubFeedbackUrl is active now; fill in discordUrl or qqGroupUrl / qqGroupNumber anytime to auto-show!
  githubFeedbackUrl: "https://github.com/HQY0502/champlens/issues",
  discordUrl: "https://discord.gg/hz6tmyxzg",
  qqGroupUrl: "",
  qqGroupNumber: "1139679839",

  // 6. Modal QR Code Assets (cropped square PNGs, rendered on pure white frame for scannability)
  wechatQrImage: "assets/brand/wechat-reward-qr.png?v=20261230b",
  qqQrImage: "assets/brand/qq-group-qr.png?v=20261230b"
};

window.CHAMPLENS_APPLY_LINKS = function () {
  var cfg = window.CHAMPLENS_CONFIG || {};

  if (cfg.supportEmail) {
    document.querySelectorAll("[data-support-email]").forEach(function (el) {
      el.textContent = cfg.supportEmail;
      if (el.tagName === "A") {
        el.href = "mailto:" + cfg.supportEmail;
      }
    });
  }

  if (cfg.afdianUrl) {
    document.querySelectorAll("[data-afdian-link]").forEach(function (el) {
      el.href = cfg.afdianUrl;
    });
  }

  if (cfg.kofiUrl) {
    document.querySelectorAll("[data-kofi-link]").forEach(function (el) {
      el.href = cfg.kofiUrl;
    });
  }

  if (cfg.apkDownloadUrl) {
    document.querySelectorAll("[data-apk-link]").forEach(function (el) {
      if (el.getAttribute("data-apk-mode") === "anchor") return;
      el.href = cfg.apkDownloadUrl;
    });
  }

  if (cfg.desktopDownloadUrl) {
    document.querySelectorAll("[data-desktop-link]").forEach(function (el) {
      if (el.getAttribute("data-desktop-mode") === "anchor") return;
      el.href = cfg.desktopDownloadUrl;
    });
  }

  if (cfg.desktopReleaseUrl) {
    document.querySelectorAll("[data-desktop-release-link]").forEach(function (el) {
      el.href = cfg.desktopReleaseUrl;
    });
  }

  if (cfg.androidReleaseUrl) {
    document.querySelectorAll("[data-android-release-link]").forEach(function (el) {
      el.href = cfg.androidReleaseUrl;
    });
  }

  if (cfg.releaseNotesUrl) {
    document.querySelectorAll("[data-release-notes-link]").forEach(function (el) {
      el.href = cfg.releaseNotesUrl;
    });
  }

  if (cfg.githubFeedbackUrl) {
    document.querySelectorAll("[data-feedback-link]").forEach(function (el) {
      el.href = cfg.githubFeedbackUrl;
    });
  }

  // Optional China cloud-drive mirror toggle
  var hasMirror = Boolean(cfg.cnMirrorUrl && cfg.cnMirrorUrl.trim());
  document.querySelectorAll("[data-cn-mirror-wrap]").forEach(function (el) {
    el.hidden = !hasMirror;
  });
  if (hasMirror) {
    document.querySelectorAll("[data-cn-mirror-link]").forEach(function (el) {
      el.href = cfg.cnMirrorUrl.trim();
    });
  }

  // Optional Discord invite toggle
  var hasDiscord = Boolean(cfg.discordUrl && cfg.discordUrl.trim());
  document.querySelectorAll("[data-discord-link]").forEach(function (el) {
    el.hidden = !hasDiscord;
    if (hasDiscord) el.href = cfg.discordUrl.trim();
  });

  // Optional QQ tester group toggle
  var qqUrl = (cfg.qqGroupUrl || "").trim();
  var qqNum = (cfg.qqGroupNumber || "").trim();
  var hasQq = Boolean(qqUrl || qqNum);
  document.querySelectorAll("[data-qq-link]").forEach(function (el) {
    el.hidden = !hasQq;
    if (!hasQq) return;
    if (qqUrl) {
      el.href = qqUrl;
      el.target = "_blank";
      el.removeAttribute("data-open-modal");
    } else {
      el.href = "#community";
      el.removeAttribute("target");
      el.setAttribute("data-open-modal", "qq");
    }
    var numBadge = el.querySelector("[data-qq-num]");
    if (numBadge) {
      numBadge.textContent = qqNum ? (" " + qqNum) : "";
    }
  });
};

document.addEventListener("DOMContentLoaded", function () {
  window.CHAMPLENS_APPLY_LINKS();

  var toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  var SUN_SVG =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="4"/>' +
    '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>' +
    "</svg>";
  var MOON_SVG =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>' +
    "</svg>";

  function syncThemeBtn() {
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    toggleBtn.innerHTML = isDark ? SUN_SVG : MOON_SVG;
    toggleBtn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    toggleBtn.setAttribute("title", isDark ? "Light mode" : "Dark mode");
  }

  syncThemeBtn();
  toggleBtn.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("champlens_theme", next);
    } catch (e) {}
    syncThemeBtn();
  });
});
