/* ==========================================================================
   Shared JavaScript & jQuery Interactions
   Manoj Vadiraj Y - 10-Page Personal Portfolio, Resume & Bio-data Website

   Separation of responsibilities (no duplicate handlers):
   - Vanilla JavaScript: Mobile navigation toggle, dropdown navigation toggle,
     back-to-top button, printResume / printBiodata functions, copy-to-clipboard,
     smooth anchor scrolling, and dynamic copyright year.
   - jQuery: Active navigation highlighting (including parent dropdown state),
     multi-category project filtering (7 projects), expand/collapse Resume
     sections, and show/hide project details.
   ========================================================================== */

/* --------------------------------------------------------------------------
   PART 1: VANILLA JAVASCRIPT
   -------------------------------------------------------------------------- */
var siteScriptsInitialized = false;

function initSiteScripts() {
  if (siteScriptsInitialized) {
    return;
  }
  siteScriptsInitialized = true;

  initMobileNav();
  initNavDropdown();
  initBackToTop();
  initPrintButtons();
  initCopyButtons();
  initSmoothScroll();
  updateCopyrightYear();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initSiteScripts);
} else {
  initSiteScripts();
}

/**
 * 1. Mobile Navigation Toggle
 * Opens and closes the responsive navigation drawer on viewports <= 960px.
 */
function initMobileNav() {
  var navToggle = document.getElementById('nav-toggle');
  var siteNav = document.getElementById('site-nav');

  if (!navToggle || !siteNav) {
    return;
  }

  navToggle.addEventListener('click', function () {
    var isOpen = siteNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    navToggle.textContent = isOpen ? 'Close' : 'Menu';
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && siteNav.classList.contains('open')) {
      siteNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.textContent = 'Menu';
      navToggle.focus();
    }
  });

  var navLinks = siteNav.querySelectorAll('.nav-link');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (siteNav.classList.contains('open')) {
        siteNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = 'Menu';
      }
    });
  });
}

/**
 * 2. Desktop & Mobile Navigation Dropdown Toggle
 * Keeps the 10-page navigation bar clean and accessible.
 */
