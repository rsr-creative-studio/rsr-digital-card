/* ==========================================================================
   RSR CREATIVE STUDIO — DIGITAL VISITING CARD & WEBSITE CONTROLLER
   Vanilla JS | GitHub Pages Safe | PWA Install + Web Share + Offline Guard
   ========================================================================== */

(function () {
  "use strict";

  const cfg = window.RSR_CONFIG || {};
  let deferredInstallPrompt = null;
  let toastTimer = null;
  let lastFocusedElement = null;

  /* ---------- Helpers ---------- */
  function isConfigured(value) {
    return typeof value === "string" && value.trim().length > 0;
  }

  function buildWhatsAppUrl(customText) {
    if (!isConfigured(cfg.whatsappNumber)) return "";
    const digits = cfg.whatsappNumber.replace(/\D/g, "");
    const message = customText || cfg.whatsappDefaultMessage || "";
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }

  function buildMailtoUrl() {
    if (!isConfigured(cfg.email)) return "";
    const subject = encodeURIComponent(cfg.emailSubject || "Enquiry for RSR Creative Studio Services");
    return `mailto:${cfg.email.trim()}?subject=${subject}`;
  }

  function getShareUrl() {
    if (isConfigured(cfg.canonicalCardUrl)) return cfg.canonicalCardUrl.trim();
    try {
      const url = new URL("./index.html", window.location.href);
      return url.href;
    } catch {
      return window.location.href;
    }
  }

  function isStandaloneMode() {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true
    );
  }

  function isIosSafari() {
    const ua = window.navigator.userAgent || "";
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
    return isIOS && isSafari;
  }

  function isAndroid() {
    return /Android/i.test(window.navigator.userAgent || "");
  }

  /* ---------- Toast Notifications ---------- */
  function showToast(message) {
    const toast = document.getElementById("rsr-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3400);
  }

  /* ---------- Modal / Bottom Sheet ---------- */
  function openModal(title, htmlContent) {
    const backdrop = document.getElementById("rsr-modal-backdrop");
    const titleEl = document.getElementById("rsr-modal-title");
    const bodyEl = document.getElementById("rsr-modal-body");
    const closeBtn = document.getElementById("rsr-modal-close");
    if (!backdrop || !titleEl || !bodyEl) return;

    lastFocusedElement = document.activeElement;
    titleEl.textContent = title;
    bodyEl.innerHTML = htmlContent;
    backdrop.classList.remove("is-hidden");
    backdrop.setAttribute("aria-hidden", "false");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const backdrop = document.getElementById("rsr-modal-backdrop");
    if (!backdrop || backdrop.classList.contains("is-hidden")) return;
    backdrop.classList.add("is-hidden");
    backdrop.setAttribute("aria-hidden", "true");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  function initModalEvents() {
    const backdrop = document.getElementById("rsr-modal-backdrop");
    const closeBtn = document.getElementById("rsr-modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  /* ---------- Configure Link & Unavailable State ---------- */
  function wireActionLink(el, href, unavailableLabel, externalServiceName) {
    if (!el) return;

    if (!isConfigured(href)) {
      if (cfg.hideUnconfiguredButtons) {
        el.classList.add("is-hidden");
        return;
      }
      el.removeAttribute("href");
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", "0");
      el.setAttribute("aria-disabled", "true");
      el.classList.add("action-btn--unavailable");

      const badge = el.querySelector(".btn-sub-badge");
      if (badge) badge.textContent = unavailableLabel || "Not configured yet";

      const notifyUnavailable = (e) => {
        e.preventDefault();
        showToast(`${externalServiceName || "This link"} is not configured yet. Add it in js/config.js.`);
      };
      el.addEventListener("click", notifyUnavailable);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") notifyUnavailable(e);
      });
      return;
    }

    el.setAttribute("href", href);

    if (externalServiceName) {
      el.addEventListener("click", (e) => {
        if (!navigator.onLine) {
          e.preventDefault();
          showToast(`You appear to be offline. Connect to the internet to open ${externalServiceName}.`);
        }
      });
    }
  }

  /* ---------- Hydrate All Dynamic Business Details ---------- */
  function hydrateConfig() {
    // Text slots
    document.querySelectorAll("[data-config-text]").forEach((el) => {
      const key = el.getAttribute("data-config-text");
      if (key && isConfigured(cfg[key])) {
        el.textContent = cfg[key];
      }
    });

    // Logo slots
    document.querySelectorAll("[data-config-logo]").forEach((img) => {
      if (isConfigured(cfg.logoPath)) {
        img.setAttribute("src", cfg.logoPath);
      }
    });

    // Call buttons
    const telHref = isConfigured(cfg.phoneTel) ? `tel:${cfg.phoneTel.trim()}` : "";
    document.querySelectorAll("[data-action='call']").forEach((el) => {
      wireActionLink(el, telHref, "Phone unavailable", null);
    });

    // WhatsApp buttons (supports optional custom message via data-wa-message)
    document.querySelectorAll("[data-action='whatsapp']").forEach((el) => {
      const customMsg = el.getAttribute("data-wa-message") || cfg.whatsappDefaultMessage;
      wireActionLink(el, buildWhatsAppUrl(customMsg), "WhatsApp unavailable", "WhatsApp");
    });

    // Email buttons
    const mailHref = buildMailtoUrl();
    document.querySelectorAll("[data-action='email']").forEach((el) => {
      wireActionLink(el, mailHref, "Email unavailable", null);
    });

    // Directions / Google Maps
    document.querySelectorAll("[data-action='directions']").forEach((el) => {
      wireActionLink(el, cfg.mapsUrl, "Coming soon", "Google Maps");
    });

    // Instagram
    document.querySelectorAll("[data-action='instagram']").forEach((el) => {
      wireActionLink(el, cfg.instagramUrl, "Coming soon", "Instagram");
      const valEl = el.querySelector("[data-contact-ig]");
      if (valEl) {
        valEl.textContent = isConfigured(cfg.instagramHandle)
          ? cfg.instagramHandle
          : isConfigured(cfg.instagramUrl)
            ? "Open Instagram Profile"
            : "Coming Soon (Configure in js/config.js)";
      }
    });

    // Facebook
    document.querySelectorAll("[data-action='facebook']").forEach((el) => {
      wireActionLink(el, cfg.facebookUrl, "Coming soon", "Facebook");
      const valEl = el.querySelector("[data-contact-fb]");
      if (valEl) {
        valEl.textContent = isConfigured(cfg.facebookLabel)
          ? cfg.facebookLabel
          : isConfigured(cfg.facebookUrl)
            ? "Open Facebook Page"
            : "Coming Soon (Configure in js/config.js)";
      }
    });

    // Google Forms (website.html optional enquiry links)
    document.querySelectorAll("[data-action='lite-form']").forEach((el) => {
      wireActionLink(el, cfg.liteFormUrl, "Unavailable", "the RSR Lite Application Form");
    });
    document.querySelectorAll("[data-action='pro-form']").forEach((el) => {
      wireActionLink(el, cfg.proFormUrl, "Unavailable", "the Pro Campaign Enquiry Form");
    });

    // Internal navigation routes
    document.querySelectorAll("[data-action='website']").forEach((el) => {
      el.setAttribute("href", cfg.websitePath || "./website.html");
    });
    document.querySelectorAll("[data-action='services']").forEach((el) => {
      el.setAttribute("href", cfg.servicesPath || "./website.html#services");
    });
    document.querySelectorAll("[data-action='card']").forEach((el) => {
      el.setAttribute("href", cfg.cardPath || "./index.html");
    });

    // Dynamic copyright year
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ---------- Share Digital Card (Web Share + Clipboard + Manual Fallback) ---------- */
  function openManualCopyFallback(shareUrl) {
    const safeUrl = shareUrl.replace(/"/g, "&quot;");
    openModal(
      "Share Digital Visiting Card",
      `<p>Copy the link below to share <strong>${cfg.brandName || "RSR Creative Studio"}</strong>:</p>
       <div class="copy-fallback-row">
         <input id="rsr-manual-copy-input" class="copy-fallback-input" type="text" readonly value="${safeUrl}" aria-label="Digital Visiting Card URL" />
         <button id="rsr-manual-copy-btn" type="button" class="btn-pill btn-pill--solid">Copy</button>
       </div>`
    );

    const input = document.getElementById("rsr-manual-copy-input");
    const copyBtn = document.getElementById("rsr-manual-copy-btn");
    if (input) {
      input.focus();
      input.select();
    }
    if (copyBtn && input) {
      copyBtn.addEventListener("click", () => {
        input.focus();
        input.select();
        try {
          const ok = document.execCommand("copy");
          showToast(ok ? "Digital card link copied!" : "Select and copy the link above.");
        } catch {
          showToast("Select and copy the link above.");
        }
      });
    }
  }

  async function handleShareClick() {
    const shareUrl = getShareUrl();
    const shareData = {
      title: cfg.brandName || "RSR CREATIVE STUDIO",
      text: `${cfg.brandName || "RSR Creative Studio"} — ${cfg.tagline || "Digital Business Visiting Card"}`,
      url: shareUrl
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        showToast("Thanks for sharing RSR Creative Studio!");
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Digital card link copied to clipboard!");
        return;
      } catch {
        // Fall through to manual copy modal
      }
    }

    openManualCopyFallback(shareUrl);
  }

  /* ---------- Add to Home Screen (PWA Install Flow) ---------- */
  function updateInstallButtonsState(installed) {
    document.querySelectorAll("[data-action='install']").forEach((btn) => {
      const label = btn.querySelector("[data-install-label]");
      if (installed) {
        btn.classList.add("action-btn--installed");
        if (label) label.textContent = "Installed";
      } else {
        btn.classList.remove("action-btn--installed");
        if (label) label.textContent = "Install App";
      }
    });
  }

  function showManualInstallInstructions() {
    if (isIosSafari()) {
      openModal(
        "Add to iPhone / iPad Home Screen",
        `<p>Install <strong>RSR Studio</strong> as a quick-access digital card on Safari:</p>
         <ol class="install-steps">
           <li>Tap the <strong>Share</strong> icon (square with an upward arrow) at the bottom of Safari.</li>
           <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
           <li>Tap <strong>Add</strong> in the top-right corner to place the RSR Studio icon on your Home Screen.</li>
         </ol>
         <button type="button" class="action-btn action-btn--gold action-btn--full" id="rsr-modal-done">Got It</button>`
      );
    } else if (isAndroid()) {
      openModal(
        "Add to Android Home Screen",
        `<p>If the automatic install prompt did not appear in your browser, you can install <strong>RSR Studio</strong> manually:</p>
         <ol class="install-steps">
           <li>Tap the <strong>menu icon (⋮)</strong> in the top-right corner of Chrome or your browser.</li>
           <li>Tap <strong>Add to Home screen</strong> or <strong>Install app</strong>.</li>
           <li>Confirm by tapping <strong>Install</strong> or <strong>Add</strong>.</li>
         </ol>
         <button type="button" class="action-btn action-btn--gold action-btn--full" id="rsr-modal-done">Got It</button>`
      );
    } else {
      openModal(
        "Install RSR Studio App",
        `<p>You can save <strong>RSR Creative Studio</strong> directly to your device for one-tap access:</p>
         <ol class="install-steps">
           <li>Look for the <strong>Install</strong> icon in your browser's address bar (Chrome or Edge), or open the browser menu.</li>
           <li>Select <strong>Install RSR Creative Studio</strong> (or <strong>Add to Home Screen</strong> on mobile).</li>
           <li>Once confirmed, the app opens directly into this Digital Visiting Card.</li>
         </ol>
         <button type="button" class="action-btn action-btn--gold action-btn--full" id="rsr-modal-done">Got It</button>`
      );
    }

    const doneBtn = document.getElementById("rsr-modal-done");
    if (doneBtn) doneBtn.addEventListener("click", closeModal);
  }

  async function handleInstallClick() {
    if (isStandaloneMode()) {
      showToast("RSR Studio is already installed on your device.");
      return;
    }

    if (deferredInstallPrompt) {
      try {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        if (choice && choice.outcome === "accepted") {
          showToast("Installation confirmed! Look for RSR Studio on your Home Screen.");
        } else {
          showToast("Installation cancelled. You can add it to your Home Screen anytime.");
        }
        return;
      } catch {
        deferredInstallPrompt = null;
      }
    }

    showManualInstallInstructions();
  }

  function initPwaLifecycle() {
    if (isStandaloneMode()) {
      updateInstallButtonsState(true);
    }

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      updateInstallButtonsState(false);
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      updateInstallButtonsState(true);
      showToast("RSR Studio has been added to your Home Screen!");
    });

    // Register Service Worker with relative path (GitHub Pages subdirectory-safe)
    if ("serviceWorker" in navigator && (window.isSecureContext || window.location.hostname === "localhost")) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("./service-worker.js", { scope: "./" })
          .catch((err) => {
            console.warn("Service worker registration skipped or failed:", err);
          });
      });
    }
  }

  /* ---------- Offline Banner ---------- */
  function initOfflineIndicator() {
    const banner = document.getElementById("rsr-offline-banner");
    if (!banner) return;

    function syncOnlineState() {
      if (navigator.onLine) {
        banner.classList.add("is-hidden");
      } else {
        banner.classList.remove("is-hidden");
      }
    }

    window.addEventListener("online", () => {
      syncOnlineState();
      showToast("Back online.");
    });
    window.addEventListener("offline", syncOnlineState);
    syncOnlineState();
  }

  /* ---------- Mobile Navigation Drawer (website.html) ---------- */
  function initMobileNav() {
    const toggleBtn = document.getElementById("rsr-mobile-menu-toggle");
    const drawer = document.getElementById("rsr-mobile-drawer");
    if (!toggleBtn || !drawer) return;

    toggleBtn.addEventListener("click", () => {
      const isOpen = !drawer.classList.contains("is-hidden");
      drawer.classList.toggle("is-hidden", isOpen);
      toggleBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.add("is-hidden");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Save Contact (vCard 3.0 .vcf Download) ---------- */
  function buildVCardContent() {
    const brand = (cfg.brandName || "RSR Creative Studio").trim();
    const person = (cfg.proprietor || "Rupak Kumar").trim();
    const tel = (cfg.phoneTel || "+919815963771").trim();
    const email = (cfg.email || "thersrstudio@gmail.com").trim();
    const location = (cfg.cardLocationLabel || cfg.addressDisplay || "Mumbai, Maharashtra").trim();
    const url = getShareUrl();
    const note = (cfg.tagline || "Creative & Promotional Content Studio").trim();

    return [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${brand}`,
      `ORG:${brand}`,
      `N:${person};;;;`,
      `TITLE:${cfg.businessType || "Creative & Promotional Content Studio"}`,
      `TEL;TYPE=WORK,VOICE,CELL:${tel}`,
      `EMAIL;TYPE=INTERNET,WORK:${email}`,
      `ADR;TYPE=WORK:;;${location};;;;India`,
      `URL:${url}`,
      `NOTE:${note}`,
      "END:VCARD"
    ].join("\r\n");
  }

  function handleSaveContactClick() {
    try {
      const vcf = buildVCardContent();
      const blob = new Blob([vcf], { type: "text/vcard;charset=utf-8" });
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = "RSR_Creative_Studio.vcf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
      showToast("Contact card (.vcf) downloaded — open to save.");
    } catch {
      showToast("Unable to download contact file on this browser.");
    }
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    hydrateConfig();
    initModalEvents();
    initOfflineIndicator();
    initPwaLifecycle();
    initMobileNav();

    document.querySelectorAll("[data-action='share']").forEach((btn) => {
      btn.addEventListener("click", handleShareClick);
    });

    document.querySelectorAll("[data-action='install']").forEach((btn) => {
      btn.addEventListener("click", handleInstallClick);
    });

    document.querySelectorAll("[data-action='save-contact']").forEach((btn) => {
      btn.addEventListener("click", handleSaveContactClick);
    });
  });
})();
