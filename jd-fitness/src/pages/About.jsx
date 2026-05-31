import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import '../styles/About.css';
import BackButton from '../components/BackButton';

const milestones = [
  { year: '2007', title: 'The Beginning', desc: 'JD Fitness opened its doors on 1st November 2007 — one of the earliest public gyms in Talegaon Dabhade, founded to make world-class fitness accessible to everyone.' },
  { year: '2010', desc: 'Produced multiple state-level champions, firmly establishing JD Fitness as the premier training ground in the Talegaon area.' , title: 'Champions Emerge'},
  { year: '2013', title: 'Going National', desc: 'Athletes from JD Fitness began representing Maharashtra at national bodybuilding competitions, putting Talegaon on the map.' },
  { year: '2023', title: 'Growing Strong', desc: 'With 500+ members, 3 expert coaches and 12+ programmes, JD Fitness continues to grow — building not just bodies, but lives.' },
];

const stats = [
  { value: '17+', label: 'Years Running' },
  { value: '500+', label: 'Members' },
  { value: '50+', label: 'Championships' },
  { value: '20+', label: 'National Appearances' },
];

export default function About() {
  const parallaxRef = useRef(null);
  const layersRef = useRef([]);
  

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      layersRef.current.forEach((el, i) => {
        if (!el) return;
        const speed = (i + 1) * 0.18;
        el.style.transform = `translateY(${scrollY * speed}px)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Intersection observer for scroll reveals
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); }),
      { threshold: 0.15 }
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="about">
        <BackButton />
      {/* ── Parallax Hero ── */}
      <section className="about__hero" ref={parallaxRef}>

        {/* Parallax layers */}
        <div className="px-layer px-layer--1" ref={el => layersRef.current[0] = el} />
        <div className="px-layer px-layer--2" ref={el => layersRef.current[1] = el} />
        <div className="px-layer px-layer--3" ref={el => layersRef.current[2] = el} />

        <div className="about__hero-content">
          <span className="about__tag">Est. 1 Nov 2007 · Talegaon Dabhade</span>
          <h1 className="about__hero-title">
            Our<br />
            <span className="about__hero-title--outline">Story.</span>
          </h1>
          <p className="about__hero-sub">
            From a single room in Talegaon to producing national champions —
            seventeen years of building strength, confidence, and community.
          </p>
        </div>

        <div className="about__hero-scroll">
          <span>Scroll</span>
          <div className="about__hero-scroll-line" />
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="about__stats reveal">
        {stats.map(({ value, label }) => (
          <div key={label} className="about__stat">
            <span className="about__stat-value">{value}</span>
            <span className="about__stat-label">{label}</span>
          </div>
        ))}
      </section>

      {/* ── Mission ── */}
      <section className="about__mission">
        <div className="about__mission-inner reveal">
          <div className="about__mission-quote">
            <span className="about__quote-mark">"</span>
            We believe that fitness is not just a goal but a way of life
            <span className="about__quote-mark">"</span>
          </div>
        </div>
      </section>

      {/* ── Story body ── */}
      <section className="about__story">
        <div className="about__story-sticky reveal">
          <span className="about__tag">Who We Are</span>
          <h2 className="about__story-heading">Built on<br />Passion.</h2>
        </div>
        <div className="about__story-body">
          <p className="reveal">
            JD Fitness was founded with a single mission — to make world-class fitness
            accessible to everyone in Talegaon Dabhade and to build genuine confidence
            through physical health.
          </p>
          <p className="reveal">
            What started as a neighbourhood gym quickly became one of the most
            renowned fitness clubs in the region, producing champions at district,
            state and national levels.
          </p>
          <p className="reveal">
            Whether you are a beginner taking your first step or an athlete chasing
            a title, JD Fitness is your home. Our top-of-the-line equipment, diverse
            class formats and personalised training plans cater to every fitness level.
          </p>
          <p className="reveal">
            Today JD Fitness stands as a community — a place where beginners and
            champions train side by side, united by one belief: fitness is a way of life.
          </p>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="about__timeline">
        <div className="about__timeline-header reveal">
          <span className="about__tag">Milestones</span>
          <h2 className="about__section-title">Our Journey</h2>
        </div>

        <div className="about__timeline-track">
          {milestones.map((m, i) => (
            <div key={m.year} className={`timeline-item reveal ${i % 2 === 0 ? 'timeline-item--left' : 'timeline-item--right'}`}>
              <div className="timeline-item__year">{m.year}</div>
              <div className="timeline-item__dot" />
              <div className="timeline-item__card">
                <h3 className="timeline-item__title">{m.title}</h3>
                <p className="timeline-item__desc">{m.desc}</p>
              </div>
            </div>
          ))}
          <div className="timeline-line" />
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="about__cta reveal">
        <div className="about__cta-bg" />
        <div className="about__cta-inner">
          <span className="about__tag">Ready?</span>
          <h2 className="about__cta-title">
            Join our community today and start your journey towards a
            happier, healthier you.
          </h2>
          <div className="about__cta-actions">
            <Link to="/trainers" className="btn btn--primary">Meet the Trainers <span>→</span></Link>
            <Link to="/contact"  className="btn btn--ghost">Contact Us</Link>
          </div>
        </div>
      </section>

    </div>
  );
}