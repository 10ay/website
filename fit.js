(function () {
  var site = document.querySelector('.site');
  function fit() {
    var w = document.documentElement.clientWidth;
    site.style.zoom = w < 1280 ? w / 1280 : '';
  }
  fit();
  window.addEventListener('resize', fit);
})();
