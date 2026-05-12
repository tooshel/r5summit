/* =============================================
   R5 SUMMIT — Main JS
   Easter eggs, nav, Wi-Fi timer, etc.
   ============================================= */

(function () {
  'use strict';

  // ── Console easter egg ──────────────────────
  const styles = [
    'color: #60a5fa; font-size: 14px; font-weight: bold;',
    'color: #94a3b8; font-size: 12px;',
  ];
  console.log('%cR5 SUMMIT 2026', styles[0]);
  console.log('%cThanks for inspecting. We see you. Alignment noted.', styles[1]);
  console.log('%c[Governance model loading... circular dependency detected]', styles[1]);

  // ── Nav mobile toggle ────────────────────────
  document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.getElementById('nav-toggle');
    const links  = document.querySelector('.nav-links');

    if (toggle && links) {
      toggle.addEventListener('click', function () {
        links.classList.toggle('open');
      });
      // Close on outside click
      document.addEventListener('click', function (e) {
        if (!toggle.contains(e.target) && !links.contains(e.target)) {
          links.classList.remove('open');
        }
      });
    }

    // ── Active nav link ──────────────────────
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (a) {
      const href = a.getAttribute('href');
      if (href === currentPage || (currentPage === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });

    // ── Day tabs (schedule page) ─────────────
    const tabs = document.querySelectorAll('.day-tab');
    const panels = document.querySelectorAll('.day-panel');

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('active'); });
        panels.forEach(function (p) { p.classList.remove('active'); });
        tab.classList.add('active');
        const target = document.getElementById(tab.dataset.target);
        if (target) target.classList.add('active');
      });
    });

    // ── Logo easter egg (hover 5x) ───────────
    const logos = document.querySelectorAll('.logo-circle');
    logos.forEach(function (logo) {
      let hoverCount = 0;
      let tooltip = null;

      logo.addEventListener('mouseenter', function () {
        hoverCount++;
        if (hoverCount >= 5) {
          if (!tooltip) {
            tooltip = document.createElement('div');
            tooltip.textContent = 'Still not entirely sure what R5 stands for.';
            tooltip.style.cssText = [
              'position:absolute',
              'background:#1e2a3a',
              'border:1px solid rgba(37,99,235,0.4)',
              'border-radius:8px',
              'padding:8px 14px',
              'font-size:0.78rem',
              'color:#94a3b8',
              'white-space:nowrap',
              'z-index:9999',
              'pointer-events:none',
              'box-shadow:0 4px 16px rgba(0,0,0,0.4)',
            ].join(';');
            document.body.appendChild(tooltip);
          }

          const rect = logo.getBoundingClientRect();
          tooltip.style.top  = (rect.bottom + window.scrollY + 8) + 'px';
          tooltip.style.left = rect.left + 'px';
          tooltip.style.display = 'block';
        }
      });

      logo.addEventListener('mouseleave', function () {
        if (tooltip) tooltip.style.display = 'none';
      });
    });

    // ── Wi-Fi password rotator ───────────────
    updateWifi();
    setInterval(updateWifi, 1000);
  });

  // Wi-Fi passwords that rotate every 4 hours (encouraging adaptability)
  const wifiPasswords = [
    'AlignForward2026!',
    'Synergy#Undefined',
    'PostAgile$Journey',
    'Scalable_Continuity',
    'TransitionalByDesign',
    'KubernetesAfterMeaning',
  ];

  function updateWifi() {
    const el = document.getElementById('wifi-password');
    const timerEl = document.getElementById('wifi-timer');
    if (!el) return;

    // Rotate every 4 hours based on current time
    const now = new Date();
    const totalSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    const fourHours = 4 * 3600;
    const slot = Math.floor(totalSeconds / fourHours) % wifiPasswords.length;
    el.textContent = wifiPasswords[slot];

    // Countdown to next rotation
    if (timerEl) {
      const secondsIntoSlot = totalSeconds % fourHours;
      const remaining = fourHours - secondsIntoSlot;
      const h = Math.floor(remaining / 3600);
      const m = Math.floor((remaining % 3600) / 60);
      const s = remaining % 60;
      timerEl.textContent =
        'Rotates in ' +
        h + 'h ' +
        String(m).padStart(2, '0') + 'm ' +
        String(s).padStart(2, '0') + 's' +
        ' — to encourage adaptability';
    }
  }

})();
