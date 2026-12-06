/**
 * EasyWhatsUp Case Study — Welcome Website Popup & Interactive Live Browser Modal
 * Used in: case-study-easy-whatsup.html
 */
(function () {
    "use strict";

    var LIVE_URL = "https://rohituxuidesigner.github.io/Easy-Whatsup/";

    document.addEventListener("DOMContentLoaded", function () {
        var welcomePopup = document.getElementById("ewWelcomePopup");
        var liveModal = document.getElementById("ewLiveSiteModal");
        var iframe = document.getElementById("ewLiveIframe");
        var iframeLoader = document.getElementById("ewIframeLoader");
        var viewportWrap = document.getElementById("ewViewportWrap");
        var copyBtn = document.getElementById("ewCopyUrlBtn");
        var reloadBtn = document.getElementById("ewReloadIframeBtn");

        if (!welcomePopup || !liveModal) return;

        var hasAutoOpened = false;
        var userInteractedBeforeAuto = false;
        var iframeLoadedOnce = false;
        var loaderTimer = null;

        function lockScroll(lock) {
            if (lock) {
                document.body.style.overflow = "hidden";
                if (window.lenis && typeof window.lenis.stop === "function") {
                    window.lenis.stop();
                }
            } else {
                var anyOpen =
                    welcomePopup.classList.contains("is-open") ||
                    liveModal.classList.contains("is-open");
                if (!anyOpen) {
                    document.body.style.overflow = "";
                    if (window.lenis && typeof window.lenis.start === "function") {
                        window.lenis.start();
                    }
                }
            }
        }

        function showLoader() {
            if (!iframeLoader) return;
            iframeLoader.classList.remove("is-hidden");
            clearTimeout(loaderTimer);
            loaderTimer = setTimeout(function () {
                iframeLoader.classList.add("is-hidden");
            }, 6000);
        }

        function hideLoader() {
            clearTimeout(loaderTimer);
            if (iframeLoader) {
                iframeLoader.classList.add("is-hidden");
            }
        }

        if (iframe) {
            iframe.addEventListener("load", function () {
                if (iframe.getAttribute("src")) {
                    hideLoader();
                }
            });
        }

        function openWelcomePopup() {
            if (liveModal.classList.contains("is-open")) return;
            welcomePopup.classList.add("is-open");
            welcomePopup.setAttribute("aria-hidden", "false");
            lockScroll(true);
        }

        function closeWelcomePopup() {
            welcomePopup.classList.remove("is-open");
            welcomePopup.setAttribute("aria-hidden", "true");
            lockScroll(false);
        }

        function openLiveModal() {
            userInteractedBeforeAuto = true;
            closeWelcomePopup();

            liveModal.classList.add("is-open");
            liveModal.setAttribute("aria-hidden", "false");
            lockScroll(true);

            if (iframe && !iframeLoadedOnce) {
                iframeLoadedOnce = true;
                showLoader();
                iframe.setAttribute("src", iframe.getAttribute("data-src") || LIVE_URL);
            }
        }

        function closeLiveModal() {
            liveModal.classList.remove("is-open");
            liveModal.setAttribute("aria-hidden", "true");
            lockScroll(false);
        }

        // Open live modal triggers
        document.querySelectorAll("[data-ew-open-live]").forEach(function (trigger) {
            trigger.addEventListener("click", function (e) {
                e.preventDefault();
                openLiveModal();
            });

            if (trigger.getAttribute("role") === "button") {
                trigger.addEventListener("keydown", function (e) {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openLiveModal();
                    }
                });
            }
        });

        // Close welcome popup triggers
        document.querySelectorAll("[data-ew-close-welcome]").forEach(function (btn) {
            btn.addEventListener("click", function (e) {
                e.preventDefault();
                userInteractedBeforeAuto = true;
                closeWelcomePopup();
            });
        });

        // Close live modal triggers
        document.querySelectorAll("[data-ew-close-live]").forEach(function (btn) {
            btn.addEventListener("click", function (e) {
                e.preventDefault();
                closeLiveModal();
            });
        });

        // Device viewport switcher (Desktop / Tablet / Mobile)
        document.querySelectorAll("[data-ew-device]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                var device = btn.getAttribute("data-ew-device") || "desktop";
                document.querySelectorAll("[data-ew-device]").forEach(function (b) {
                    b.classList.remove("is-active");
                });
                btn.classList.add("is-active");

                if (viewportWrap) {
                    viewportWrap.classList.remove("is-desktop", "is-tablet", "is-mobile");
                    viewportWrap.classList.add("is-" + device);
                }
            });
        });

        // Reload iframe
        if (reloadBtn && iframe) {
            reloadBtn.addEventListener("click", function () {
                var targetUrl = iframe.getAttribute("data-src") || LIVE_URL;
                showLoader();
                iframe.setAttribute("src", targetUrl);
            });
        }

        // Copy live URL
        if (copyBtn) {
            copyBtn.addEventListener("click", function () {
                var resetIcon = function () {
                    setTimeout(function () {
                        copyBtn.classList.remove("is-copied");
                        copyBtn.innerHTML = '<i class="far fa-copy" aria-hidden="true"></i>';
                    }, 1800);
                };

                var markCopied = function () {
                    copyBtn.classList.add("is-copied");
                    copyBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i>';
                    resetIcon();
                };

                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(LIVE_URL).then(markCopied).catch(function () {});
                } else {
                    var tempInput = document.createElement("input");
                    tempInput.value = LIVE_URL;
                    document.body.appendChild(tempInput);
                    tempInput.select();
                    try {
                        document.execCommand("copy");
                        markCopied();
                    } catch (err) {}
                    document.body.removeChild(tempInput);
                }
            });
        }

        // Escape key handler
        document.addEventListener("keydown", function (e) {
            if (e.key !== "Escape") return;
            if (liveModal.classList.contains("is-open")) {
                closeLiveModal();
            } else if (welcomePopup.classList.contains("is-open")) {
                closeWelcomePopup();
            }
        });

        // Auto-open the premium welcome popup when someone opens the EasyWhatsUp case study
        function scheduleAutoPopup() {
            if (hasAutoOpened || userInteractedBeforeAuto) return;
            hasAutoOpened = true;
            setTimeout(function () {
                if (!userInteractedBeforeAuto) {
                    openWelcomePopup();
                }
            }, 450);
        }

        scheduleAutoPopup();
    });
})();
