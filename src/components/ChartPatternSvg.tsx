import type { ChartPatternId } from '../data/technicalData';

interface ChartPatternSvgProps {
  patternId: ChartPatternId;
}

export function ChartPatternSvg({ patternId }: ChartPatternSvgProps) {
  return (
    <svg
      viewBox="0 0 260 128"
      className="pattern-diagram-svg"
      role="img"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="260" height="128" rx="10" fill="#F8FAFC" />
      {/* Subtle horizontal grid */}
      <line x1="12" y1="32" x2="248" y2="32" stroke="#E2E8F0" strokeWidth="1" />
      <line x1="12" y1="64" x2="248" y2="64" stroke="#E2E8F0" strokeWidth="1" />
      <line x1="12" y1="96" x2="248" y2="96" stroke="#E2E8F0" strokeWidth="1" />

      {patternId === 'double-bottom' && (
        <g>
          <line x1="20" y1="58" x2="240" y2="58" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="56" y1="102" x2="176" y2="102" stroke="#10B981" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M22 24 L68 100 L118 58 L164 100 L204 58 L234 22" fill="none" stroke="#4F46E5" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
          <polygon points="234,22 224,25 231,32" fill="#10B981" />
          <circle cx="68" cy="100" r="3.5" fill="#10B981" />
          <circle cx="164" cy="100" r="3.5" fill="#10B981" />
          <text x="238" y="53" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#64748B">Neckline</text>
        </g>
      )}

      {patternId === 'double-top' && (
        <g>
          <line x1="20" y1="70" x2="240" y2="70" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1="56" y1="26" x2="176" y2="26" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M22 104 L68 28 L118 70 L164 28 L204 70 L234 106" fill="none" stroke="#4F46E5" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
          <polygon points="234,106 231,96 224,103" fill="#EF4444" />
          <circle cx="68" cy="28" r="3.5" fill="#EF4444" />
          <circle cx="164" cy="28" r="3.5" fill="#EF4444" />
          <text x="238" y="82" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#64748B">Neckline</text>
        </g>
      )}

      {patternId === 'head-and-shoulders' && (
        <g>
          <line x1="20" y1="78" x2="240" y2="78" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="5 4" />
          <path d="M20 104 L56 48 L82 78 L124 20 L166 78 L192 48 L216 78 L238 110" fill="none" stroke="#4F46E5" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
          <polygon points="238,110 237,100 229,105" fill="#EF4444" />
          <text x="56" y="40" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748B">LS</text>
          <text x="124" y="14" textAnchor="middle" fontSize="9" fontWeight="800" fill="#DC2626">Head</text>
          <text x="192" y="40" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748B">RS</text>
        </g>
      )}

      {patternId === 'inverse-head-and-shoulders' && (
        <g>
          <line x1="20" y1="50" x2="240" y2="50" stroke="#10B981" strokeWidth="1.5" strokeDasharray="5 4" />
          <path d="M20 24 L56 80 L82 50 L124 108 L166 50 L192 80 L216 50 L238 18" fill="none" stroke="#4F46E5" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
          <polygon points="238,18 229,23 237,28" fill="#10B981" />
          <text x="56" y="94" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748B">LS</text>
          <text x="124" y="121" textAnchor="middle" fontSize="9" fontWeight="800" fill="#059669">Head</text>
          <text x="192" y="94" textAnchor="middle" fontSize="9" fontWeight="700" fill="#64748B">RS</text>
        </g>
      )}

      {patternId === 'ascending-triangle' && (
        <g>
          <line x1="42" y1="42" x2="220" y2="42" stroke="#EF4444" strokeWidth="1.8" strokeDasharray="5 4" />
          <line x1="42" y1="104" x2="206" y2="48" stroke="#10B981" strokeWidth="1.8" strokeDasharray="5 4" />
          <path d="M20 112 L54 42 L84 90 L118 42 L144 70 L176 42 L192 53 L234 18" fill="none" stroke="#4F46E5" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
          <polygon points="234,18 224,20 230,28" fill="#10B981" />
        </g>
      )}

      {patternId === 'descending-triangle' && (
        <g>
          <line x1="42" y1="86" x2="220" y2="86" stroke="#10B981" strokeWidth="1.8" strokeDasharray="5 4" />
          <line x1="42" y1="24" x2="206" y2="80" stroke="#EF4444" strokeWidth="1.8" strokeDasharray="5 4" />
          <path d="M20 16 L54 86 L84 38 L118 86 L144 58 L176 86 L192 75 L234 110" fill="none" stroke="#4F46E5" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
          <polygon points="234,110 230,100 224,108" fill="#EF4444" />
        </g>
      )}

      {patternId === 'symmetrical-triangle' && (
        <g>
          <line x1="44" y1="24" x2="204" y2="62" stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />
          <line x1="44" y1="104" x2="204" y2="66" stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />
          <path d="M20 84 L58 28 L88 94 L120 42 L148 80 L176 54 L196 64 L234 26" fill="none" stroke="#4F46E5" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
          <path d="M196 64 L234 102" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="4 4" />
          <polygon points="234,26 224,28 231,36" fill="#10B981" />
        </g>
      )}

      {patternId === 'bull-flag' && (
        <g>
          <line x1="94" y1="30" x2="188" y2="54" stroke="#10B981" strokeWidth="1.6" strokeDasharray="5 4" />
          <line x1="94" y1="58" x2="188" y2="82" stroke="#10B981" strokeWidth="1.6" strokeDasharray="5 4" />
          <path d="M28 112 L94 34 L114 60 L138 42 L158 72 L180 54 L232 16" fill="none" stroke="#4F46E5" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
          <polygon points="232,16 222,18 228,26" fill="#10B981" />
        </g>
      )}

      {patternId === 'cup-and-handle' && (
        <g>
          <line x1="34" y1="42" x2="236" y2="42" stroke="#10B981" strokeWidth="1.6" strokeDasharray="5 4" />
          <path d="M22 42 C44 114, 146 114, 168 42 C178 68, 198 68, 206 42 L236 18" fill="none" stroke="#4F46E5" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
          <polygon points="236,18 226,20 232,28" fill="#10B981" />
          <text x="96" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748B">Cup</text>
          <text x="188" y="76" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#64748B">Handle</text>
        </g>
      )}

      {patternId === 'falling-wedge' && (
        <g>
          <line x1="36" y1="22" x2="206" y2="76" stroke="#10B981" strokeWidth="1.8" strokeDasharray="5 4" />
          <line x1="36" y1="68" x2="206" y2="96" stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />
          <path d="M22 36 L44 26 L68 72 L102 44 L126 82 L156 60 L178 90 L196 72 L234 22" fill="none" stroke="#4F46E5" strokeWidth="2.8" strokeLinejoin="round" strokeLinecap="round" />
          <polygon points="234,22 224,25 231,32" fill="#10B981" />
        </g>
      )}
    </svg>
  );
}
