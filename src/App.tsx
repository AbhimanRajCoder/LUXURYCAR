import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from './components/Navigation';
import { Mail, Phone, Clock, MapPin, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Section data
const sections = [
  { id: 'hero', image: '/hero_garage.jpg', pin: true },
  { id: 'redefining', image: '/car_front.jpg', pin: true },
  { id: 'performance', image: '/car_side_left_01.jpg', pin: true },
  { id: 'craft', image: '/car_side_right_01.jpg', pin: true },
  { id: 'experience', image: '/car_side_left_02.jpg', pin: true },
  { id: 'lifestyle', image: '/car_side_right_02.jpg', pin: true },
  { id: 'innovation', image: '/car_side_left_03.jpg', pin: true },
  { id: 'heritage', image: '/car_side_right_03.jpg', pin: true },
  { id: 'contact', image: '/contact_showroom.jpg', pin: false },
];

function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const heroLoaded = useRef(false);

  // Hero load animation
  useEffect(() => {
    if (heroLoaded.current) return;
    heroLoaded.current = true;

    const ctx = gsap.context(() => {
      // Hero entrance animation (auto-play on load)
      const heroTl = gsap.timeline({ delay: 0.2 });

      heroTl
        .fromTo('.hero-bg', { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'power2.out' })
        .fromTo('.hero-circle', 
          { scale: 0.85, opacity: 0 }, 
          { scale: 1, opacity: 1, duration: 0.7, ease: 'power3.out' }, 
          0.15
        )
        .fromTo('.hero-headline span', 
          { y: 30, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, 
          0.35
        )
        .fromTo('.hero-subtext', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, 
          0.65
        )
        .fromTo('.hero-cta', 
          { y: 20, opacity: 0 }, 
          { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' }, 
          0.75
        );
    }, mainRef);

    return () => ctx.revert();
  }, []);

  // Scroll animations
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Section 1: Hero - EXIT only (entrance handled on load)
      ScrollTrigger.create({
        trigger: '.section-hero',
        start: 'top top',
        end: '+=130%',
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const progress = self.progress;
          if (progress > 0.7) {
            const exitProgress = (progress - 0.7) / 0.3;
            gsap.set('.hero-headline-container', {
              x: -18 * exitProgress + 'vw',
              opacity: 1 - exitProgress * 0.75,
            });
            gsap.set('.hero-circle', {
              scale: 1 + 0.18 * exitProgress,
              opacity: 1 - exitProgress * 0.65,
            });
            gsap.set('.hero-bg', {
              scale: 1 + 0.06 * exitProgress,
              opacity: 1 - exitProgress * 0.4,
            });
          } else {
            gsap.set('.hero-headline-container', { x: 0, opacity: 1 });
            gsap.set('.hero-circle', { scale: 1, opacity: 1 });
            gsap.set('.hero-bg', { scale: 1, opacity: 1 });
          }
        },
        onLeaveBack: () => {
          gsap.set('.hero-headline-container', { x: 0, opacity: 1 });
          gsap.set('.hero-circle', { scale: 1, opacity: 1 });
          gsap.set('.hero-bg', { scale: 1, opacity: 1 });
        },
      });

      // Sections 2-8: Pinned sections with 3-phase animation
      const pinnedSections = [
        { selector: '.section-redefining', textPosition: 'center' },
        { selector: '.section-performance', textPosition: 'left' },
        { selector: '.section-craft', textPosition: 'right' },
        { selector: '.section-experience', textPosition: 'left' },
        { selector: '.section-lifestyle', textPosition: 'right' },
        { selector: '.section-innovation', textPosition: 'left' },
        { selector: '.section-heritage', textPosition: 'right' },
      ];

      pinnedSections.forEach(({ selector, textPosition }) => {
        const sectionEl = document.querySelector(selector);
        if (!sectionEl) return;

        const circle = sectionEl.querySelector('.section-circle');
        const headline = sectionEl.querySelector('.section-headline');
        const body = sectionEl.querySelector('.section-body');
        const cta = sectionEl.querySelector('.section-cta');
        const bg = sectionEl.querySelector('.section-bg');
        const label = sectionEl.querySelector('.section-label');

        const entranceX = textPosition === 'left' ? -18 : textPosition === 'right' ? 18 : 0;
        const entranceY = textPosition === 'center' ? 10 : 0;
        const exitX = textPosition === 'left' ? -10 : textPosition === 'right' ? 10 : 0;
        const exitY = textPosition === 'center' ? -8 : 0;

        ScrollTrigger.create({
          trigger: sectionEl,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => {
            const progress = self.progress;

            // ENTRANCE (0-30%)
            if (progress <= 0.3) {
              const entranceProgress = progress / 0.3;
              const eased = gsap.parseEase('power2.out')(entranceProgress);

              if (circle) {
                gsap.set(circle, {
                  scale: 0.72 + 0.28 * eased,
                  opacity: eased,
                });
              }
              if (headline) {
                gsap.set(headline, {
                  x: entranceX * (1 - eased) + 'vw',
                  y: entranceY * (1 - eased) + 'vh',
                  opacity: eased,
                });
              }
              if (body) {
                gsap.set(body, {
                  y: 18 * (1 - eased),
                  opacity: Math.max(0, (eased - 0.4) / 0.6),
                });
              }
              if (cta) {
                gsap.set(cta, {
                  y: 18 * (1 - Math.max(0, (eased - 0.5) / 0.5)),
                  opacity: Math.max(0, (eased - 0.5) / 0.5),
                });
              }
              if (label) {
                gsap.set(label, {
                  y: 12 * (1 - Math.max(0, (eased - 0.6) / 0.4)),
                  opacity: Math.max(0, (eased - 0.6) / 0.4),
                });
              }
              if (bg) {
                gsap.set(bg, {
                  scale: 1.08 - 0.08 * eased,
                  opacity: 0.6 + 0.4 * eased,
                });
              }
            }
            // SETTLE (30-70%)
            else if (progress <= 0.7) {
              if (circle) gsap.set(circle, { scale: 1, opacity: 1 });
              if (headline) gsap.set(headline, { x: 0, y: 0, opacity: 1 });
              if (body) gsap.set(body, { y: 0, opacity: 1 });
              if (cta) gsap.set(cta, { y: 0, opacity: 1 });
              if (label) gsap.set(label, { y: 0, opacity: 1 });
              if (bg) gsap.set(bg, { scale: 1, opacity: 1 });
            }
            // EXIT (70-100%)
            else {
              const exitProgress = (progress - 0.7) / 0.3;

              if (circle) {
                gsap.set(circle, {
                  scale: 1 + 0.16 * exitProgress,
                  opacity: 1 - exitProgress * 0.65,
                });
              }
              if (headline) {
                gsap.set(headline, {
                  x: exitX * exitProgress + 'vw',
                  y: exitY * exitProgress + 'vh',
                  opacity: 1 - exitProgress * 0.75,
                });
              }
              if (body) {
                gsap.set(body, {
                  opacity: 1 - exitProgress * 0.8,
                });
              }
              if (cta) {
                gsap.set(cta, {
                  opacity: 1 - exitProgress * 0.8,
                });
              }
              if (label) {
                gsap.set(label, {
                  opacity: 1 - exitProgress * 0.8,
                });
              }
              if (bg) {
                gsap.set(bg, {
                  scale: 1 + 0.05 * exitProgress,
                  opacity: 1 - exitProgress * 0.25,
                });
              }
            }
          },
        });
      });

      // Section 9: Contact (flowing section)
      const contactSection = document.querySelector('.section-contact');
      if (contactSection) {
        const contactHeadline = contactSection.querySelector('.contact-headline');
        const contactDetails = contactSection.querySelector('.contact-details');
        const contactForm = contactSection.querySelector('.contact-form');
        const contactCircle = contactSection.querySelector('.contact-circle');

        gsap.fromTo(contactHeadline,
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1,
            scrollTrigger: {
              trigger: contactSection,
              start: 'top 80%',
              end: 'top 55%',
              scrub: 0.5,
            },
          }
        );

        gsap.fromTo(contactDetails,
          { y: 20, opacity: 0 },
          {
            y: 0, opacity: 1,
            scrollTrigger: {
              trigger: contactSection,
              start: 'top 70%',
              end: 'top 50%',
              scrub: 0.5,
            },
          }
        );

        gsap.fromTo(contactForm,
          { x: 80, opacity: 0, scale: 0.98 },
          {
            x: 0, opacity: 1, scale: 1,
            scrollTrigger: {
              trigger: contactSection,
              start: 'top 75%',
              end: 'top 50%',
              scrub: 0.5,
            },
          }
        );

        if (contactCircle) {
          gsap.fromTo(contactCircle,
            { y: 0 },
            {
              y: -40,
              scrollTrigger: {
                trigger: contactSection,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.5,
              },
            }
          );
        }
      }

      // Global snap for pinned sections
      const allTriggers = ScrollTrigger.getAll();
      const pinned = allTriggers.filter(st => st.vars.pin).sort((a, b) => a.start - b.start);
      const maxScroll = ScrollTrigger.maxScroll(window);

      if (maxScroll && pinned.length > 0) {
        const pinnedRanges = pinned.map(st => ({
          start: st.start / maxScroll,
          end: (st.end ?? st.start) / maxScroll,
          center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
        }));

        ScrollTrigger.create({
          snap: {
            snapTo: (value) => {
              const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02);
              if (!inPinned) return value;

              const target = pinnedRanges.reduce((closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
                pinnedRanges[0]?.center ?? 0
              );
              return target;
            },
            duration: { min: 0.15, max: 0.35 },
            delay: 0,
            ease: 'power2.out',
          },
        });
      }
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={mainRef} className="relative bg-luxe-black">
      <Navigation />

      {/* Grain & Vignette overlays */}
      <div className="grain-overlay" />
      <div className="vignette-overlay" />

      {/* Section 1: Hero */}
      <section className="section-hero section-pinned z-10" id="collection">
        <img src={sections[0].image} alt="Luxury car collection" className="hero-bg bg-image gpu-accelerated" />
        <div className="absolute inset-0 bg-luxe-black/40" />

        {/* Circular Portal */}
        <svg className="hero-circle absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[62vw] h-[62vw] max-w-[820px] max-h-[820px] gpu-accelerated" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="98" className="portal-ring" />
        </svg>

        {/* Headline Content */}
        <div className="hero-headline-container absolute left-[8vw] top-1/2 -translate-y-1/2 w-[34vw] min-w-[280px] gpu-accelerated">
          <h1 className="hero-headline font-display font-bold text-white leading-[0.95] tracking-wide"
              style={{ fontSize: 'clamp(36px, 4.5vw, 72px)' }}>
            <span className="block">Drive the</span>
            <span className="block">Extraordinary</span>
            <span className="block">Today</span>
          </h1>
          <p className="hero-subtext mt-6 text-luxe-gray text-base lg:text-lg leading-relaxed">
            A curated collection of luxury, sports, and electric vehicles—delivered to your door.
          </p>
          <div className="hero-cta mt-8 flex items-center gap-6">
            <button className="btn-primary flex items-center gap-2 group">
              Explore the Collection
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
            <a href="#contact" className="text-luxe-ice text-sm hover:underline underline-offset-4">
              Book a test drive
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Redefining Luxury */}
      <section className="section-redefining section-pinned z-20">
        <img src={sections[1].image} alt="Luxury car front" className="section-bg bg-image gpu-accelerated" />
        <div className="absolute inset-0 bg-luxe-black/50" />

        <svg className="section-circle absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[62vw] h-[62vw] max-w-[820px] max-h-[820px] gpu-accelerated" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="98" className="portal-ring" />
        </svg>

        <div className="section-headline absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[44vw] text-center gpu-accelerated">
          <h2 className="font-display font-bold text-white leading-[0.95] tracking-wide"
              style={{ fontSize: 'clamp(32px, 3.8vw, 64px)' }}>
            <span className="block">Redefining</span>
            <span className="block">Luxury</span>
          </h2>
        </div>

        <p className="section-label absolute left-1/2 bottom-[7vh] -translate-x-1/2 font-mono text-xs tracking-[0.18em] text-luxe-gray uppercase">
          LUXE MOTORS COLLECTION
        </p>
      </section>

      {/* Section 3: Performance */}
      <section className="section-performance section-pinned z-30" id="performance">
        <img src={sections[2].image} alt="Sports car" className="section-bg bg-image gpu-accelerated" />
        <div className="absolute inset-0 bg-luxe-black/50" />

        <svg className="section-circle absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[62vw] h-[62vw] max-w-[820px] max-h-[820px] gpu-accelerated" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="98" className="portal-ring" />
        </svg>

        <div className="section-headline absolute left-[8vw] top-1/2 -translate-y-1/2 w-[34vw] min-w-[280px] gpu-accelerated">
          <h2 className="font-display font-bold text-white leading-[0.95] tracking-wide"
              style={{ fontSize: 'clamp(32px, 3.8vw, 64px)' }}>
            <span className="block">Performance</span>
            <span className="block">Unleashed</span>
          </h2>
        </div>

        <p className="section-body absolute left-[8vw] top-[62%] w-[34vw] text-luxe-gray text-base lg:text-lg leading-relaxed gpu-accelerated">
          Twin-turbo precision, adaptive suspension, and a chassis tuned for the open road.
        </p>

        <div className="section-cta absolute left-[8vw] top-[74%] gpu-accelerated">
          <button className="btn-primary flex items-center gap-2 group">
            View Sports Models
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* Section 4: Craft */}
      <section className="section-craft section-pinned z-40">
        <img src={sections[3].image} alt="Luxury car craft" className="section-bg bg-image gpu-accelerated" />
        <div className="absolute inset-0 bg-luxe-black/50" />

        <svg className="section-circle absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[62vw] h-[62vw] max-w-[820px] max-h-[820px] gpu-accelerated" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="98" className="portal-ring" />
        </svg>

        <div className="section-headline absolute right-[8vw] top-1/2 -translate-y-1/2 w-[34vw] min-w-[280px] text-right gpu-accelerated">
          <h2 className="font-display font-bold text-white leading-[0.95] tracking-wide"
              style={{ fontSize: 'clamp(32px, 3.8vw, 64px)' }}>
            <span className="block">Craft in</span>
            <span className="block">Every Curve</span>
          </h2>
        </div>

        <p className="section-body absolute right-[8vw] top-[62%] w-[34vw] text-luxe-gray text-base lg:text-lg leading-relaxed text-right gpu-accelerated">
          Hand-stitched leather, forged alloys, and lighting designed to own the night.
        </p>

        <div className="section-cta absolute right-[8vw] top-[74%] gpu-accelerated">
          <button className="btn-primary flex items-center gap-2 group">
            Explore Interiors
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* Section 5: Experience */}
      <section className="section-experience section-pinned z-50">
        <img src={sections[4].image} alt="Luxury experience" className="section-bg bg-image gpu-accelerated" />
        <div className="absolute inset-0 bg-luxe-black/50" />

        <svg className="section-circle absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[62vw] h-[62vw] max-w-[820px] max-h-[820px] gpu-accelerated" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="98" className="portal-ring" />
        </svg>

        <div className="section-headline absolute left-[8vw] top-1/2 -translate-y-1/2 w-[34vw] min-w-[280px] gpu-accelerated">
          <h2 className="font-display font-bold text-white leading-[0.95] tracking-wide"
              style={{ fontSize: 'clamp(32px, 3.8vw, 64px)' }}>
            <span className="block">The Luxury</span>
            <span className="block">Experience</span>
          </h2>
        </div>

        <p className="section-body absolute left-[8vw] top-[62%] w-[34vw] text-luxe-gray text-base lg:text-lg leading-relaxed gpu-accelerated">
          Concierge sourcing, transparent pricing, and delivery that fits your schedule.
        </p>

        <div className="section-cta absolute left-[8vw] top-[74%] gpu-accelerated">
          <button className="btn-primary flex items-center gap-2 group">
            How It Works
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* Section 6: Lifestyle */}
      <section className="section-lifestyle section-pinned z-[60]">
        <img src={sections[5].image} alt="Lifestyle" className="section-bg bg-image gpu-accelerated" />
        <div className="absolute inset-0 bg-luxe-black/50" />

        <svg className="section-circle absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[62vw] h-[62vw] max-w-[820px] max-h-[820px] gpu-accelerated" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="98" className="portal-ring" />
        </svg>

        <div className="section-headline absolute right-[8vw] top-1/2 -translate-y-1/2 w-[34vw] min-w-[280px] text-right gpu-accelerated">
          <h2 className="font-display font-bold text-white leading-[0.95] tracking-wide"
              style={{ fontSize: 'clamp(32px, 3.8vw, 64px)' }}>
            <span className="block">Drive the</span>
            <span className="block">Lifestyle</span>
          </h2>
        </div>

        <p className="section-body absolute right-[8vw] top-[62%] w-[34vw] text-luxe-gray text-base lg:text-lg leading-relaxed text-right gpu-accelerated">
          From weekend escapes to city arrivals—make every mile a statement.
        </p>

        <div className="section-cta absolute right-[8vw] top-[74%] gpu-accelerated">
          <button className="btn-primary flex items-center gap-2 group">
            Build Your Garage
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* Section 7: Innovation */}
      <section className="section-innovation section-pinned z-[70]" id="technology">
        <img src={sections[6].image} alt="Innovation" className="section-bg bg-image gpu-accelerated" />
        <div className="absolute inset-0 bg-luxe-black/50" />

        <svg className="section-circle absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[62vw] h-[62vw] max-w-[820px] max-h-[820px] gpu-accelerated" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="98" className="portal-ring" />
        </svg>

        <div className="section-headline absolute left-[8vw] top-1/2 -translate-y-1/2 w-[34vw] min-w-[280px] gpu-accelerated">
          <h2 className="font-display font-bold text-white leading-[0.95] tracking-wide"
              style={{ fontSize: 'clamp(32px, 3.8vw, 64px)' }}>
            <span className="block">Innovation</span>
            <span className="block">Meets Design</span>
          </h2>
        </div>

        <p className="section-body absolute left-[8vw] top-[62%] w-[34vw] text-luxe-gray text-base lg:text-lg leading-relaxed gpu-accelerated">
          Electric range without compromise. Intelligent cockpit. Over-the-air evolution.
        </p>

        <div className="section-cta absolute left-[8vw] top-[74%] gpu-accelerated">
          <button className="btn-primary flex items-center gap-2 group">
            Explore Electric
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* Section 8: Heritage */}
      <section className="section-heritage section-pinned z-[80]">
        <img src={sections[7].image} alt="Heritage" className="section-bg bg-image gpu-accelerated" />
        <div className="absolute inset-0 bg-luxe-black/50" />

        <svg className="section-circle absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[62vw] h-[62vw] max-w-[820px] max-h-[820px] gpu-accelerated" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="98" className="portal-ring" />
        </svg>

        <div className="section-headline absolute right-[8vw] top-1/2 -translate-y-1/2 w-[34vw] min-w-[280px] text-right gpu-accelerated">
          <h2 className="font-display font-bold text-white leading-[0.95] tracking-wide"
              style={{ fontSize: 'clamp(32px, 3.8vw, 64px)' }}>
            <span className="block">Heritage of</span>
            <span className="block">Excellence</span>
          </h2>
        </div>

        <p className="section-body absolute right-[8vw] top-[62%] w-[34vw] text-luxe-gray text-base lg:text-lg leading-relaxed text-right gpu-accelerated">
          Decades of engineering legacy, curated for drivers who demand more.
        </p>

        <div className="section-cta absolute right-[8vw] top-[74%] gpu-accelerated">
          <button className="btn-primary flex items-center gap-2 group">
            Meet the Team
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* Section 9: Contact */}
      <section className="section-contact relative z-[90] min-h-screen py-20 lg:py-0" id="contact">
        <img src={sections[8].image} alt="Showroom" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-luxe-black/70" />

        <svg className="contact-circle absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[62vw] h-[62vw] max-w-[820px] max-h-[820px] opacity-35 circle-pulse" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="98" className="portal-ring" />
        </svg>

        <div className="relative z-10 w-full min-h-screen flex items-center px-6 lg:px-0">
          <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Headline & Contact Info */}
            <div>
              <div className="contact-headline">
                <h2 className="font-display font-bold text-white leading-[0.95] tracking-wide"
                    style={{ fontSize: 'clamp(32px, 3.8vw, 64px)' }}>
                  <span className="block">Start Your</span>
                  <span className="block">Journey Today</span>
                </h2>
                <p className="mt-6 text-luxe-gray text-base lg:text-lg leading-relaxed max-w-md">
                  Tell us what you're looking for. We'll handle sourcing, pricing, and delivery.
                </p>
              </div>

              <div className="contact-details mt-10 space-y-5">
                <div className="flex items-center gap-4 text-white/80">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <Mail size={18} className="text-luxe-ice" />
                  </div>
                  <span>hello@luxemotors.com</span>
                </div>
                <div className="flex items-center gap-4 text-white/80">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <Phone size={18} className="text-luxe-ice" />
                  </div>
                  <span>+1 (800) 555-0199</span>
                </div>
                <div className="flex items-center gap-4 text-white/80">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <Clock size={18} className="text-luxe-ice" />
                  </div>
                  <span>Mon–Sat: 9am–7pm</span>
                </div>
                <div className="flex items-center gap-4 text-white/80">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                    <MapPin size={18} className="text-luxe-ice" />
                  </div>
                  <span>123 Circuit Ave, Miami, FL</span>
                </div>
              </div>
            </div>

            {/* Right: Form */}
            <div className="contact-form bg-luxe-black/55 border border-white/10 rounded-2xl p-6 lg:p-8 backdrop-blur-sm">
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-sm text-luxe-gray mb-2">Name</label>
                  <input type="text" placeholder="Your name" className="form-input" />
                </div>
                <div>
                  <label className="block text-sm text-luxe-gray mb-2">Email</label>
                  <input type="email" placeholder="your@email.com" className="form-input" />
                </div>
                <div>
                  <label className="block text-sm text-luxe-gray mb-2">Phone</label>
                  <input type="tel" placeholder="+1 (555) 000-0000" className="form-input" />
                </div>
                <div>
                  <label className="block text-sm text-luxe-gray mb-2">Interest</label>
                  <select className="form-input">
                    <option value="">Select a category</option>
                    <option value="sports">Sports Cars</option>
                    <option value="luxury">Luxury Sedans</option>
                    <option value="electric">Electric Vehicles</option>
                    <option value="suv">Luxury SUVs</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-luxe-gray mb-2">Message</label>
                  <textarea placeholder="Tell us what you're looking for..." rows={4} className="form-input resize-none" />
                </div>
                <button type="submit" className="w-full btn-primary justify-center pulse-glow">
                  Request a Consultation
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-[90] bg-luxe-black border-t border-white/5 py-10 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="font-display font-bold text-lg text-white tracking-wide">
            LUXE MOTORS
          </div>
          <div className="flex items-center gap-8 text-sm text-luxe-gray">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
          <p className="text-sm text-luxe-gray">
            © 2026 LUXE MOTORS. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
