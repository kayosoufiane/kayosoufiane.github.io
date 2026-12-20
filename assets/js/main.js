/**
 * Interactive UI controllers for Soufiane KHATTAB's Portfolio & CV:
 * Theme toggle, Mobile drawer, Print triggers, IntersectionObserver ScrollSpy,
 * Progressive reveal, Skill filter, Earlier experiences accordion, and Contact decryption.
 */
(function () {
    'use strict';

    var ACTIVE_FILTER_CLASSES = 'skill-filter-btn pb-2.5 sm:pb-3 min-h-[40px] border-b-2 border-brand-700 dark:border-brand-400 text-brand-700 dark:text-brand-400 font-bold text-[11px] sm:text-xs whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-t';
    var INACTIVE_FILTER_CLASSES = 'skill-filter-btn pb-2.5 sm:pb-3 min-h-[40px] border-b-2 border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 font-medium text-[11px] sm:text-xs whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-t';

    function prefersReducedMotion() {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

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

    /**
     * ScrollSpy powered by IntersectionObserver (zero scroll-frame event listeners).
     */
    function initScrollSpy() {
        var sections = document.querySelectorAll('section[id]');
        var navLinks = document.querySelectorAll('.nav-link');
        if (!sections.length || !navLinks.length || typeof IntersectionObserver !== 'function') return;

        function setActiveLink(activeId) {
            navLinks.forEach(function (link) {
                var isActive = link.getAttribute('href') === '#' + activeId;
                link.classList.toggle('is-active', isActive);
                link.classList.toggle('text-brand-700', isActive);
                link.classList.toggle('dark:text-brand-400', isActive);
                link.classList.toggle('font-semibold', isActive);
            });
        }

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    setActiveLink(entry.target.getAttribute('id'));
                }
            });
        }, {
            rootMargin: '-20% 0px -65% 0px',
            threshold: 0
        });

        sections.forEach(function (sec) {
            observer.observe(sec);
        });
    }

    /**
     * Progressive below-the-fold reveal with strict reduced-motion respect.
     */
    function initSectionReveal() {
        var revealNodes = document.querySelectorAll('.reveal-section');
        if (!revealNodes.length) return;

        if (prefersReducedMotion() || typeof IntersectionObserver !== 'function') {
            revealNodes.forEach(function (node) {
                node.classList.add('is-visible');
            });
            return;
        }

        document.documentElement.classList.add('reveal-ready');
        var observer = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: '0px 0px -6% 0px',
            threshold: 0.05
        });

        revealNodes.forEach(function (node) {
            observer.observe(node);
        });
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
                if (visible) {
                    card.classList.remove('skill-entering');
                    if (typeof card.offsetWidth === 'number') {
                        void card.offsetWidth;
                    }
                    card.classList.add('skill-entering');
                }
            });
        }

        buttons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                applyFilter(btn.dataset.category || 'all');
            });
        });
    }

    function initExperienceAccordions() {
        var buttons = document.querySelectorAll('.exp-accordion-btn');
        if (!buttons.length) return;

        buttons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var targetId = btn.getAttribute('aria-controls');
                var panel = targetId ? document.getElementById(targetId) : null;
                if (!panel) return;
                var willExpand = panel.classList.contains('hidden');
                panel.classList.toggle('hidden', !willExpand);
                btn.setAttribute('aria-expanded', String(willExpand));
                var icon = btn.querySelector('.exp-accordion-icon');
                if (icon) {
                    icon.classList.toggle('rotate-180', willExpand);
                }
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

    function initCaseStudyNavigation() {
        var jumpBtns = document.querySelectorAll('.case-jump-btn');
        if (!jumpBtns.length) return;

        jumpBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var cardId = btn.dataset && btn.dataset.targetCard;
                var panelId = btn.dataset && btn.dataset.targetPanel;
                var targetCard = cardId ? document.getElementById(cardId) : null;

                if (panelId) {
                    var panel = document.getElementById(panelId);
                    var accBtn = document.querySelector('.exp-accordion-btn[aria-controls="' + panelId + '"]');
                    if (panel && panel.classList.contains('hidden')) {
                        panel.classList.remove('hidden');
                        if (accBtn) {
                            accBtn.setAttribute('aria-expanded', 'true');
                            var icon = accBtn.querySelector('.exp-accordion-icon');
                            if (icon) icon.classList.add('rotate-180');
                        }
                    }
                }

                if (targetCard) {
                    if (typeof targetCard.scrollIntoView === 'function') {
                        targetCard.scrollIntoView({
                            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
                            block: 'center'
                        });
                    }
                    targetCard.classList.remove('mission-highlight');
                    if (typeof targetCard.offsetWidth === 'number') {
                        void targetCard.offsetWidth;
                    }
                    targetCard.classList.add('mission-highlight');
                    setTimeout(function () {
                        targetCard.classList.remove('mission-highlight');
                    }, 1200);
                }
            });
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
                window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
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

        var copyBtn = document.getElementById('copy-email-btn');
        var copyLabel = document.getElementById('copy-email-label');
        var copyIcon = document.getElementById('copy-email-icon');
        var copyCheck = document.getElementById('copy-email-check');
        if (copyBtn && copyLabel) {
            var resetTimer = null;
            copyBtn.addEventListener('click', function () {
                var showCopied = function () {
                    var lang = document.documentElement.lang || 'fr';
                    var dict = window.i18n && window.i18n.translations && window.i18n.translations[lang];
                    copyLabel.textContent = (dict && dict.contact_btn_copied) ? dict.contact_btn_copied : 'Copié';
                    copyBtn.classList.add('border-emerald-500/40', 'bg-emerald-500/10');
                    if (copyIcon) copyIcon.classList.add('hidden');
                    if (copyCheck) copyCheck.classList.remove('hidden');
                    if (resetTimer) clearTimeout(resetTimer);
                    resetTimer = setTimeout(function () {
                        var curLang = document.documentElement.lang || 'fr';
                        var curDict = window.i18n && window.i18n.translations && window.i18n.translations[curLang];
                        copyLabel.textContent = (curDict && curDict.contact_btn_copy) ? curDict.contact_btn_copy : "Copier l'email";
                        copyBtn.classList.remove('border-emerald-500/40', 'bg-emerald-500/10');
                        if (copyIcon) copyIcon.classList.remove('hidden');
                        if (copyCheck) copyCheck.classList.add('hidden');
                    }, 2000);
                };

                if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
                    navigator.clipboard.writeText(emailAddr).then(showCopied).catch(function () {
                        showCopied();
                    });
                } else {
                    var ta = document.createElement('textarea');
                    ta.value = emailAddr;
                    ta.setAttribute('readonly', '');
                    ta.style.position = 'fixed';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    try { document.execCommand('copy'); } catch (e) {}
                    document.body.removeChild(ta);
                    showCopied();
                }
            });
        }
    }

    function boot() {
        initThemeToggle();
        initMobileMenu();
        initScrollSpy();
        initSectionReveal();
        initSkillFilters();
        initExperienceAccordions();
        initEarlierExperiencesAccordion();
        initCaseStudyNavigation();
        initActions();
        initProtectedContacts();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
