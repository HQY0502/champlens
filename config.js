// ChampLens Site Quick Configuration
// Replace these 3 values before deploying to GitHub Pages or Cloudflare Pages:
window.CHAMPLENS_CONFIG = {
  // 1. Your real support email (shown on homepage, Privacy, Terms, and Refund pages)
  supportEmail: "jpkiwihe5611@gmail.com",

  // 2. Your LIVE Polar Checkout Link (from https://polar.sh -> Catalog -> Checkout Links)
  checkoutUrl: "https://buy.polar.sh/polar_cl_zXC95QsPSsngX0DfcpVqW9rTpdHmJ8KFpxDQZ45v2Bd",

  // 3. Your Android Trial APK download link (e.g., GitHub Releases .apk URL)
  apkDownloadUrl: "#pricing",

  // 4. Optional: Polar Customer Portal URL for buyers to self-manage / unbind devices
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
  if (cfg.apkDownloadUrl) {
    document.querySelectorAll("[data-apk-link]").forEach(function (el) {
      el.href = cfg.apkDownloadUrl;
    });
  }
  if (cfg.customerPortalUrl) {
    document.querySelectorAll("[data-portal-link]").forEach(function (el) {
      el.href = cfg.customerPortalUrl;
    });
  }
});
