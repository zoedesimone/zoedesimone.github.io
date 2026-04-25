(function () {
  'use strict';

  // Selected work filters
  var filterBar = document.querySelector('.work-filters');
  if (filterBar) {
    var workGrid = document.querySelector('.work-grid');
    var filterBtns = filterBar.querySelectorAll('.work-filter');
    var workCards = document.querySelectorAll('.work-grid .work-card[data-work-category]');
    var activeFilter = 'all';

    function getCardYear(card) {
      var explicitYear = parseInt(card.getAttribute('data-work-year') || '0', 10);
      if (!isNaN(explicitYear) && explicitYear > 0) return explicitYear;
      var venue = card.querySelector('.work-card-venue');
      if (!venue) return 0;
      var match = venue.textContent.match(/\b(19|20)\d{2}\b/);
      return match ? parseInt(match[0], 10) : 0;
    }

    function sortWorkCardsByYearDesc() {
      if (!workGrid) return;
      var cards = Array.prototype.slice.call(workCards);
      cards.sort(function (a, b) {
        return getCardYear(b) - getCardYear(a);
      });
      cards.forEach(function (card) {
        workGrid.appendChild(card);
      });
    }

    function applyWorkFilter(filter) {
      // Always keep cards ordered newest-to-oldest before filtering.
      sortWorkCardsByYearDesc();
      activeFilter = filter;
      filterBtns.forEach(function (btn) {
        btn.classList.toggle('is-active', btn.getAttribute('data-work-filter') === filter);
      });
      workCards.forEach(function (card) {
        if (filter === 'all') {
          card.classList.remove('is-hidden-by-filter');
        } else {
          var categories = (card.getAttribute('data-work-category') || '').split(/\s+/);
          var match = categories.indexOf(filter) !== -1;
          card.classList.toggle('is-hidden-by-filter', !match);
        }
      });
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyWorkFilter(this.getAttribute('data-work-filter'));
      });
    });

    // Keep all cards ordered newest-to-oldest by project year.
    sortWorkCardsByYearDesc();

    // Ensure newly added cards are visible on first load.
    applyWorkFilter(activeFilter);
  }
})();
