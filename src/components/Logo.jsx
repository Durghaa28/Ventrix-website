// Ventrix logo: the V symbol image from /public plus the company name as live text.
// The full logo file (public/ventrix-logo.png) is kept for other uses such as the social preview.
// compact = true hides the name (used where space is very small)
function Logo({ compact = false }) {
  return (
    <span className="logo">
      <img className="logo-mark" src="/ventrix-mark.png" alt="Ventrix Technologies logo" height="46" decoding="async" />
      {!compact && (
        <span className="logo-name">
          VENTRIX <strong>TECHNOLOGIES</strong>
        </span>
      )}
    </span>
  );
}

export default Logo;
