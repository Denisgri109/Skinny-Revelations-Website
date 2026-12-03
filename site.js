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

  // The email buttons (the user, 3 Dec 2026: Say hi in every header, Email us, the red address button on
  // the home page and the support page's Email us) copy the address instead of opening the mail app,
  // say COPIED for a moment, then show their own text again. Where copying isn't possible, they open
  // the mail app as a plain email link would. Each one is marked with data-copy in the page.
  var COPIED_FOR = 1600;

  // Each button holds its own text and COPIED on top of each other, one hidden, so it's always wide
  // enough for both and nothing around it moves when the word changes (style.css, [data-copy]).
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (button) {
    var label = document.createElement('span');
    label.className = 'copy-label';
    while (button.firstChild) label.appendChild(button.firstChild);
    var done = document.createElement('span');
    done.className = 'copy-done';
    done.textContent = 'COPIED';
    button.appendChild(label);
    button.appendChild(done);
  });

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
    var copied = false;
    try { copied = document.execCommand('copy'); } catch (err) { copied = false; }
    box.remove();
    button.focus({ preventScroll: true });
    return copied;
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
      button.classList.add('is-copied');
      clearTimeout(button.copiedTimer);
      button.copiedTimer = setTimeout(function () {
        button.classList.remove('is-copied');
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