function initNavDropdown() {
  var dropdowns = document.querySelectorAll('.nav-dropdown');
  if (!dropdowns.length) {
    return;
  }

  dropdowns.forEach(function (dropdown) {
    var btn = dropdown.querySelector('.nav-dropdown-btn');
    if (!btn) {
      return;
    }

    btn.addEventListener('click', function (event) {
      event.stopPropagation();
      var isOpen = dropdown.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  document.addEventListener('click', function (event) {
    dropdowns.forEach(function (dropdown) {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove('open');
        var btn = dropdown.querySelector('.nav-dropdown-btn');
        if (btn) {
          btn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      dropdowns.forEach(function (dropdown) {
        dropdown.classList.remove('open');
        var btn = dropdown.querySelector('.nav-dropdown-btn');
        if (btn) {
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });
}

/**
 * 3. Back-to-Top Button
 * Shows button after scrolling down 300px and smoothly scrolls back to top.
 */
function initBackToTop() {
  var backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) {
    return;
  }

  window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * 4. Print / Save as PDF Functions (Resume & Bio-data)
 * Invokes the native browser print dialog where users can select "Save as PDF".
 */
function triggerNativePrint() {
  var beforePrintFired = false;
  var handleBeforePrint = function () {
    beforePrintFired = true;
  };

  window.addEventListener('beforeprint', handleBeforePrint);

  try {
    if (typeof window.jQuery !== 'undefined') {
      window.jQuery('.resume-section-body').stop(true, true);
    }
    if (typeof window.focus === 'function') {
      window.focus();
    }
    window.print();
  } finally {
    window.setTimeout(function () {
      window.removeEventListener('beforeprint', handleBeforePrint);
      if (window.self !== window.top && !beforePrintFired) {
        var note = document.querySelector('.document-toolbar .toolbar-note');
        if (note) {
          note.textContent = 'Embedded preview restricts print dialogs. Open this page in a new browser tab or press Ctrl+P / Cmd+P to Print or Save as PDF.';
        }
      }
    }, 150);
  }
}

function printResume() {
  triggerNativePrint();
}

function printBiodata() {
  triggerNativePrint();
}

window.printResume = printResume;
window.printBiodata = printBiodata;

function initPrintButtons() {
  var resumePrintButtons = document.querySelectorAll('.print-resume-btn, #print-resume-btn');
  resumePrintButtons.forEach(function (button) {
    button.addEventListener('click', function (event) {
      event.preventDefault();
      printResume();
    });
  });

  var biodataPrintButtons = document.querySelectorAll('.print-biodata-btn, #print-biodata-btn');
  biodataPrintButtons.forEach(function (button) {
    button.addEventListener('click', function (event) {
      event.preventDefault();
      printBiodata();
    });
  });

  var genericPrintButtons = document.querySelectorAll('.print-btn');
  genericPrintButtons.forEach(function (button) {
    button.addEventListener('click', function (event) {
      event.preventDefault();
      triggerNativePrint();
    });
  });
}

/**
 * 5. Copy-to-Clipboard Functionality (Email & Phone)
 * Uses Clipboard API with a fallback textarea for local file/http testing.
 */
function initCopyButtons() {
  var copyButtons = document.querySelectorAll('.copy-btn');
  copyButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var textToCopy = button.getAttribute('data-copy');
      if (!textToCopy) {
        return;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(function () {
          showCopyFeedback(button);
        }).catch(function () {
          fallbackCopyText(textToCopy, button);
        });
      } else {
        fallbackCopyText(textToCopy, button);
      }
    });
  });
}

function fallbackCopyText(text, button) {
  var tempInput = document.createElement('textarea');
  tempInput.value = text;
  tempInput.setAttribute('readonly', '');
  tempInput.style.position = 'absolute';
  tempInput.style.left = '-9999px';
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand('copy');
    showCopyFeedback(button);
  } catch (err) {
    // Ignore copy error if blocked by browser permissions
  }
  document.body.removeChild(tempInput);
}

function showCopyFeedback(button) {
  var container = button.parentElement;
  if (!container) {
    return;
  }
  var feedback = container.querySelector('.copy-feedback');
  if (!feedback) {
    return;
  }

  if (typeof window.jQuery !== 'undefined') {
    window.jQuery(feedback).stop(true, true).fadeIn(140).delay(1500).fadeOut(220);
  } else {
    feedback.style.display = 'inline';
    setTimeout(function () {
      feedback.style.display = 'none';
    }, 1700);
  }
}

/**
 * 6. Smooth Scrolling for Same-Page Anchors
 */
function initSmoothScroll() {
  var anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      var targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') {
        return;
      }

      var targetElement = document.querySelector(targetId);
      if (targetElement) {
        event.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/**
 * 7. Dynamic Copyright Year
 */
function updateCopyrightYear() {
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* --------------------------------------------------------------------------
   PART 2: JQUERY INTERACTIONS
   -------------------------------------------------------------------------- */
if (typeof window.jQuery !== 'undefined') {
  $(document).ready(function () {
    // 1. Active Navigation State across all 10 pages
    var pathName = window.location.pathname.split('/').pop();
    if (!pathName || pathName === '') {
      pathName = 'index.html';
    }

    $('.nav-link').each(function () {
      var href = $(this).attr('href');
      if (href === pathName) {
        $(this).addClass('active').attr('aria-current', 'page');
        var $parentDropdown = $(this).closest('.nav-dropdown');
        if ($parentDropdown.length) {
          $parentDropdown.find('.nav-dropdown-btn').addClass('active');
        }
      }
    });

    // 2. Project Category Filtering (Home & Projects Pages)
    $('.filter-btn').on('click', function () {
      var selectedFilter = String($(this).data('filter'));
      var visibleCount = 0;

      $('.filter-btn').removeClass('active');
      $(this).addClass('active');

      $('.project-card').each(function () {
        var $card = $(this);
        var categoriesAttr = String($card.data('categories') || $card.data('category') || '');
        var categories = categoriesAttr.split(/\s+/);

        if (selectedFilter === 'all' || categories.indexOf(selectedFilter) !== -1) {
          $card.stop(true, true).fadeIn(180);
          visibleCount++;
        } else {
          $card.stop(true, true).fadeOut(140);
        }
      });

      if ($('#empty-filter-msg').length) {
        if (visibleCount === 0) {
          $('#empty-filter-msg').fadeIn(180);
        } else {
          $('#empty-filter-msg').hide();
        }
      }
    });

    // 3. Show/Hide Additional Project Details (Home & Projects Pages)
    $('.toggle-details-btn').on('click', function () {
      var $button = $(this);
      var $details = $button.closest('.project-card').find('.project-extra');
      var isExpanded = $button.attr('aria-expanded') === 'true';

      $details.slideToggle(180);
      $button.attr('aria-expanded', isExpanded ? 'false' : 'true');
      $button.text(isExpanded ? 'Show Details' : 'Hide Details');
    });

    // 4. Show/Hide Individual Resume Sections (Resume Page)
    $('.section-toggle').on('click', function () {
      var $btn = $(this);
      var $sectionBody = $btn.closest('.resume-section').find('.resume-section-body');
      var isExpanded = $btn.attr('aria-expanded') === 'true';

      $sectionBody.slideToggle(200);
      $btn.attr('aria-expanded', isExpanded ? 'false' : 'true');
      $btn.text(isExpanded ? 'Show' : 'Hide');
    });

    // Expand All / Collapse All Controls (Resume Page)
    $('#expand-all-btn').on('click', function () {
      $('.resume-section-body').slideDown(200);
      $('.section-toggle').attr('aria-expanded', 'true').text('Hide');
    });

    $('#collapse-all-btn').on('click', function () {
      $('.resume-section-body').slideUp(200);
      $('.section-toggle').attr('aria-expanded', 'false').text('Show');
    });
  });
}
