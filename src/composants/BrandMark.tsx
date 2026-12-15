/**
 * ============================================================================
 * MONOGRAMME IY
 * Emblème géométrique partagé entre la barre de navigation et le pied de page.
 * ============================================================================
 */

export function BrandMark() {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-150 group-hover:scale-105"
    >
      {/* Écusson chanfreiné */}
      <path d="M8 2H34L38 6V32L32 38H6L2 34V8L8 2Z" fill="#FFD500" />
      {/* Cadre intérieur discret */}
      <path
        d="M9.5 4.5H32.5L35.5 7.5V30.5L30.5 35.5H7.5L4.5 32.5V9.5L9.5 4.5Z"
        stroke="#111111"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />
      {/* Lettre géométrique « I » */}
      <rect x="10.5" y="11.5" width="3.6" height="17" rx="1.2" fill="#111111" />
      {/* Lettre géométrique « Y » */}
      <path
        d="M17.5 11.5L23 20.5V28.5H26.6V20.5L32 11.5H27.9L24.8 17.1L21.7 11.5H17.5Z"
        fill="#111111"
      />
      {/* Point d'accentuation */}
      <circle cx="12.3" cy="9.2" r="1.4" fill="#111111" />
    </svg>
  );
}
