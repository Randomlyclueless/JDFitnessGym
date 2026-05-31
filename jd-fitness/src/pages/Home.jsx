import logo from '../assets/logo.png';

import '../styles/Home.css';

import Navbar from '../components/Navbar';

import Testimonials from '../components/Testimonials';

function Home() {

  return (

    <div className="home">

      {/* Noise overlay */}
      <div className="noise" />

      {/* Ambient glow blobs */}
      <div className="glow glow--red" />
      <div className="glow glow--dim" />

      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <main className="hero">

        {/* Left */}
        <div className="hero__left">

          <span className="hero__eyebrow">
            Premium Fitness Training
          </span>

          <h1 className="hero__title">

            <span className="hero__title-line">
              Build
            </span>

            <span className="hero__title-line hero__title-line--accent">
              Strength.
            </span>

            <span className="hero__title-line">
              Build
            </span>

            <span className="hero__title-line hero__title-line--accent">
              Confidence.
            </span>

          </h1>

          <p className="hero__sub">
            Transform your body and mindset with premium fitness training
            and expert guidance tailored to your goals.
          </p>

          <div className="hero__actions">

            <button className="btn btn--primary">
              Start Journey
              <span className="btn__arrow">→</span>
            </button>

            <button className="btn btn--ghost">
              View Programs
            </button>

          </div>

          {/* Stats */}

          <div className="hero__stats">

            {[
              { value: '500+', label: 'Members' },
              { value: '12+', label: 'Programs' },
              { value: '98%', label: 'Satisfaction' },
            ].map(({ value, label }) => (

              <div
                key={label}
                className="stat"
              >

                <span className="stat__value">
                  {value}
                </span>

                <span className="stat__label">
                  {label}
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* Right */}

        <div className="hero__right">

          <div className="logo-frame">

            <div className="logo-frame__ring logo-frame__ring--outer" />

            <div className="logo-frame__ring logo-frame__ring--inner" />

            <img
              src={logo}
              alt="JD Fitness"
              className="logo-frame__img"
            />

          </div>

        </div>

      </main>

      {/* Testimonials */}

      <Testimonials />

    </div>

  );
}

export default Home;