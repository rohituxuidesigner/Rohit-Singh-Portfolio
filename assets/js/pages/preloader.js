/**
 * Preloader fast non-blocking dismissal logic
 * Used across: index.html, case studies
 */
(function () {
    function dismiss() {
        var p = document.querySelector('.js-preloader');
        if (p) p.classList.add('loaded');
    }
    if (document.readyState !== 'loading') {
        requestAnimationFrame(dismiss);
    } else {
        document.addEventListener('DOMContentLoaded', function () {
            requestAnimationFrame(dismiss);
        });
    }
    window.addEventListener('load', dismiss);
    setTimeout(dismiss, 450);
})();
