import { Link } from 'react-router-dom';

function CtaBanner({ title, text, buttonLabel, buttonLink }) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-banner">
          <h2>{title}</h2>
          <p>{text}</p>
          <Link to={buttonLink} className="btn btn-primary">
            {buttonLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CtaBanner;
