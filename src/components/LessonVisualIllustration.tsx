import type { LessonVisualType } from '../data/learningData';
import type { Locale } from '../i18n/LocaleContext';

interface LessonVisualIllustrationProps {
  type: LessonVisualType;
  locale: Locale;
}

export function LessonVisualIllustration({ type, locale }: LessonVisualIllustrationProps) {
  const en = locale === 'en';

  return (
    <div id={`lesson-visual-${type}`} className="lesson-visual-stage" aria-hidden="true">
      {type === 'ownership-cafe' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" rx="14" fill="#EEF2FF" />
          {/* Coffee shop building */}
          <rect x="34" y="54" width="110" height="86" rx="10" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.5" />
          <path d="M26 58L44 34H134L152 58H26Z" fill="#4F46E5" />
          <rect x="52" y="76" width="30" height="28" rx="4" fill="#C7D2FE" />
          <rect x="96" y="76" width="32" height="64" rx="4" fill="#10B981" />
          <text x="89" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
            {en ? 'COFFEE CO.' : 'WARUNG KOPI'}
          </text>
          {/* Animated ownership flow */}
          <path d="M154 96H212" stroke="#4F46E5" strokeWidth="2.5" strokeDasharray="5 5" className="svg-dash-flow" />
          <polygon points="212,91 222,96 212,101" fill="#4F46E5" />
          {/* Ownership pie + dividend coin */}
          <g className="svg-float-gentle">
            <rect x="228" y="34" width="104" height="112" rx="12" fill="#FFFFFF" stroke="#A7F3D0" strokeWidth="2" />
            <circle cx="280" cy="76" r="24" fill="#ECFDF5" stroke="#10B981" strokeWidth="3" />
            <path d="M280 76L280 52A24 24 0 0 1 301 64Z" fill="#4F46E5" />
            <text x="280" y="120" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">
              {en ? '5% Stake' : '5% Porsi Anda'}
            </text>
            <text x="280" y="135" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="700">
              {en ? '+ Annual Dividend' : '+ Bagi Hasil Laba'}
            </text>
          </g>
        </svg>
      )}

      {type === 'orderbook-market' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" rx="14" fill="#F8FAFC" />
          {/* Left Bid */}
          <rect x="22" y="24" width="144" height="132" rx="10" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.5" />
          <text x="94" y="46" textAnchor="middle" fill="#059669" fontSize="11.5" fontWeight="800">
            {en ? 'BID (Buyers)' : 'BID (Pembeli)'}
          </text>
          <rect x="36" y="60" width="116" height="22" rx="5" fill="#10B981" className="svg-pulse-soft" />
          <text x="94" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">Rp 19.800</text>
          <rect x="36" y="90" width="96" height="20" rx="5" fill="#6EE7B7" />
          <text x="84" y="104" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">Rp 19.700</text>
          <text x="94" y="140" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="700">
            ← HAKI ({en ? 'Sell Fast' : 'Jual Cepat'})
          </text>
          {/* Right Ask */}
          <rect x="194" y="24" width="144" height="132" rx="10" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1.5" />
          <text x="266" y="46" textAnchor="middle" fill="#DC2626" fontSize="11.5" fontWeight="800">
            {en ? 'ASK (Sellers)' : 'ASK (Penjual)'}
          </text>
          <rect x="208" y="60" width="116" height="22" rx="5" fill="#EF4444" className="svg-pulse-soft" />
          <text x="266" y="75" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">Rp 20.000</text>
          <rect x="208" y="90" width="96" height="20" rx="5" fill="#FCA5A5" />
          <text x="256" y="104" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="700">Rp 20.100</text>
          <text x="266" y="140" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="700">
            HAKA ({en ? 'Buy Fast' : 'Beli Cepat'}) →
          </text>
        </svg>
      )}

      {type === 'idx-basket' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" rx="14" fill="#EEF2FF" />
          {/* IHSG big ring */}
          <rect x="24" y="26" width="150" height="128" rx="12" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="2" />
          <text x="99" y="52" textAnchor="middle" fill="#4F46E5" fontSize="13" fontWeight="800">IHSG / IDX</text>
          <text x="99" y="72" textAnchor="middle" fill="#64748B" fontSize="10.5">
            {en ? '900+ Listed Companies' : '900+ Emiten di BEI'}
          </text>
          <g className="svg-float-gentle">
            <rect x="44" y="90" width="110" height="44" rx="8" fill="#EEF2FF" />
            <text x="99" y="110" textAnchor="middle" fill="#312E81" fontSize="10.5" fontWeight="700">
              {en ? 'Overall Market' : 'Rapor Seluruh Pasar'}
            </text>
            <text x="99" y="125" textAnchor="middle" fill="#4F46E5" fontSize="10">
              {en ? 'Average Score' : 'Rata-Rata Bursa'}
            </text>
          </g>
          {/* LQ45 Blue Chip highlight */}
          <rect x="192" y="26" width="144" height="128" rx="12" fill="#0F172A" />
          <text x="264" y="52" textAnchor="middle" fill="#6EE7B7" fontSize="13" fontWeight="800">LQ45 · IDX30</text>
          <text x="264" y="72" textAnchor="middle" fill="#CBD5E1" fontSize="10.5">
            {en ? 'Blue Chip Honor Roll' : 'Kelas Unggulan'}
          </text>
          <rect x="210" y="88" width="108" height="20" rx="5" fill="#10B981" className="svg-pulse-soft" />
          <text x="264" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
            {en ? 'High Liquidity' : 'Likuid & Ramai'}
          </text>
          <rect x="210" y="116" width="108" height="20" rx="5" fill="#4F46E5" />
          <text x="264" y="130" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
            {en ? 'Beginner Friendly' : 'Aman utk Pemula'}
          </text>
        </svg>
      )}

      {type === 'financial-health' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" rx="14" fill="#F8FAFC" />
          {[
            { x: 24, title: en ? 'Income' : 'Laba Rugi', sub: en ? 'Profit?' : 'Untung?', h: 66, color: '#4F46E5' },
            { x: 132, title: en ? 'Balance' : 'Neraca', sub: en ? 'Assets/Debt' : 'Harta/Utang', h: 54, color: '#0EA5E9' },
            { x: 240, title: en ? 'Cash Flow' : 'Arus Kas', sub: en ? 'Real Cash!' : 'Uang Nyata!', h: 74, color: '#10B981' },
          ].map((bar) => (
            <g key={bar.title}>
              <rect x={bar.x} y="22" width="96" height="136" rx="10" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
              <text x={bar.x + 48} y="44" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">
                {bar.title}
              </text>
              <text x={bar.x + 48} y="59" textAnchor="middle" fill="#64748B" fontSize="9.5">
                {bar.sub}
              </text>
              <rect
                x={bar.x + 28}
                y={144 - bar.h}
                width="40"
                height={bar.h}
                rx="6"
                fill={bar.color}
                className="svg-bar-grow"
              />
            </g>
          ))}
        </svg>
      )}

      {type === 'valuation-scale' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" rx="14" fill="#EEF2FF" />
          {/* Kost A */}
          <rect x="24" y="26" width="144" height="128" rx="12" fill="#FFFFFF" stroke="#10B981" strokeWidth="2.5" />
          <text x="96" y="48" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="800">
            {en ? 'Property A (PER 10x)' : 'Kost A (PER 10x)'}
          </text>
          <text x="96" y="72" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">Rp 1 Miliar</text>
          <text x="96" y="90" textAnchor="middle" fill="#64748B" fontSize="10">
            {en ? 'Profit Rp 100M / yr' : 'Laba Rp 100jt / thn'}
          </text>
          <rect x="40" y="108" width="112" height="28" rx="7" fill="#ECFDF5" className="svg-pulse-soft" />
          <text x="96" y="126" textAnchor="middle" fill="#059669" fontSize="10.5" fontWeight="800">
            {en ? '✓ Payback 10 yrs' : '✓ Balik Modal 10 thn'}
          </text>
          {/* Kost B */}
          <rect x="192" y="26" width="144" height="128" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="264" y="48" textAnchor="middle" fill="#DC2626" fontSize="12" fontWeight="800">
            {en ? 'Property B (PER 50x)' : 'Kost B (PER 50x)'}
          </text>
          <text x="264" y="72" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="700">Rp 500 Juta</text>
          <text x="264" y="90" textAnchor="middle" fill="#64748B" fontSize="10">
            {en ? 'Profit Rp 10M / yr' : 'Laba Rp 10jt / thn'}
          </text>
          <rect x="208" y="108" width="112" height="28" rx="7" fill="#FEF2F2" />
          <text x="264" y="126" textAnchor="middle" fill="#DC2626" fontSize="10.5" fontWeight="700">
            {en ? 'Payback 50 yrs' : 'Balik Modal 50 thn'}
          </text>
        </svg>
      )}

      {type === 'safety-discount' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" rx="14" fill="#ECFDF5" />
          <line x1="36" y1="42" x2="324" y2="42" stroke="#4F46E5" strokeWidth="2" strokeDasharray="6 4" />
          <text x="320" y="34" textAnchor="end" fill="#4F46E5" fontSize="11" fontWeight="800">
            {en ? 'Fair Value Rp 5,000' : 'Nilai Wajar Rp 5.000'}
          </text>
          {/* Safety cushion band */}
          <rect x="36" y="42" width="288" height="62" fill="rgba(16, 185, 129, 0.22)" className="svg-pulse-soft" />
          <text x="180" y="77" textAnchor="middle" fill="#065F46" fontSize="13" fontWeight="800">
            {en ? '30% MARGIN OF SAFETY CUSHION' : 'BANTALAN DISKON 30% (MARGIN OF SAFETY)'}
          </text>
          <line x1="36" y1="104" x2="324" y2="104" stroke="#059669" strokeWidth="3" />
          <text x="320" y="126" textAnchor="end" fill="#059669" fontSize="12" fontWeight="800">
            {en ? 'Buy Zone Rp 3,500' : 'Area Beli Aman Rp 3.500'}
          </text>
          <text x="36" y="156" fill="#334155" fontSize="10.5" fontWeight="600">
            {en ? 'Like a 10-ton bridge safely carrying a 6-ton truck' : 'Seperti jembatan 10 ton yang dilewati truk 6 ton'}
          </text>
        </svg>
      )}

      {type === 'trend-stairs' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" rx="14" fill="#F8FAFC" />
          <path
            d="M30 142 L95 104 L125 118 L195 72 L228 88 L312 34"
            fill="none"
            stroke="#4F46E5"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="svg-line-draw"
          />
          <circle cx="95" cy="104" r="5" fill="#10B981" />
          <circle cx="195" cy="72" r="5" fill="#10B981" />
          <circle cx="312" cy="34" r="6" fill="#10B981" className="svg-pulse-soft" />
          <text x="95" y="92" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="700">HH</text>
          <text x="195" y="60" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="700">Higher High</text>
          <text x="125" y="136" textAnchor="middle" fill="#4F46E5" fontSize="10" fontWeight="700">HL</text>
          <text x="228" y="106" textAnchor="middle" fill="#4F46E5" fontSize="10" fontWeight="700">Higher Low</text>
          <text x="180" y="164" textAnchor="middle" fill="#334155" fontSize="11" fontWeight="700">
            {en ? 'Uptrend = Climbing Stairs Step by Step' : 'Tren Naik = Mendaki Anak Tangga Bertahap'}
          </text>
        </svg>
      )}

      {type === 'support-bounce' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" rx="14" fill="#F8FAFC" />
          <line x1="28" y1="54" x2="332" y2="54" stroke="#EF4444" strokeWidth="2" strokeDasharray="6 4" />
          <text x="328" y="45" textAnchor="end" fill="#DC2626" fontSize="10.5" fontWeight="800">
            {en ? 'Ceiling (Resistance)' : 'Langit-Langit (Resistance)'}
          </text>
          <line x1="28" y1="138" x2="332" y2="138" stroke="#10B981" strokeWidth="2.5" strokeDasharray="6 4" />
          <text x="328" y="156" textAnchor="end" fill="#059669" fontSize="10.5" fontWeight="800">
            {en ? 'Floor (Support)' : 'Lantai (Support)'}
          </text>
          <path
            d="M36 96 L88 136 L146 58 L206 136 L262 54 L314 24"
            fill="none"
            stroke="#4F46E5"
            strokeWidth="3"
            strokeLinejoin="round"
            className="svg-line-draw"
          />
          <circle cx="314" cy="24" r="6" fill="#10B981" className="svg-pulse-soft" />
          <text x="276" y="28" fill="#059669" fontSize="10.5" fontWeight="800">BREAKOUT!</text>
        </svg>
      )}

      {type === 'indicator-gauge' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" rx="14" fill="#EEF2FF" />
          {/* RSI gauge */}
          <path d="M80 130 A100 100 0 0 1 280 130" fill="none" stroke="#E2E8F0" strokeWidth="18" strokeLinecap="round" />
          <path d="M80 130 A100 100 0 0 1 132 48" fill="none" stroke="#10B981" strokeWidth="18" strokeLinecap="round" />
          <path d="M228 48 A100 100 0 0 1 280 130" fill="none" stroke="#EF4444" strokeWidth="18" strokeLinecap="round" />
          <g className="svg-float-gentle">
            <line x1="180" y1="130" x2="225" y2="74" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
            <circle cx="180" cy="130" r="8" fill="#4F46E5" />
          </g>
          <text x="78" y="154" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="800">
            RSI &lt; 30 ({en ? 'Cold' : 'Dingin'})
          </text>
          <text x="180" y="154" textAnchor="middle" fill="#4F46E5" fontSize="10.5" fontWeight="800">
            RSI 50 ({en ? 'Healthy' : 'Sehat'})
          </text>
          <text x="282" y="154" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="800">
            RSI &gt; 70 ({en ? 'Hot' : 'Panas'})
          </text>
        </svg>
      )}

      {type === 'position-shield' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" rx="14" fill="#F8FAFC" />
          <rect x="30" y="34" width="300" height="64" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="38" y="42" width="46" height="48" rx="8" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.5" className="svg-pulse-soft" />
          <text x="61" y="70" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="800">2%</text>
          <rect x="92" y="42" width="230" height="48" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
          <text x="207" y="70" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="800">
            {en ? '98% Core Capital Stays Safe!' : '98% Modal Inti Tetap Aman!'}
          </text>
          <text x="180" y="130" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="700">
            {en ? 'Max 1%–2% Risk Per Trade Rule' : 'Aturan Maksimal Risiko 1%–2% per Transaksi'}
          </text>
          <text x="180" y="148" textAnchor="middle" fill="#64748B" fontSize="10.5">
            {en ? 'One wrong trade can never sink your ship' : 'Satu keputusan keliru tidak pernah menenggelamkan portofolio'}
          </text>
        </svg>
      )}

      {type === 'dca-calendar' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" rx="14" fill="#EEF2FF" />
          {[
            { x: 24, label: en ? 'Banking' : 'Perbankan', color: '#4F46E5' },
            { x: 108, label: en ? 'Consumer' : 'Konsumsi', color: '#10B981' },
            { x: 192, label: en ? 'Telco' : 'Telko', color: '#0EA5E9' },
            { x: 276, label: en ? 'Energy' : 'Energi', color: '#F59E0B' },
          ].map((basket) => (
            <g key={basket.label} className="svg-float-gentle">
              <rect x={basket.x} y="34" width="70" height="84" rx="12" fill="#FFFFFF" stroke={basket.color} strokeWidth="2" />
              <circle cx={basket.x + 35} cy="66" r="16" fill={basket.color} opacity="0.18" />
              <circle cx={basket.x + 35} cy="66" r="8" fill={basket.color} />
              <text x={basket.x + 35} y="102" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="700">
                {basket.label}
              </text>
            </g>
          ))}
          <text x="180" y="148" textAnchor="middle" fill="#312E81" fontSize="11.5" fontWeight="700">
            {en ? '4 Baskets + Fixed Monthly DCA = Calm Portfolio' : '4 Keranjang Sektor + Cicil Rutin = Portofolio Tenang'}
          </text>
        </svg>
      )}

      {type === 'thesis-compass' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" rx="14" fill="#F8FAFC" />
          <rect x="44" y="20" width="272" height="140" rx="12" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="2" />
          <text x="64" y="46" fill="#4F46E5" fontSize="12" fontWeight="800">
            {en ? 'PRE-BUY CHECKLIST (ANTI-FOMO)' : 'CATATAN RISET SEBELUM BELI (ANTI-FOMO)'}
          </text>
          {[
            { y: 74, text: en ? '1. Why is this business growing?' : '1. Kenapa bisnis ini bertumbuh?' },
            { y: 102, text: en ? '2. Is the price below fair value?' : '2. Apakah valuasi masih wajar/diskon?' },
            { y: 130, text: en ? '3. Where is my Stop Loss / exit plan?' : '3. Di mana batas Stop Loss / rencana jual?' },
          ].map((row) => (
            <g key={row.y}>
              <circle cx="72" cy={row.y - 4} r="7" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
              <path d={`M69 ${row.y - 4} L71.5 ${row.y - 1.5} L76 ${row.y - 7}`} fill="none" stroke="#059669" strokeWidth="2" />
              <text x="88" y={row.y} fill="#334155" fontSize="11.5" fontWeight="600">
                {row.text}
              </text>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
