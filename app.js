/**
 * Modern Curtain Scrolling Effect
 * Vanilla JavaScript ES6+ implementation
 * No dependencies required
 */

class CurtainScroll {
  constructor(selector, options = {}) {
    this.container = document.querySelector(selector);
    if (!this.container) {
      console.error(`Container ${selector} not found`);
      return;
    }

    this.options = {
      scrollSpeed: options.scrollSpeed || 400,
      easing: options.easing || 'ease-in-out',
      ...options
    };

    this.sections = Array.from(this.container.querySelectorAll('li'));
    this.currentSection = 0;
    this.isScrolling = false;

    this.init();
  }

  init() {
    this.setupSections();
    this.bindEvents();
    this.handleInitialLoad();
  }

  setupSections() {
    this.sections.forEach((section, index) => {
      section.style.position = 'fixed';
      section.style.top = '0';
      section.style.left = '0';
      section.style.width = '100%';
      section.style.height = '100vh';
      section.style.opacity = index === 0 ? '1' : '0';
      section.style.visibility = index === 0 ? 'visible' : 'hidden';
      section.style.transition = `opacity ${this.options.scrollSpeed}ms ${this.options.easing}, visibility ${this.options.scrollSpeed}ms ${this.options.easing}`;
      section.style.zIndex = this.sections.length - index;
    });
  }

  bindEvents() {
    // Wheel event for mouse scrolling
    this.container.addEventListener('wheel', this.handleWheel.bind(this), { passive: false });

    // Touch events for mobile
    let touchStartY = 0;
    this.container.addEventListener('touchstart', (e) => {
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    this.container.addEventListener('touchend', (e) => {
      const touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY - touchEndY;

      if (Math.abs(diff) > 50) { // Minimum swipe distance
        if (diff > 0) {
          this.goToSection(this.currentSection + 1);
        } else {
          this.goToSection(this.currentSection - 1);
        }
      }
    }, { passive: true });

    // Keyboard navigation
    document.addEventListener('keydown', this.handleKeyboard.bind(this));

    // Handle hash changes for direct navigation
    window.addEventListener('hashchange', this.handleHashChange.bind(this));
  }

  handleWheel(e) {
    if (this.isScrolling) {
      e.preventDefault();
      return;
    }

    e.preventDefault();

    const delta = e.deltaY || e.detail || e.wheelDelta;

    if (delta > 0) {
      this.goToSection(this.currentSection + 1);
    } else {
      this.goToSection(this.currentSection - 1);
    }
  }

  handleKeyboard(e) {
    if (this.isScrolling) return;

    switch(e.key) {
      case 'ArrowDown':
      case 'PageDown':
        e.preventDefault();
        this.goToSection(this.currentSection + 1);
        break;
      case 'ArrowUp':
      case 'PageUp':
        e.preventDefault();
        this.goToSection(this.currentSection - 1);
        break;
      case 'Home':
        e.preventDefault();
        this.goToSection(0);
        break;
      case 'End':
        e.preventDefault();
        this.goToSection(this.sections.length - 1);
        break;
    }
  }

  handleHashChange() {
    const hash = window.location.hash;
    if (hash) {
      const sectionIndex = this.sections.findIndex(section => `#${section.id}` === hash);
      if (sectionIndex !== -1) {
        this.goToSection(sectionIndex, false);
      }
    }
  }

  handleInitialLoad() {
    // Check if there's a hash in the URL
    const hash = window.location.hash;
    if (hash) {
      const sectionIndex = this.sections.findIndex(section => `#${section.id}` === hash);
      if (sectionIndex !== -1) {
        this.currentSection = sectionIndex;
        this.sections.forEach((section, index) => {
          section.style.opacity = index === sectionIndex ? '1' : '0';
          section.style.visibility = index === sectionIndex ? 'visible' : 'hidden';
        });
      }
    }
  }

  goToSection(index, updateHash = true) {
    if (index < 0 || index >= this.sections.length || index === this.currentSection) {
      return;
    }

    this.isScrolling = true;

    const currentEl = this.sections[this.currentSection];
    const nextEl = this.sections[index];

    // Fade out current section
    currentEl.style.opacity = '0';
    currentEl.style.visibility = 'hidden';

    // Fade in next section
    nextEl.style.opacity = '1';
    nextEl.style.visibility = 'visible';

    this.currentSection = index;

    // Update URL hash if enabled
    if (updateHash && nextEl.id) {
      history.pushState(null, null, `#${nextEl.id}`);
    }

    // Handle fade effects for elements with data-fade attribute
    this.handleFadeEffects(nextEl);

    setTimeout(() => {
      this.isScrolling = false;
    }, this.options.scrollSpeed);
  }

  handleFadeEffects(section) {
    const fadeElements = section.querySelectorAll('[data-fade]');
    fadeElements.forEach(el => {
      const fadeDelay = parseInt(el.dataset.fade) || 0;
      el.style.opacity = '0';
      el.style.transition = `opacity ${fadeDelay}ms ease-in-out`;

      setTimeout(() => {
        el.style.opacity = '1';
      }, 100);
    });
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const curtain = new CurtainScroll('.curtains', {
    scrollSpeed: 300
  });

  // Create navigation dots (optional enhancement)
  createNavigationDots(curtain);
});

function createNavigationDots(curtainInstance) {
  const nav = document.createElement('nav');
  nav.className = 'curtain-nav';
  nav.setAttribute('aria-label', 'Page navigation');

  curtainInstance.sections.forEach((section, index) => {
    const dot = document.createElement('button');
    dot.className = 'curtain-nav-dot';
    dot.setAttribute('aria-label', `Go to section ${index + 1}`);
    if (index === 0) dot.classList.add('active');

    dot.addEventListener('click', () => {
      curtainInstance.goToSection(index);
      updateActiveDot(index);
    });

    nav.appendChild(dot);
  });

  document.body.appendChild(nav);

  // Update active dot on section change
  const originalGoToSection = curtainInstance.goToSection.bind(curtainInstance);
  curtainInstance.goToSection = function(index, updateHash) {
    originalGoToSection(index, updateHash);
    updateActiveDot(index);
  };

  function updateActiveDot(index) {
    nav.querySelectorAll('.curtain-nav-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }
}
