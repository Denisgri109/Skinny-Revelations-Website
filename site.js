// Clean addresses (the user, 3 Dec 2026): no .html, no index.html and no #section in the address bar.
// Loaded by every page. It runs only in the visitor's browser and sends nothing anywhere.
(function () {
  // A page opened by an old address (/privacy.html, /index.html) shows its clean one (/privacy, /).
  var path = location.pathname;
  var clean = path.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
  if (clean !== path) history.replaceState(null, '', clean + location.search + location.hash);

  // Moves to a section of this page, with keyboard focus too, as a normal # link would.
  function goTo(target, instant) {
    var html = document.documentElement;
    var smooth = html.style.scrollBehavior;
    if (instant) html.style.scrollBehavior = 'auto';
    target.scrollIntoView();
    html.style.scrollBehavior = smooth;
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }

  // Links to a section of the same page (Games, Studio, the contents lists) scroll there without adding
  // #games, #studio or #section to the address.
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href]');
    if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var url = new URL(link.href, location.href);
    if (!url.hash || url.origin !== location.origin) return;
    var here = location.pathname.replace(/\.html$/, '');
    if (url.pathname.replace(/\.html$/, '') !== here) return;
    var target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!target) return;
    e.preventDefault();
    goTo(target, false);
  });

  // The red email button on the home page (the user, 3 Dec 2026) copies the address instead of opening
  // the mail app, says COPIED for a moment, then shows the address again. Where copying isn't
  // possible, it opens the mail app as a plain email link would.
  var COPIED_FOR = 1600;

  // The older way to copy, for browsers that refuse the clipboard API: select hidden text and copy it.
  function copyBySelecting(text, button) {
    var box = document.createElement('textarea');
    box.value = text;
    box.setAttribute('readonly', '');
    box.style.position = 'fixed';
    box.style.top = '0';
    box.style.opacity = '0';
    document.body.appendChild(box);
    box.select();
    var done = false;
    try { done = document.execCommand('copy'); } catch (err) { done = false; }
    box.remove();
    button.focus({ preventScroll: true });
    return done;
  }

  document.addEventListener('click', function (e) {
    var button = e.target.closest('[data-copy]');
    if (!button || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    var text = button.getAttribute('data-copy');
    var copying = navigator.clipboard && window.isSecureContext
      ? navigator.clipboard.writeText(text)
      : Promise.reject(new Error('no clipboard API'));
    copying.catch(function () {
      if (!copyBySelecting(text, button)) throw new Error('copy refused');
    }).then(function () {
      if (!button.dataset.label) {
        button.dataset.label = button.textContent;
        // Keep its size while the shorter word shows, so nothing around it moves.
        button.style.minWidth = button.offsetWidth + 'px';
        button.style.minHeight = button.offsetHeight + 'px';
      }
      button.textContent = 'COPIED';
      clearTimeout(button.copiedTimer);
      button.copiedTimer = setTimeout(function () {
        button.textContent = button.dataset.label;
        delete button.dataset.label;
        button.style.minWidth = button.style.minHeight = '';
      }, COPIED_FOR);
    }, function () {
      location.href = button.href;
    });
  });

  // A visit with a #section (Games and Studio from another page, or an app opening its own section of
  // the privacy policy) lands on that section, then shows the address without the #.
  // It waits for the fonts too, since they change where the sections fall on a first visit.
  window.addEventListener('load', function () {
    if (!location.hash) return;
    var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    fonts.then(function () {
      var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) goTo(target, true);
      history.replaceState(null, '', location.pathname + location.search);
    });
  });
})();
