import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Programs.css';
import BackButton from '../components/BackButton';

const programs = [
  {
    id: '01',
    title: "Women's Fitness",
    tag: 'Strength · Tone · Confidence',
    desc: 'A dedicated programme designed for women at every level — focused on building strength, improving posture, and feeling confident in your own skin.',
    features: ['Personalised training plans', 'Strength & toning circuits', 'Nutrition guidance', 'Supportive group environment'],
    accent: 'var(--rose)',
  },
  {
    id: '02',
    title: "Men's Fitness",
    tag: 'Power · Mass · Performance',
    desc: 'From beginners to competitive athletes — our men\'s programme is built around progressive overload, muscle building, and peak physical performance.',
    features: ['Muscle building plans', 'Powerlifting & bodybuilding', 'Athletic conditioning', 'One-on-one coaching'],
    accent: 'var(--red-light)',
  },
  {
    id: '03',
    title: 'Zumba Dance',
    tag: 'Energy · Fun · Cardio',
    desc: 'High-energy dance fitness classes led by certified instructor Mrs. Shwetha — combining Latin rhythms and easy-to-follow moves for a full-body cardio workout.',
    features: ['All fitness levels welcome', 'Full-body cardio burn', 'Stress relief & mood boost', 'Fun group sessions'],
    accent: 'var(--gold)',
  },
];

export default function Programs() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); }),
      { threshold: 0.1 }
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="programs">
        <BackButton />
      <div className="programs__glow programs__glow--1" />
      <div className="programs__glow programs__glow--2" />

      {/* Hero */}
      <section className="programs__hero">
        <div className="programs__hero-inner">
          <span className="programs__tag">What We Offer</span>
          <h1 className="programs__hero-title">
            Find Your<br />
            <span className="programs__hero-title--outline">Programme.</span>
          </h1>
          <p className="programs__hero-sub">
            Every body is different. Every goal is valid. Choose a programme built
            around you — and let our coaches handle the rest.
          </p>
        </div>
        {/* big watermark */}
        <span className="programs__watermark">JD</span>
      </section>

      {/* Cards */}
      <section className="programs__grid">
        {programs.map((p, i) => (
          <div
            key={p.id}
            className="prog-card reveal"
            style={{ '--accent': p.accent, '--delay': `${i * 0.12}s` }}
          >
            <div className="prog-card__top">
              <span className="prog-card__number">{p.id}</span>
              <span className="prog-card__tag">{p.tag}</span>
            </div>

            <h2 className="prog-card__title">{p.title}</h2>
            <p className="prog-card__desc">{p.desc}</p>

            <ul className="prog-card__features">
              {p.features.map(f => (
                <li key={f}>
                  <span className="prog-card__check">✦</span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="prog-card__footer">
              <Link to="/contact" className="prog-card__btn">
                Enquire Now <span>→</span>
              </Link>
            </div>

            <div className="prog-card__glow" />
          </div>
        ))}
      </section>

      {/* CTA strip */}
      <section className="programs__cta reveal">
        <div className="programs__cta-inner">
          <h2 className="programs__cta-title">Not sure which programme is right for you?</h2>
          <p className="programs__cta-sub">Talk to one of our coaches — we'll find the perfect fit together.</p>
          <Link to="/contact" className="btn btn--primary">Talk to a Coach <span>→</span></Link>
        </div>
      </section>

    </div>
  );
}