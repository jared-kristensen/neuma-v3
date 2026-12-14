/* PROTOTYPE CHROME. Not product. Do not ship.
   Wires the state switcher (the [data-ignore-chrome="true"].hf-switch bar in each file).
   URL params: ?state=<key> picks a state, ?chrome=0 hides the switcher (used for screenshots). */
(function () {
  var root = document.documentElement;
  var q = new URLSearchParams(location.search);
  var buttons = [].slice.call(document.querySelectorAll('[data-set-state]'));
  function set(key) {
    root.setAttribute('data-current-state', key);
    buttons.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-set-state') === key); });
    document.querySelectorAll('[data-autoscroll]').forEach(function (el) { el.scrollTop = el.scrollHeight; });
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-set-state'); set(k);
      history.replaceState(null, '', '?state=' + k);
    });
  });
  if (q.get('chrome') === '0') root.setAttribute('data-chrome', '0');
  set(q.get('state') || 'default');
})();
