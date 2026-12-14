import { useId } from 'react';

function ProductVisual({ type, name }) {
  const gradientId = useId(); 
  return (
    <svg className="product-visual" viewBox="0 0 320 180" role="img" aria-label={`${name} illustration`}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0f1f1a" />
          <stop offset="1" stopColor="#0a0f0e" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill={`url(#${gradientId})`} />
      <circle cx="270" cy="30" r="60" fill="#10b981" opacity="0.08" />

      {type === 'hub' && (
        <g>
          <rect x="40" y="30" width="240" height="120" rx="12" fill="#111816" stroke="#10b981" strokeOpacity="0.35" />
          <rect x="40" y="30" width="240" height="22" rx="12" fill="#10b981" opacity="0.12" />
          <circle cx="56" cy="41" r="3" fill="#34d399" />
          <circle cx="68" cy="41" r="3" fill="#34d399" opacity="0.6" />
          <rect x="58" y="68" width="50" height="62" rx="6" fill="#10b981" opacity="0.12" />
          <rect x="66" y="108" width="8" height="14" rx="2" fill="#34d399" />
          <rect x="80" y="94" width="8" height="28" rx="2" fill="#34d399" />
          <rect x="94" y="80" width="8" height="42" rx="2" fill="#10b981" />
          <rect x="122" y="68" width="140" height="12" rx="6" fill="#ffffff" opacity="0.1" />
          <rect x="122" y="90" width="100" height="12" rx="6" fill="#ffffff" opacity="0.07" />
          <rect x="122" y="112" width="120" height="12" rx="6" fill="#ffffff" opacity="0.07" />
        </g>
      )}

      {type === 'cars' && (
        <g>
          <line x1="20" y1="150" x2="300" y2="150" stroke="#10b981" strokeOpacity="0.3" strokeDasharray="10 8" />
          <path d="M60 128 L78 98 Q88 84 108 84 L196 84 Q220 86 234 106 L262 112 Q276 116 276 130 L276 138 L60 138 Z" fill="#111816" stroke="#10b981" strokeWidth="2" />
          <path d="M92 100 L104 92 L150 92 L150 112 L86 112 Z" fill="#10b981" opacity="0.25" />
          <path d="M158 92 L196 92 Q210 94 220 110 L158 112 Z" fill="#10b981" opacity="0.25" />
          <circle cx="104" cy="140" r="17" fill="#07090a" stroke="#34d399" strokeWidth="3" />
          <circle cx="232" cy="140" r="17" fill="#07090a" stroke="#34d399" strokeWidth="3" />
          <circle cx="104" cy="140" r="5" fill="#34d399" />
          <circle cx="232" cy="140" r="5" fill="#34d399" />
        </g>
      )}

      {type === 'hire' && (
        <g>
          <rect x="50" y="34" width="150" height="112" rx="12" fill="#111816" stroke="#10b981" strokeOpacity="0.35" />
          <circle cx="86" cy="68" r="14" fill="#10b981" opacity="0.3" />
          <rect x="108" y="58" width="70" height="8" rx="4" fill="#ffffff" opacity="0.15" />
          <rect x="108" y="74" width="46" height="8" rx="4" fill="#ffffff" opacity="0.08" />
          <rect x="68" y="100" width="114" height="8" rx="4" fill="#ffffff" opacity="0.08" />
          <rect x="68" y="118" width="84" height="8" rx="4" fill="#ffffff" opacity="0.08" />
          <circle cx="226" cy="92" r="34" fill="#0a0f0e" stroke="#34d399" strokeWidth="4" />
          <line x1="250" y1="116" x2="276" y2="142" stroke="#34d399" strokeWidth="6" strokeLinecap="round" />
          <polyline points="212 92 223 103 242 80" fill="none" stroke="#10b981" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}

      {type === 'whatsapp' && (
        <g>
          <path d="M52 42 H190 a12 12 0 0 1 12 12 V88 a12 12 0 0 1 -12 12 H92 L68 118 V100 H52 a12 12 0 0 1 -12 -12 V54 a12 12 0 0 1 12 -12 z" fill="#111816" stroke="#10b981" strokeOpacity="0.4" />
          <rect x="58" y="58" width="110" height="8" rx="4" fill="#ffffff" opacity="0.15" />
          <rect x="58" y="74" width="76" height="8" rx="4" fill="#ffffff" opacity="0.08" />
          <path d="M268 84 H130 a12 12 0 0 0 -12 12 V128 a12 12 0 0 0 12 12 H228 L252 158 V140 H268 a12 12 0 0 0 12 -12 V96 a12 12 0 0 0 -12 -12 z" fill="#10b981" opacity="0.9" />
          <rect x="140" y="100" width="100" height="8" rx="4" fill="#07090a" opacity="0.5" />
          <rect x="140" y="116" width="68" height="8" rx="4" fill="#07090a" opacity="0.35" />
        </g>
      )}

      {!['hub', 'cars', 'hire', 'whatsapp'].includes(type) && (
        <g stroke="#10b981" strokeWidth="2" fill="#111816">
          <polygon points="160,36 206,62 206,114 160,140 114,114 114,62" />
          <polygon points="160,62 184,76 184,100 160,114 136,100 136,76" fill="#10b981" fillOpacity="0.2" />
        </g>
      )}
    </svg>
  );
}

export default ProductVisual;
