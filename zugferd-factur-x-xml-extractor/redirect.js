(function () {
  var link = document.getElementById('redirect-link');
  var canonical = document.querySelector('link[rel="canonical"]');
  var target = (canonical && canonical.href) || (link && link.href) || '';
  if (target) {
    window.location.replace(target + (window.location.search || '') + (window.location.hash || ''));
  }
})();
