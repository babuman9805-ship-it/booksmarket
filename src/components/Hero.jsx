
import { Link } from 'react-router-dom';
import { Play, BookOpen, Star } from 'lucide-react';

import './Hero.css';

function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <span className="hero-label">
          <Star size={15} fill="currentColor" />
          EDITOR'S PICK
        </span>

        <h1>The Silent <span>Forest</span></h1>

        <div className="hero-meta">
          <span>2026</span>
          <span>Fantasy</span>
          <span>4.9 ★</span>
          <span>320 Pages</span>
        </div>

        <p className="hero-description">
          Deep within an ancient forest lies a forgotten world
          of magic, mystery, and secrets waiting to be discovered.
          One journey will change everything.
        </p>

        <div className="hero-buttons">

          <Link to="/explore" className="hero-btn primary-btn">
            <BookOpen size={19} />
            Explore Books
          </Link>

          <Link to="/library" className="hero-btn secondary-btn">
            <Play size={18} />
            My Library
          </Link>

        </div>

      </div>

      <div className="hero-bottom-fade"></div>

    </section>
  );
}

export default Hero;
