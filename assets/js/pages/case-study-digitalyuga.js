/**
 * Dedicated Scroll & Drag Controller for Case Study Mockups
 * Used in: case-study-digitalyuga-website.html
 */
document.addEventListener("DOMContentLoaded", function () {
    var scrollableFrames = document.querySelectorAll(".scrollable-mockup-frame, [data-lenis-prevent]");

    scrollableFrames.forEach(function (frame) {
        frame.addEventListener("wheel", function (e) {
            var maxScroll = frame.scrollHeight - frame.clientHeight;
            if (maxScroll <= 0) return;

            var isDown = e.deltaY > 0;
            var isUp = e.deltaY < 0;

            if ((isDown && frame.scrollTop < maxScroll - 1) || (isUp && frame.scrollTop > 1)) {
                e.stopPropagation();
                e.preventDefault();
                frame.scrollTop += e.deltaY;
            }
        }, { passive: false });

        var isDragging = false;
        var startY = 0;
        var startScrollTop = 0;

        frame.addEventListener("mousedown", function (e) {
            if (e.target.closest("a, button, input, select, video")) return;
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

        frame.querySelectorAll("img").forEach(function (img) {
            img.setAttribute("draggable", "false");
        });
    });
});
