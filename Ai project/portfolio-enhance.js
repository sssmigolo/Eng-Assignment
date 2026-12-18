/* ==========================================================================
   portfolio-enhance.js — Non-intrusive JS Layer for Eng-Assignment
   Active features: OS Dark-Mode Auto-Sync · Keyboard Navigation (1-4, T) · Swiss 200ms Scroll Reveals
   Safe to import after './dark-mode.css' in src/main.tsx or link with defer
   ========================================================================== */

(function () {
  if (typeof window === 'undefined' || window.__micgladEnhanceLoaded) return;
  window.__micgladEnhanceLoaded = true;

  var THEME_KEY = 'micglad-theme';
  var HASH_PAGES = ['home', 'projects', 'education', 'contact'];
  var DURATION_MS = 200;
  var DISTANCE_PX = 12;
  var EASING = 'cubic-bezier(0.16, 1, 0.3, 1)';
  var REVEAL_SELECTOR = 'section, article, .card, .education-item, .project-card';

  var prefersReducedMotion = function () {
    return (
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  };

  /* OS Dark-Mode Auto-Sync (yields to explicit localStorage 'micglad-theme') */
  function initOsThemeSync() {
    if (!window.matchMedia) return;
    var media = window.matchMedia('(prefers-color-scheme: dark)');

    var applyIfUnset = function (isDark) {
      var saved = null;
      try {
        saved = window.localStorage.getItem(THEME_KEY);
      } catch (_err) {
        saved = null;
      }
      if (!saved) {
        document.documentElement.classList.toggle('dark', isDark);
        document.documentElement.setAttribute(
          'data-theme',
          isDark ? 'dark' : 'light',
        );
      }
    };

    applyIfUnset(media.matches);
    var onChange = function (e) {
      applyIfUnset(e.matches);
    };
    if (media.addEventListener) {
      media.addEventListener('change', onChange);
    } else if (media.addListener) {
      media.addListener(onChange);
    }
  }

  /* Input-Safe Keyboard Navigation (1-4) & Theme Toggle (T) */
  function initKeyboardShortcuts() {
    window.addEventListener('keydown', function (event) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      var target = event.target;
      if (target && target.tagName) {
        var tag = target.tagName.toLowerCase();
        if (
          tag === 'input' ||
          tag === 'textarea' ||
          tag === 'select' ||
          target.isContentEditable
        ) {
          return;
        }
      }

      var key = event.key.toLowerCase();
      if (key >= '1' && key <= '4') {
        var page = HASH_PAGES[Number(key) - 1];
        if (page) {
          window.location.hash = page;
          var section = document.getElementById(page);
          if (section && section.scrollIntoView) {
            section.scrollIntoView({
              behavior: prefersReducedMotion() ? 'auto' : 'smooth',
              block: 'start',
            });
          }
        }
      } else if (key === 't') {
        var root = document.documentElement;
        var nextDark = !root.classList.contains('dark');
        root.classList.toggle('dark', nextDark);
        root.setAttribute('data-theme', nextDark ? 'dark' : 'light');
        try {
          window.localStorage.setItem(THEME_KEY, nextDark ? 'dark' : 'light');
        } catch (_err) {
          // Ignore storage restrictions
        }
      }
    });
  }

  /* Subtle Swiss 200ms Scroll Reveals (opacity + transform only) */
  function initScrollReveals() {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          el.style.opacity = '1';
          el.style.transform = 'translate3d(0, 0, 0)';
          observer.unobserve(el);
        });
      },
      {threshold: 0.08, rootMargin: '0px 0px -20px 0px'},
    );

    var registerElements = function (rootNode) {
      if (!rootNode || !rootNode.querySelectorAll) return;
      var nodes = rootNode.querySelectorAll(REVEAL_SELECTOR);
      nodes.forEach(function (el) {
        if (el.dataset.dmRevealed) return;
        el.dataset.dmRevealed = '1';
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) return;
        el.style.opacity = '0';
        el.style.transform = 'translate3d(0, ' + DISTANCE_PX + 'px, 0)';
        el.style.transition =
          'opacity ' +
          DURATION_MS +
          'ms ' +
          EASING +
          ', transform ' +
          DURATION_MS +
          'ms ' +
          EASING;
        observer.observe(el);
      });
    };

    var boot = function () {
      registerElements(document);
      if ('MutationObserver' in window && document.body) {
        var mut = new MutationObserver(function (mutations) {
          mutations.forEach(function (m) {
            m.addedNodes.forEach(function (node) {
              if (node.nodeType === 1) registerElements(node);
            });
          });
        });
        mut.observe(document.body, {childList: true, subtree: true});
      }
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', boot, {once: true});
    } else {
      boot();
    }
  }

  initOsThemeSync();
  initKeyboardShortcuts();
  initScrollReveals();
})();
