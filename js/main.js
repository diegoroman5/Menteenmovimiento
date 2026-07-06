/**
 * Mente en Movimiento landing interactions.
 * Product: Pack Mente en Movimiento - $297 MXN
 */

document.addEventListener('DOMContentLoaded', () => {
  const CHECKOUT_URL = 'https://pay.hotmart.com/K106204168X?checkoutMode=10&hotfeature=51';
  const NAVBAR_SCROLL_THRESHOLD = 100;
  const NAVBAR_OFFSET = 80;
  const REDIRECT_DELAY = 300;
  const PRODUCT_EVENT = {
    content_name: 'Pack Mente en Movimiento',
    content_category: 'Ejercicios Cognitivos',
    content_type: 'product',
    value: 297,
    currency: 'MXN',
    num_items: 8
  };

  const trackFB = (event, params) => {
    if (typeof window.fbq === 'function') {
      window.fbq('track', event, params);
    }
  };

  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  const solucionSection = document.querySelector('#solucion');
  let viewContentFired = false;

  if (solucionSection) {
    const viewContentObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !viewContentFired) {
            viewContentFired = true;
            trackFB('ViewContent', PRODUCT_EVENT);
            viewContentObserver.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    viewContentObserver.observe(solucionSection);
  }

  let addToCartFired = false;
  let checkoutInProgress = false;
  const checkoutButtons = document.querySelectorAll('.checkout-cta');

  checkoutButtons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();

      if (checkoutInProgress) return;
      checkoutInProgress = true;
      btn.setAttribute('aria-busy', 'true');

      if (!addToCartFired) {
        addToCartFired = true;
        trackFB('AddToCart', PRODUCT_EVENT);
      }

      trackFB('InitiateCheckout', PRODUCT_EVENT);

      setTimeout(() => {
        window.location.assign(CHECKOUT_URL);
      }, REDIRECT_DELAY);
    });
  });

  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      faqItems.forEach((other) => {
        const otherQuestion = other.querySelector('.faq-question');
        const shouldOpen = other === item && !isOpen;

        other.classList.toggle('active', shouldOpen);
        if (otherQuestion) {
          otherQuestion.setAttribute('aria-expanded', String(shouldOpen));
        }
      });
    });
  });

  const anchorLinks = document.querySelectorAll("a[href^='#']");

  anchorLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();

      const topPosition =
        target.getBoundingClientRect().top + window.pageYOffset - NAVBAR_OFFSET;

      window.scrollTo({
        top: topPosition,
        behavior: 'smooth'
      });
    });
  });

  const navbar = document.querySelector('.navbar');

  if (navbar) {
    const handleNavbarScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > NAVBAR_SCROLL_THRESHOLD);
    };

    handleNavbarScroll();
    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  }

  const counters = document.querySelectorAll('.counter');

  if (counters.length) {
    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      if (Number.isNaN(target)) return;

      const duration = 2000;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - (1 - progress) * (1 - progress);
        const current = Math.floor(eased * target);

        el.textContent = current.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = target.toLocaleString();
        }
      };

      requestAnimationFrame(step);
    };

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  }
});
