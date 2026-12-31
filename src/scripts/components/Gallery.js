import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger.js';
import { ScrollSmoother } from 'gsap/ScrollSmoother.js';

export default class Gallery {
  constructor(element) {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
    this.element = element;

    this.init();
  }

  init() {
    this.mobile();
    this.desktop();
  }

  desktop() {
    if (this.element.classList.contains('js-gallery')) {
      const gallery = this.element.querySelector('.js-inverted');

      const tl = gsap.timeline({
        defaults: {
          ease: 'none',
        },
        scrollTrigger: {
          trigger: this.element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      tl.to(gallery, {
        translateY: '0%',
      }).to(gallery, {
        translateY: '125%',
      });
    }
  }

  mobile() {
    if (this.element.classList.contains('js-gallery-mobile')) {
      const panels = this.element.querySelectorAll('.js-oeuvres');
      const nbPanels = panels.length - 1;
      const buffer = 200;

      gsap.to(panels, {
        xPercent: -100 * nbPanels,
        ease: 'none',
        scrollTrigger: {
          trigger: this.element,
          start: 'top top',
          end: () => '+=' + (this.element.offsetWidth + buffer),
          pin: true,
          scrub: 1,
          normalizeScroll: true,
        },
      });
    }
  }
}
