/**
 * Studio Tab Switcher and Mockup Scroll Controller
 * Used in: case-study-bharat-gas.html
 */
(function () {
    // Studio Tab Switcher
    function initStudioTabs() {
        document.querySelectorAll('[data-cs-tab-group]').forEach(function (group) {
            var groupId = group.getAttribute('data-cs-tab-group');
            var buttons = group.querySelectorAll('[data-cs-tab-target]');
            var panels = document.querySelectorAll('[data-cs-tab-panel="' + groupId + '"]');

            buttons.forEach(function (btn) {
                btn.addEventListener('click', function () {
                    var targetId = btn.getAttribute('data-cs-tab-target');

                    // update button styles
                    buttons.forEach(function (b) {
                        b.classList.remove('active');
                    });
                    btn.classList.add('active');

                    // update panels
                    panels.forEach(function (p) {
                        if (p.getAttribute('data-cs-tab-id') === targetId) {
                            p.classList.remove('d-none');
                            p.style.display = 'block';
                        } else {
                            p.classList.add('d-none');
                            p.style.display = 'none';
                        }
                    });
                });
            });
        });
    }
    initStudioTabs();

    // Dedicated Scroll & Drag Controller for Case Study Mockups
    document.addEventListener("DOMContentLoaded", function () {
        var scrollableFrames = document.querySelectorAll(".scrollable-mockup-frame, [data-lenis-prevent]");

        scrollableFrames.forEach(function (frame) {
            // 1. Mouse Wheel / Trackpad Scroll (Directly scroll inner container & prevent page locking)
            frame.addEventListener("wheel", function (e) {
                var maxScroll = frame.scrollHeight - frame.clientHeight;
                if (maxScroll <= 0) return;

                var isDown = e.deltaY > 0;
                var isUp = e.deltaY < 0;

                // If inner frame has room to scroll in this direction:
                if ((isDown && frame.scrollTop < maxScroll - 1) || (isUp && frame.scrollTop > 1)) {
                    e.stopPropagation();
                    e.preventDefault();
                    frame.scrollTop += e.deltaY;
                }
            }, { passive: false });

            // 2. Click & Drag to Scroll (Figma-style canvas panning)
            var isDragging = false;
            var startY = 0;
            var startScrollTop = 0;

            frame.addEventListener("mousedown", function (e) {
                if (e.target.closest("a, button, input, select")) return;
                isDragging = true;
                frame.classList.add("is-dragging");
                startY = e.clientY;
                startScrollTop = frame.scrollTop;
            });

            window.addEventListener("mouseup", function () {
                if (isDragging) {
                    isDragging = false;
                    frame.classList.remove("is-dragging");
                }
            });

            window.addEventListener("mousemove", function (e) {
                if (!isDragging) return;
                e.preventDefault();
                var deltaY = e.clientY - startY;
                frame.scrollTop = startScrollTop - (deltaY * 1.5);
            });

            // Prevent ghost drag on images
            frame.querySelectorAll("img").forEach(function (img) {
                img.setAttribute("draggable", "false");
            });
        });
    });
})();
