// ── BLOBS & CURSOR ──

(function() {
  'use strict';

  // Blob elements
  const blobs = Array.from(document.querySelectorAll('.blob'));
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');

  // Blob movement factors
  const factors = [0.045, -0.032, 0.028, -0.038, 0.022, -0.015];

  let currentX = window.innerWidth / 2;
  let currentY = window.innerHeight / 2;
  let targetX = currentX;
  let targetY = currentY;
  let rafId = null;

  // Smooth blob movement
  function lerp(a, b, t) { return a + (b - a) * t; }

  function animateBlobs() {
    currentX = lerp(currentX, targetX, 0.06);
    currentY = lerp(currentY, targetY, 0.06);

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = currentX - cx;
    const dy = currentY - cy;

    blobs.forEach((blob, i) => {
      const f = factors[i] || 0.02;
      blob.style.transform = `translate(${dx * f}px, ${dy * f}px)`;
    });

    rafId = requestAnimationFrame(animateBlobs);
  }

  // ── MOUSE (Desktop) ──
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  if (!isTouch) {
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;

      // Cursor dot — instant
      if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      }
    });

    // Cursor ring — slightly delayed
    function updateRing() {
      if (cursorRing) {
        ringX = lerp(ringX, targetX, 0.14);
        ringY = lerp(ringY, targetY, 0.14);
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top = ringY + 'px';
      }
      requestAnimationFrame(updateRing);
    }
    updateRing();

    // Cursor hover effect on interactive elements
    document.querySelectorAll('button, a, input, .chat-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        if (cursor) {
          cursor.style.width = '18px';
          cursor.style.height = '18px';
          cursor.style.background = '#444';
        }
        if (cursorRing) {
          cursorRing.style.width = '48px';
          cursorRing.style.height = '48px';
        }
      });
      el.addEventListener('mouseleave', () => {
        if (cursor) {
          cursor.style.width = '10px';
          cursor.style.height = '10px';
          cursor.style.background = '#0d0d0c';
        }
        if (cursorRing) {
          cursorRing.style.width = '36px';
          cursorRing.style.height = '36px';
        }
      });
    });
  }

  // ── TOUCH (Mobile/Tablet) ──
  if (isTouch) {
    document.addEventListener('touchmove', (e) => {
      const touch = e.touches[0];
      targetX = touch.clientX;
      targetY = touch.clientY;
    }, { passive: true });

    document.addEventListener('touchstart', (e) => {
      const touch = e.touches[0];
      targetX = touch.clientX;
      targetY = touch.clientY;
    }, { passive: true });
  }

  // Start animation
  animateBlobs();

  // Expose for cleanup
  window._blobsRAF = rafId;

})();
