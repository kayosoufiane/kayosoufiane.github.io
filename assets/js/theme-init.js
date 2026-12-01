/**
 * Synchronous head bootstrap:
 * 1. Anti-clickjacking frame-busting guard.
 * 2. Dark/Light theme class application before first paint to prevent FOUC.
 */
(function () {
    'use strict';

    var root = document.documentElement;

    if (window.self !== window.top) {
        root.classList.add('frame-blocked');
        try {
            window.top.location = window.self.location;
        } catch (e) {
            // Cross-origin framing: keep frame-blocked class active
        }
    }

    try {
        var savedTheme = localStorage.getItem('color-theme');
        var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    } catch (e) {
        // Storage unavailable; default to light theme
    }
})();
