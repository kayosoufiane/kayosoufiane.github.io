/**
 * Privacy-aware Google Analytics loader:
 * Respects browser Do-Not-Track preference and enforces IP anonymization.
 */
(function () {
    'use strict';

    var dnt = navigator.doNotTrack || window.doNotTrack || navigator.msDoNotTrack;
    if (dnt === '1' || dnt === 'yes') {
        return;
    }

    var gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-HFB7G53NH7';
    document.head.appendChild(gaScript);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
        window.dataLayer.push(arguments);
    }
    gtag('js', new Date());
    gtag('config', 'G-HFB7G53NH7', { anonymize_ip: true });
})();
