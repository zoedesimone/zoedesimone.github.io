(function () {
  'use strict';

  var nav = document.querySelector('.nav');
  var navLinks = document.querySelectorAll('.nav-links a');

  // Smooth scroll for anchor links (nav and in-page)
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Optional: set active nav link based on scroll position
  function setActiveSection() {
    var sections = document.querySelectorAll('.section[id]');
    var scrollY = window.scrollY;
    var navHeight = nav ? nav.offsetHeight : 56;

    var current = '';
    sections.forEach(function (section) {
      var top = section.offsetTop - navHeight - 20;
      var height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(function (a) {
      var href = a.getAttribute('href');
      if (href === '#' + current) {
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', setActiveSection);
  setActiveSection();

  // Selected work filters
  var filterBar = document.querySelector('.work-filters');
  if (filterBar) {
    var filterBtns = filterBar.querySelectorAll('.work-filter');
    var workCards = document.querySelectorAll('.work-grid .work-card[data-work-category]');
    var activeFilter = 'all';

    function applyWorkFilter(filter) {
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
  }
})();
