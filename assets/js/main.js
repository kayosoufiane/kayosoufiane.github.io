/**
 * Interactive UI controllers for Soufiane KHATTAB's Portfolio & CV:
 * Theme toggle, Mobile drawer, Print triggers, ScrollSpy, Skill filter,
 * Earlier experiences accordion, and Anti-scraping contact decryption.
 */
(function () {
    'use strict';

    var ACTIVE_FILTER_CLASSES = 'skill-filter-btn px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[36px] text-xs font-semibold rounded-lg bg-brand-600 text-white transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500';
    var INACTIVE_FILTER_CLASSES = 'skill-filter-btn px-3.5 py-2 sm:py-1.5 min-h-[40px] sm:min-h-[36px] text-xs font-semibold rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500';

    function initThemeToggle() {
        var toggleBtn = document.getElementById('theme-toggle');
        var darkIcon = document.getElementById('theme-toggle-dark-icon');
        var lightIcon = document.getElementById('theme-toggle-light-icon');
        if (!toggleBtn || !darkIcon || !lightIcon) return;

        function syncIcons() {
            var isDark = document.documentElement.classList.contains('dark');
            lightIcon.classList.toggle('hidden', !isDark);
            darkIcon.classList.toggle('hidden', isDark);
        }

        syncIcons();
        toggleBtn.addEventListener('click', function () {
            var isDark = document.documentElement.classList.toggle('dark');
            try {
                localStorage.setItem('color-theme', isDark ? 'dark' : 'light');
            } catch (e) {
                // Ignore storage errors
            }
            syncIcons();
        });
    }

    function initMobileMenu() {
        var menuBtn = document.getElementById('mobile-menu-btn');
        var menu = document.getElementById('mobile-menu');
        if (!menuBtn || !menu) return;

        menuBtn.addEventListener('click', function () {
            var isHidden = menu.classList.toggle('hidden');
            menuBtn.setAttribute('aria-expanded', String(!isHidden));
        });

        menu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                menu.classList.add('hidden');
                menuBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    function initScrollSpy() {
        var sections = document.querySelectorAll('section[id]');
        var navLinks = document.querySelectorAll('.nav-link');
        if (!sections.length || !navLinks.length) return;

        window.addEventListener('scroll', function () {
            var currentId = '';
            var scrollPos = window.pageYOffset + 140;

            sections.forEach(function (sec) {
                if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
                    currentId = sec.getAttribute('id');
                }
            });

            navLinks.forEach(function (link) {
                var isActive = link.getAttribute('href') === '#' + currentId;
                link.classList.toggle('text-brand-600', isActive);
                link.classList.toggle('dark:text-brand-400', isActive);
                link.classList.toggle('font-bold', isActive);
            });
        }, { passive: true });
    }

    function initSkillFilters() {
        var buttons = document.querySelectorAll('.skill-filter-btn');
        var cards = document.querySelectorAll('.skill-card');
        if (!buttons.length || !cards.length) return;

        function applyFilter(category) {
            buttons.forEach(function (btn) {
                var isSelected = btn.dataset.category === category;
                btn.className = isSelected ? ACTIVE_FILTER_CLASSES : INACTIVE_FILTER_CLASSES;
                btn.setAttribute('aria-pressed', String(isSelected));
            });

            cards.forEach(function (card) {
                var visible = category === 'all' || card.dataset.cat === category;
                card.classList.toggle('hidden', !visible);
            });
        }

        buttons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                applyFilter(btn.dataset.category || 'all');
            });
        });
    }

    function initEarlierExperiencesAccordion() {
        var toggleBtn = document.getElementById('toggle-earlier-exp');
        var panel = document.getElementById('earlier-experiences');
        var labelEl = document.getElementById('toggle-earlier-exp-label');
        var iconEl = document.getElementById('toggle-earlier-exp-icon');
        if (!toggleBtn || !panel) return;

        toggleBtn.addEventListener('click', function () {
            var willExpand = panel.classList.contains('hidden');
            panel.classList.toggle('hidden', !willExpand);
            toggleBtn.setAttribute('aria-expanded', String(willExpand));

            if (iconEl) {
                iconEl.classList.toggle('rotate-180', willExpand);
            }
            if (labelEl) {
                var nextKey = willExpand ? 'exp_earlier_hide' : 'exp_earlier_show';
                labelEl.setAttribute('data-i18n', nextKey);
                var currentLang = document.documentElement.lang || 'fr';
                if (window.i18n && window.i18n.translations[currentLang] && window.i18n.translations[currentLang][nextKey]) {
                    labelEl.textContent = window.i18n.translations[currentLang][nextKey];
                }
            }
        });
    }

    function initActions() {
        ['print-btn', 'print-btn-mobile'].forEach(function (id) {
            var btn = document.getElementById(id);
            if (btn) {
                btn.addEventListener('click', function () {
                    window.print();
                });
            }
        });

        var topBtn = document.getElementById('scroll-top-btn');
        if (topBtn) {
            topBtn.addEventListener('click', function () {
                var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
            });
        }
    }

    function initProtectedContacts() {
        var u = 'c291ZmlhbmUua2hhdHRhYg==';
        var d = 'Z21haWwuY29t';
        var p = 'MDY1MTU5MDkwNw==';
        var pf = 'MDYgNTEgNTkgMDkgMDc=';

        function decode(b64) {
            try { return atob(b64); } catch (e) { return ''; }
        }

        var emailAddr = decode(u) + '@' + decode(d);
        var phoneNum = decode(p);
        var phoneDisplay = decode(pf);

        document.querySelectorAll('.protected-contact-email').forEach(function (el) {
            el.href = 'mailto:' + emailAddr;
            var textSpan = el.querySelector('.contact-email-text');
            if (textSpan) textSpan.textContent = emailAddr;
        });

        document.querySelectorAll('.protected-contact-phone').forEach(function (el) {
            el.href = 'tel:' + phoneNum;
            var textSpan = el.querySelector('.contact-phone-text');
            if (textSpan) textSpan.textContent = phoneDisplay;
        });
    }

    function boot() {
        initThemeToggle();
        initMobileMenu();
        initScrollSpy();
        initSkillFilters();
        initEarlierExperiencesAccordion();
        initActions();
        initProtectedContacts();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
