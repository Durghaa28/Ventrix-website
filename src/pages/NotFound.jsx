import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { setPageMeta } from '../utils/seo.js';

function NotFound() {
  useEffect(() => {
    setPageMeta('Page not found | Ventrix Technologies', 'The page you are looking for does not exist.');
  }, []);

  return (
    <section className="section not-found">
      <div className="container">
        <h1>404 - Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-primary">Go to homepage</Link>
      </div>
    </section>
  );
}

export default NotFound;
