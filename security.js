// ── SECURITY LAYER ──

(function() {
  'use strict';

  // ── DEVTOOLS DETECTION ──
  let devtoolsOpen = false;
  const threshold = 160;

  function detectDevtools() {
    const widthDiff = window.outerWidth - window.innerWidth > threshold;
    const heightDiff = window.outerHeight - window.innerHeight > threshold;
    if ((widthDiff || heightDiff) && !devtoolsOpen) {
      devtoolsOpen = true;
      handleDevtools();
    } else if (!widthDiff && !heightDiff) {
      devtoolsOpen = false;
    }
  }

  function handleDevtools() {
    // Show a friendly message in console instead of exposing data
    console.clear();
    console.log('%c👋 Hey Developer!', 'font-size:20px;font-weight:bold;color:#0d0d0c');
    console.log('%cInterested in how this was built?', 'font-size:14px;color:#666');
    console.log('%cThis portfolio was built by Somala Ajay — an AI/ML Engineer.', 'font-size:13px;color:#888');
    console.log('%c📧 jaydeveloper010@gmail.com', 'font-size:13px;color:#0d0d0c;font-weight:bold');
    console.log('%c🔗 github.com/Ajaysomala', 'font-size:13px;color:#0d0d0c');
    console.log('%c💼 linkedin.com/in/ajaysomala-8a806b213', 'font-size:13px;color:#0d0d0c');
  }

  // Console greeting (always shown)
  console.log('%c🧠 Somala Ajay — AI/ML Engineer', 'font-size:16px;font-weight:bold;color:#0d0d0c;background:#f5f5f3;padding:8px 16px;border-radius:8px');
  console.log('%cBuilt with HTML · CSS · JavaScript · Gemini API', 'font-size:12px;color:#888;padding:4px 16px');
  console.log('%c📧 jaydeveloper010@gmail.com', 'font-size:12px;color:#444;padding:2px 16px');

  // Monitor for devtools
  setInterval(detectDevtools, 1000);
  window.addEventListener('resize', detectDevtools);

  // ── RIGHT CLICK PROTECTION ──
  // Allow on input/textarea, block elsewhere
  document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    e.preventDefault();
    return false;
  });

  // ── KEYBOARD SHORTCUTS PROTECTION ──
  document.addEventListener('keydown', (e) => {
    // Block F12
    if (e.key === 'F12') {
      e.preventDefault();
      handleDevtools();
      return false;
    }
    // Block Ctrl+Shift+I / Cmd+Option+I
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'I' || e.key === 'i')) {
      e.preventDefault();
      handleDevtools();
      return false;
    }
    // Block Ctrl+U (view source)
    if ((e.ctrlKey || e.metaKey) && (e.key === 'u' || e.key === 'U')) {
      e.preventDefault();
      return false;
    }
    // Block Ctrl+S (save)
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
      e.preventDefault();
      return false;
    }
  });

  // ── RATE LIMITING (prevents chat spam) ──
  const rateLimiter = {
    calls: [],
    limit: 10,
    window: 60000, // 1 minute
    check() {
      const now = Date.now();
      this.calls = this.calls.filter(t => now - t < this.window);
      if (this.calls.length >= this.limit) return false;
      this.calls.push(now);
      return true;
    }
  };

  window._checkRateLimit = function() {
    return rateLimiter.check();
  };

  // ── INPUT SANITIZATION ──
  window._sanitize = function(text) {
    // Remove script injection attempts
    return text
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/javascript:/gi, '')
      .replace(/on\w+\s*=/gi, '')
      .replace(/[<>]/g, '')
      .trim()
      .substring(0, 500); // Max 500 chars
  };

  // ── PREVENT TEXT SELECTION on sensitive areas ──
  document.addEventListener('selectstart', (e) => {
    if (e.target.closest('.topbar-logo')) {
      e.preventDefault();
    }
  });

})();
