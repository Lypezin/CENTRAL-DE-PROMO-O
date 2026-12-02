'use client'

import { useId } from 'react'

interface RankingThemeArtProps {
  variant?: 'card' | 'hero'
  className?: string
}

/**
 * Sculpted metallic gold championship trophy & 3-tier podium artwork
 * for the generic Ranking promotion theme.
 */
export default function RankingThemeArt({ variant = 'card', className = '' }: RankingThemeArtProps) {
  const uid = useId().replace(/:/g, '')
  const goldFace = `${uid}-gold-face`
  const goldBright = `${uid}-gold-bright`
  const goldDark = `${uid}-gold-dark`
  const sheenGrad = `${uid}-sheen-grad`
  const cupMask = `${uid}-cup-mask`
  const auraGrad = `${uid}-aura-grad`
  const podium1 = `${uid}-podium-1`
  const podium2 = `${uid}-podium-2`
  const podium3 = `${uid}-podium-3`
  const fadeMask = `${uid}-fade-mask`
  const fadeGrad = `${uid}-fade-grad`

  const isHero = variant === 'hero'

  return (
    <svg
      viewBox="0 0 280 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`ranking-trophy-svg h-full w-full ${isHero ? 'ranking-trophy-svg-hero' : ''} ${className}`}
    >
      <defs>
        <radialGradient id={auraGrad} cx="50%" cy="40%" r="52%">
          <stop offset="0%" stopColor="#fde68a" stopOpacity="0.32" />
          <stop offset="42%" stopColor="#f59e0b" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={goldFace} x1="95" y1="54" x2="215" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="22%" stopColor="#fde68a" />
          <stop offset="56%" stopColor="#f59e0b" />
          <stop offset="86%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>

        <linearGradient id={goldBright} x1="110" y1="50" x2="178" y2="175" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#fef3c7" />
          <stop offset="75%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>

        <linearGradient id={goldDark} x1="158" y1="62" x2="212" y2="198" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="48%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>

        <linearGradient id={sheenGrad} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity="0" />
          <stop offset="38%" stopColor="#fef3c7" stopOpacity="0.22" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="62%" stopColor="#fef3c7" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#fffbeb" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={podium1} x1="158" y1="212" x2="158" y2="336" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.46" />
          <stop offset="24%" stopColor="#1e3a6e" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#071128" stopOpacity="0.05" />
        </linearGradient>

        <linearGradient id={podium2} x1="94" y1="242" x2="94" y2="336" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.34" />
          <stop offset="28%" stopColor="#162d57" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#071128" stopOpacity="0.04" />
        </linearGradient>

        <linearGradient id={podium3} x1="222" y1="258" x2="222" y2="336" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#d97706" stopOpacity="0.32" />
          <stop offset="28%" stopColor="#14274b" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#071128" stopOpacity="0.04" />
        </linearGradient>

        <linearGradient id={fadeGrad} x1="0" y1="210" x2="0" y2="338" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="72%" stopColor="white" stopOpacity="0.72" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>

        <mask id={fadeMask} maskUnits="userSpaceOnUse" x="0" y="200" width="280" height="140">
          <rect x="0" y="200" width="280" height="140" fill={`url(#${fadeGrad})`} />
        </mask>

        <mask id={cupMask} maskUnits="userSpaceOnUse" x="76" y="48" width="164" height="162">
          <path
            d="M114 62H202L196 112C193 136 178 152 158 156C138 152 123 136 120 112L114 62Z"
            fill="white"
          />
          <rect x="148" y="154" width="20" height="24" rx="3" fill="white" />
          <path d="M126 178H190L198 194H118L126 178Z" fill="white" />
          <rect x="112" y="194" width="92" height="12" rx="3" fill="white" />
        </mask>
      </defs>

      {/* Soft gold arena bloom behind trophy */}
      <circle cx="158" cy="126" r="112" fill={`url(#${auraGrad})`} />

      {/* Concentric rotating championship arena halo */}
      <g className="ranking-halo-ring" style={{ transformOrigin: '158px 124px' }}>
        <circle
          cx="158"
          cy="124"
          r="94"
          stroke="#fbbf24"
          strokeOpacity="0.22"
          strokeWidth="1.2"
          strokeDasharray="6 10"
        />
        <circle
          cx="158"
          cy="124"
          r="76"
          stroke="#fde68a"
          strokeOpacity="0.14"
          strokeWidth="1"
          strokeDasharray="24 14 4 14"
        />
      </g>

      {/* Ascending rank chevrons behind flanks */}
      <g stroke="#fbbf24" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2">
        <path className="ranking-chevron ranking-chevron-1" d="M68 176L78 166L88 176" strokeOpacity="0.45" />
        <path className="ranking-chevron ranking-chevron-2" d="M68 158L78 148L88 158" strokeOpacity="0.32" />
        <path className="ranking-chevron ranking-chevron-3" d="M226 164L236 154L246 164" strokeOpacity="0.4" />
      </g>

      {/* Twinkling 4-point diamond sparks */}
      <g fill="#fef3c7">
        <path className="ranking-spark ranking-spark-1" d="M92 64L94.4 70.6L101 73L94.4 75.4L92 82L89.6 75.4L83 73L89.6 70.6L92 64Z" />
        <path className="ranking-spark ranking-spark-2" d="M232 78L233.8 83.2L239 85L233.8 86.8L232 92L230.2 86.8L225 85L230.2 83.2L232 78Z" />
        <path className="ranking-spark ranking-spark-3" d="M158 26L160 32L166 34L160 36L158 42L156 36L150 34L156 32L158 26Z" />
        <path className="ranking-spark ranking-spark-4" d="M244 134L245.5 138.5L250 140L245.5 141.5L244 146L242.5 141.5L238 140L242.5 138.5L244 134Z" />
        <path className="ranking-spark ranking-spark-5" d="M74 114L75.4 118.2L79.6 119.6L75.4 121L74 125.2L72.6 121L68.4 119.6L72.6 118.2L74 114Z" />
      </g>

      {/* Architectural 3-tier championship podium */}
      <g className="ranking-podium-group" mask={`url(#${fadeMask})`}>
        {/* 2nd place pillar (left) */}
        <g>
          <path d="M62 246H122V338H62V246Z" fill={`url(#${podium2})`} stroke="#cbd5e1" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="62" y1="246.5" x2="122" y2="246.5" stroke="#e2e8f0" strokeOpacity="0.65" strokeWidth="2" />
          <text x="92" y="276" textAnchor="middle" fill="#e2e8f0" fillOpacity="0.52" fontSize="18" fontWeight="900" fontFamily="Inter, Arial, sans-serif">2</text>
        </g>

        {/* 3rd place pillar (right) */}
        <g>
          <path d="M194 262H254V338H194V262Z" fill={`url(#${podium3})`} stroke="#f59e0b" strokeOpacity="0.2" strokeWidth="1" />
          <line x1="194" y1="262.5" x2="254" y2="262.5" stroke="#fbbf24" strokeOpacity="0.55" strokeWidth="2" />
          <text x="224" y="290" textAnchor="middle" fill="#fde68a" fillOpacity="0.46" fontSize="17" fontWeight="900" fontFamily="Inter, Arial, sans-serif">3</text>
        </g>

        {/* 1st place pillar (center, elevated) */}
        <g>
          <path d="M122 218H194V338H122V218Z" fill={`url(#${podium1})`} stroke="#fbbf24" strokeOpacity="0.38" strokeWidth="1.2" />
          <line x1="122" y1="218.5" x2="194" y2="218.5" stroke="#fef3c7" strokeOpacity="0.9" strokeWidth="2.5" />
          <text x="158" y="256" textAnchor="middle" fill="#fef3c7" fillOpacity="0.72" fontSize="24" fontWeight="900" fontFamily="Inter, Arial, sans-serif">1</text>
        </g>
      </g>

      {/* Sculpted 3D metallic championship trophy */}
      <g className="ranking-trophy-group">
        {/* Winged handles */}
        <path
          d="M116 74H95C88 74 84 80 86 88L91 107C95 122 108 131 124 131"
          stroke={`url(#${goldFace})`}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M200 74H221C228 74 232 80 230 88L225 107C221 122 208 131 192 131"
          stroke={`url(#${goldDark})`}
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner handle highlights */}
        <path
          d="M114 78H97C93 78 90 82 91 87L95 104C98 116 108 124 121 125"
          stroke="#fef3c7"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M202 78H219C223 78 226 82 225 87L221 104C218 116 208 124 195 125"
          stroke="#fde68a"
          strokeOpacity="0.32"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Main trophy chalice body */}
        <path
          d="M114 62H202L196 112C193 136 178 152 158 156C138 152 123 136 120 112L114 62Z"
          fill={`url(#${goldFace})`}
          stroke="#fef3c7"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />

        {/* Left lit metallic facet */}
        <path
          d="M114 62H158V156C138 152 123 136 120 112L114 62Z"
          fill={`url(#${goldBright})`}
          fillOpacity="0.46"
        />

        {/* Right shaded metallic facet */}
        <path
          d="M158 62H202L196 112C193 136 178 152 158 156V62Z"
          fill={`url(#${goldDark})`}
          fillOpacity="0.42"
        />

        {/* Top chalice rim */}
        <rect x="110" y="56" width="96" height="9" rx="4.5" fill={`url(#${goldBright})`} stroke="#fffbeb" strokeOpacity="0.65" strokeWidth="1" />

        {/* Center faceted star crest */}
        <path
          d="M158 84L163.2 95.8L176 97.2L166.4 105.8L169.1 118.4L158 111.8L146.9 118.4L149.6 105.8L140 97.2L152.8 95.8L158 84Z"
          fill="#fffbeb"
          fillOpacity="0.92"
          stroke="#b45309"
          strokeOpacity="0.55"
          strokeWidth="1"
        />

        {/* Collar & fluted stem */}
        <rect x="142" y="153" width="32" height="7" rx="3.5" fill={`url(#${goldBright})`} />
        <path d="M149 160H167L171 178H145L149 160Z" fill={`url(#${goldFace})`} />
        <path d="M158 160H167L171 178H158V160Z" fill={`url(#${goldDark})`} fillOpacity="0.45" />

        {/* Tiered championship plinth */}
        <path d="M126 178H190L197 194H119L126 178Z" fill={`url(#${goldFace})`} stroke="#fef3c7" strokeOpacity="0.4" strokeWidth="1" />
        <rect x="112" y="194" width="92" height="12" rx="3" fill="#0d1c3c" stroke="#fbbf24" strokeOpacity="0.72" strokeWidth="1.2" />
        <rect x="133" y="197.5" width="50" height="5" rx="2.5" fill={`url(#${goldBright})`} fillOpacity="0.9" />

        {/* Animated diagonal metallic light sweep across trophy silhouette */}
        <rect
          className="ranking-trophy-sheen"
          x="30"
          y="46"
          width="58"
          height="168"
          transform="skewX(-20)"
          fill={`url(#${sheenGrad})`}
          mask={`url(#${cupMask})`}
        />
      </g>
    </svg>
  )
}
