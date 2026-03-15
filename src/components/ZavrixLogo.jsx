export default function ZavrixLogo({ variant = 'dark', className = '' }) {
  const isDark = variant === 'dark';

  return (
    <a href="#" className={`flex items-center gap-3 ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-9 h-9 flex-shrink-0"
      >
        <rect
          width="40"
          height="40"
          rx="4"
          fill={isDark ? '#0A1628' : '#FFFFFF'}
        />
        <path
          d="M10 12H30L18 28H30"
          stroke={isDark ? '#5A7A9B' : '#5A7A9B'}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="hidden sm:block leading-tight">
        <span
          className={`font-bold text-base tracking-widest uppercase block ${
            isDark ? 'text-navy' : 'text-white'
          }`}
        >
          Zavrix
        </span>
        <span
          className={`text-[10px] tracking-[0.2em] uppercase block -mt-0.5 ${
            isDark ? 'text-steel' : 'text-white/50'
          }`}
        >
          Business Solutions
        </span>
      </div>
    </a>
  );
}
