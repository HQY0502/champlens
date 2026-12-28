// ChampLens Site Quick Configuration (Public Beta Edition)
// Replace apkDownloadUrl / desktopDownloadUrl / afdianUrl anytime without touching HTML:
window.CHAMPLENS_CONFIG = {
  // 1. Official support & Beta feedback email
  supportEmail: "jpkiwihe5611@gmail.com",

  // 2. Afdian (爱发电) Creator Tip Page — supports WeChat Pay & Alipay
  afdianUrl: "https://afdian.com/a/champlens",

  // 3. Ko-fi Creator Tip Page — supports international Card & PayPal
  kofiUrl: "https://ko-fi.com/champlens",

  // 4. Android Public Beta APK download URL (GitHub Releases or cloud drive link)
  apkDownloadUrl: "https://github.com/HQY0502/champlens/releases",

  // 5. Windows Desktop Companion (scrcpy USB mirroring) Public Beta download URL
  desktopDownloadUrl: "https://github.com/HQY0502/champlens/releases"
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
};

document.addEventListener("DOMContentLoaded", window.CHAMPLENS_APPLY_LINKS);
