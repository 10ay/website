(function () {
  var site = document.querySelector('.site');
  var main = document.querySelector('main');
  function grow() {
    var bottom = 0;
    for (var i = 0; i < main.children.length; i++) {
      var el = main.children[i];
      bottom = Math.max(bottom, el.offsetTop + el.offsetHeight);
    }
    if (bottom + 40 > main.offsetHeight) main.style.height = (bottom + 40) + 'px';
  }
  function fit() {
    var w = document.documentElement.clientWidth;
    site.style.zoom = w < 1280 ? w / 1280 : '';
  }
  grow();
  fit();
  window.addEventListener('load', grow);
  window.addEventListener('resize', fit);
})();
