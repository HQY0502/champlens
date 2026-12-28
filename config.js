// ChampLens Site Quick Configuration (Public Beta Edition)
// Replace apkDownloadUrl / desktopDownloadUrl / afdianUrl anytime without touching HTML:
window.CHAMPLENS_CONFIG = {
  // 1. Official support & Beta feedback email
  supportEmail: "jpkiwihe5611@gmail.com",

  // 2. Afdian (爱发电) Creator Tip Page — supports WeChat Pay & Alipay
  afdianUrl: "https://afdian.com/a/champlens",

  // 3. Ko-fi Creator Tip Page — supports international Card & PayPal
  kofiUrl: "https://ko-fi.com/champlens",

  // 4. Android Public Beta APK direct download URL (GitHub Releases)
  apkDownloadUrl: "https://github.com/HQY0502/champlens/releases/download/v0.9.0-beta.1/ChampLens-Android-Beta-arm64.apk",

  // 5. Windows Desktop Companion (scrcpy USB mirroring) Public Beta direct download URL
  desktopDownloadUrl: "https://github.com/HQY0502/champlens/releases/download/v0.9.0-beta.1/ChampLens-Desktop-Beta-win-x64.zip",

  // 6. Release notes & SHA-256 checksums page
  releaseNotesUrl: "https://github.com/HQY0502/champlens/releases/tag/v0.9.0-beta.1"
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
  if (cfg.releaseNotesUrl) {
    document.querySelectorAll("[data-release-notes-link]").forEach(function (el) {
      el.href = cfg.releaseNotesUrl;
    });
  }
};

document.addEventListener("DOMContentLoaded", window.CHAMPLENS_APPLY_LINKS);
