(function () {
  'use strict';

  // News: show the most recent items, with a toggle for the rest
  var newsList = document.getElementById('news-list');
  var newsToggle = document.querySelector('.news-toggle');
  if (newsList && newsToggle) {
    var visibleCount = parseInt(newsList.getAttribute('data-visible-count') || '5', 10);
    var extraItems = Array.prototype.slice.call(newsList.children, visibleCount);
    if (extraItems.length) {
      var setExpanded = function (expanded) {
        extraItems.forEach(function (item) { item.hidden = !expanded; });
        newsToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        newsToggle.textContent = expanded ? 'Show fewer' : 'Show all news (' + newsList.children.length + ')';
      };
      newsToggle.hidden = false;
      newsToggle.addEventListener('click', function () {
        setExpanded(newsToggle.getAttribute('aria-expanded') !== 'true');
      });
      setExpanded(false);
    }
  }
})();
