// Photo carousel: dot buttons + swipe
(function () {
  var carousel = document.getElementById('carousel');
  var track = document.getElementById('track');
  var dotsBox = document.getElementById('dots');
  var count = track.children.length;
  var current = 0;
  var dots = [];

  function show(i) {
    current = (i + count) % count;
    track.style.transform = 'translateX(' + (-current * 100) + '%)';
    dots.forEach(function (d, n) {
      d.setAttribute('aria-current', n === current ? 'true' : 'false');
    });
  }

  for (var i = 0; i < count; i++) {
    (function (n) {
      var b = document.createElement('button');
      b.className = 'dot';
      b.type = 'button';
      b.setAttribute('aria-label', 'Show photo ' + (n + 1));
      b.innerHTML = '<span></span>';
      b.addEventListener('click', function () { show(n); });
      dotsBox.appendChild(b);
      dots.push(b);
    })(i);
  }
  show(0);

  var startX = null;
  carousel.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  carousel.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();

// Cart counter (demo only: no checkout yet)
(function () {
  var total = 0;
  var out = document.getElementById('cart-count');
  document.querySelectorAll('.add').forEach(function (btn) {
    btn.addEventListener('click', function () {
      total += 1;
      out.textContent = total;
    });
  });
})();
