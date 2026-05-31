import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Trainers.css';
import BackButton from '../components/BackButton';


import trainer1 from '../assets/trainer1.png';
import trainer2 from '../assets/trainer2.png';
import trainer3 from '../assets/trainer3.png';

const trainers = [
  {
    img: trainer3,
    number: '01',
    name: 'Mr. Jay Arvind Dabhade',
    role: 'Founder & Head Coach',
    bio: 'Owner of JD Fitness, started one of the earliest public gyms in Talegaon Dabhade on 1st November 2007 — promoting health, fitness and confidence through physical excellence.',
    achievements: [
      'MAVAL SHREE — 5 Times (2003–06 & 2010)',
      'PUNE UNIVERSITY CHAMPION — 6 Times',
      'JR MR PUNE 2006',
      'JR MR MAHARASHTRA 2006',
      'JR MR INDIA 2006',
      'ALL INDIA UNIVERSITY GOLD MEDALIST 2006',
      'NANDU MARATHE SHREE 2010',
      'NESS WADIA SHREE 2010',
      'MR PUNE SHREE 2013',
      '50+ Titles at District Level',
      'Represented Maharashtra at Nationals 20+ times',
    ],
  },
  {
    img: trainer2,
    number: '02',
    name: 'Mr. Ganesh Naiknawre',
    role: 'Strength & Bodybuilding Coach',
    bio: 'A decorated national-level athlete and champion bodybuilder who brings elite competitive experience to every client he trains at JD Fitness.',
    achievements: [
      'Maval Shree — 3 Times',
      'Maharashtra Shree Gold Medalist',
      'District Level Champion',
      'National Player — Best Physique',
    ],
  },
  {
    img: trainer1,
    number: '03',
    name: 'Mrs. Shwetha Mallikarjuna',
    role: 'Fitness & Wellness Specialist',
    bio: 'A certified fitness specialist blending Yoga, Aerobics and Zumba to craft dynamic, energising programmes for all fitness levels.',
    achievements: [
      'Fitness Specialist — Yoga | Aerobics | Zumba',
      'Miss Maval 2023',
    ],
  },
];

export default function Trainers() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); }),
      { threshold: 0.12 }
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="trainers">
<BackButton />
      <div className="trainers__glow trainers__glow--1" />
      <div className="trainers__glow trainers__glow--2" />

      {/* Hero */}
      <section className="trainers__hero">
        <span className="trainers__tag">The Team</span>
        <h1 className="trainers__hero-title">
          Meet Your<br />
          <span className="trainers__hero-title--outline">Coaches.</span>
        </h1>
        <p className="trainers__hero-sub">
          Champions who turned their passion into purpose — dedicated to transforming yours.
        </p>
      </section>

      {/* Trainer sections — full width alternating */}
      <section className="trainers__list">
        {trainers.map((t, i) => (
          <div key={t.name} className={`trainer reveal ${i % 2 === 0 ? 'trainer--normal' : 'trainer--reverse'}`}>

            {/* Photo side */}
            <div className="trainer__photo-side">
              <div className="trainer__photo-wrap">
                <img src={t.img} alt={t.name} className="trainer__photo" />
                <div className="trainer__photo-overlay" />
                <span className="trainer__bg-number">{t.number}</span>
              </div>
            </div>

            {/* Content side */}
            <div className="trainer__content">
              <div className="trainer__number-small">{t.number}</div>
              <p className="trainer__role">{t.role}</p>
              <h2 className="trainer__name">{t.name}</h2>
              <p className="trainer__bio">{t.bio}</p>

              <div className="trainer__achievements">
                <p className="trainer__ach-label">Achievements</p>
                <ul className="trainer__ach-list">
                  {t.achievements.map(a => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="trainers__cta reveal">
        <h2 className="trainers__cta-title">Ready to train with the best?</h2>
        <div className="trainers__cta-actions">
          <Link to="/contact" className="btn btn--primary">Get in Touch <span>→</span></Link>
          <Link to="/programs" className="btn btn--ghost">View Programs</Link>
        </div>
      </section>

    </div>
  );
}