/**
 * Nidhi Himanshu Wedding — Countdown & UX
 * Countdown target: 10 March (main Shadi day). Time in IST (Asia/Kolkata).
 * Change COUNTDOWN_YEAR or COUNTDOWN_TIME below to adjust.
 */
(function () {
  'use strict';

  // --- Config: change these to adjust countdown ---
  const COUNTDOWN_YEAR = 2026;
  const COUNTDOWN_MONTH = 2;   // 0-indexed: 2 = March
  const COUNTDOWN_DAY = 10;
  const COUNTDOWN_HOUR = 9;    // 9:30 AM IST
  const COUNTDOWN_MINUTE = 30;
  // IST = UTC+5:30, so we convert configured IST time to UTC for the countdown
  function getTargetDate() {
    let utcH = COUNTDOWN_HOUR - 5;
    let utcM = COUNTDOWN_MINUTE - 30;
    if (utcM < 0) {
      utcM += 60;
      utcH -= 1;
    }
    if (utcH < 0) {
      utcH += 24;
    }
    return new Date(Date.UTC(COUNTDOWN_YEAR, COUNTDOWN_MONTH, COUNTDOWN_DAY, utcH, utcM, 0, 0));
  }

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function updateCountdown() {
    const display = document.getElementById('countdown-display');
    const done = document.getElementById('countdown-done');
    const daysEl = document.getElementById('countdown-days');
    const hoursEl = document.getElementById('countdown-hours');
    const minsEl = document.getElementById('countdown-mins');
    const secsEl = document.getElementById('countdown-secs');

    if (!display || !done || !daysEl) return;

    const target = getTargetDate();
    const now = new Date();
    const diff = target.getTime() - now.getTime();

    if (diff <= 0) {
      display.classList.add('hidden');
      done.classList.remove('hidden');
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    daysEl.textContent = days;
    hoursEl.textContent = pad(hours);
    minsEl.textContent = pad(mins);
    secsEl.textContent = pad(secs);
  }

  function init() {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
