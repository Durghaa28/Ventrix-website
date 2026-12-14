import { useEffect, useState } from 'react';
import '../styles/loader.css';

const SHOW_MS = 1400; 
const FADE_MS = 400; 

function LoadingScreen({ onFinish }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setLeaving(true), SHOW_MS);
    const doneTimer = setTimeout(onFinish, SHOW_MS + FADE_MS);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onFinish]);

  return (
    <div className={`loader ${leaving ? 'loader-leaving' : ''}`} role="status" aria-label="Loading Ventrix Technologies">
      <div className="loader-content">
        <img className="loader-full-logo" src="/ventrix-logo.png" alt="Ventrix Technologies logo" width="737" height="201" />
        <div className="loader-bar" aria-hidden="true"><span></span></div>
        <p>Initializing Ventrix OS...</p>
      </div>
    </div>
  );
}

export default LoadingScreen;
