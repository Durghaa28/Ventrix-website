import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import '../styles/hero.css';

function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <svg viewBox="0 0 400 400" className="hero-svg">
        <defs>
          <radialGradient id="orb" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#34d399" stopOpacity="0.9" />
            <stop offset="1" stopColor="#10b981" stopOpacity="0.1" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="150" fill="none" stroke="#10b981" strokeOpacity="0.2" strokeDasharray="4 8" />
        <circle cx="200" cy="200" r="100" fill="none" stroke="#10b981" strokeOpacity="0.3" />
        <g stroke="#10b981" strokeOpacity="0.45">
          <line x1="200" y1="200" x2="200" y2="50" />
          <line x1="200" y1="200" x2="330" y2="125" />
          <line x1="200" y1="200" x2="330" y2="275" />
          <line x1="200" y1="200" x2="200" y2="350" />
          <line x1="200" y1="200" x2="70" y2="275" />
          <line x1="200" y1="200" x2="70" y2="125" />
        </g>
        <circle cx="200" cy="200" r="46" fill="url(#orb)" />
        <circle cx="200" cy="200" r="18" fill="#03150f" stroke="#34d399" strokeWidth="2" />
        <g fill="#0a2a20" stroke="#34d399" strokeWidth="2">
          <circle cx="200" cy="50" r="10" />
          <circle cx="330" cy="125" r="10" />
          <circle cx="330" cy="275" r="10" />
          <circle cx="200" cy="350" r="10" />
          <circle cx="70" cy="275" r="10" />
          <circle cx="70" cy="125" r="10" />
        </g>
      </svg>
      <div className="hero-chip chip-1"><Icon name="cpu" size={16} /> AI Solutions</div>
      <div className="hero-chip chip-2"><Icon name="layers" size={16} /> SaaS Platforms</div>
      <div className="hero-chip chip-3"><Icon name="cloud" size={16} /> Cloud Engineering</div>
    </div>
  );
}

function Hero({ title, subtitle }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-text fade-up">
          <span className="eyebrow">
            <span className="status-dot"></span> AI-focused digital engineering &middot; Hyderabad, India
          </span>
          <h1 id="hero-title" className="hero-title">{title}</h1>
          <p className="hero-subtitle">{subtitle}</p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary">
              Explore Products <Icon name="arrow" size={18} />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Start Your Project
            </Link>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}

export default Hero;
