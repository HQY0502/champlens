// ChampLens Site Quick Configuration
// Update download URLs once public GitHub Releases installers are live:
window.CHAMPLENS_CONFIG = {
  // 1. Official support email (shown across homepage, Privacy, Terms, and Refund pages)
  supportEmail: "jpkiwihe5611@gmail.com",

  // 2. LIVE Polar Checkout Link (Pay What You Want: $0 minimum, $5 suggested Universal Pro key)
  checkoutUrl: "https://buy.polar.sh/polar_cl_zXC95QsPSsngX0DfcpVqW9rTpdHmJ8KFpxDQZ45v2Bd",

  // 3. Ko-fi Creator Support / Tip Jar URL
  kofiUrl: "https://ko-fi.com/champlens",

  // 4. Android Free Starter APK download link (replace with GitHub Releases .apk URL)
  apkDownloadUrl: "mailto:jpkiwihe5611@gmail.com?subject=ChampLens%20Android%20Starter%20APK",

  // 5. Windows Desktop Companion (scrcpy USB mirroring) download link
  desktopDownloadUrl: "mailto:jpkiwihe5611@gmail.com?subject=ChampLens%20Desktop%20Companion%20Build",

  // 6. Polar Customer Portal URL for users to self-manage / unbind devices
  customerPortalUrl: "https://polar.sh/champlens/portal"
};

document.addEventListener("DOMContentLoaded", function () {
  var cfg = window.CHAMPLENS_CONFIG || {};
  if (cfg.supportEmail) {
    document.querySelectorAll("[data-support-email]").forEach(function (el) {
      el.textContent = cfg.supportEmail;
      if (el.tagName === "A") {
        el.href = "mailto:" + cfg.supportEmail;
      }
    });
  }
  if (cfg.checkoutUrl) {
    document.querySelectorAll("[data-checkout-link]").forEach(function (el) {
      el.href = cfg.checkoutUrl;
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
      el.href = cfg.desktopDownloadUrl;
    });
  }
  if (cfg.customerPortalUrl) {
    document.querySelectorAll("[data-portal-link]").forEach(function (el) {
      el.href = cfg.customerPortalUrl;
    });
  }
});
