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
          <rect x="0" y="0" width="360" height="180" fill="#FEF9C3" />
          {/* Cartoon clouds */}
          <g className="svg-float-gentle" opacity="0.85">
            <circle cx="52" cy="24" r="10" fill="#FFFFFF" />
            <circle cx="64" cy="22" r="13" fill="#FFFFFF" />
            <circle cx="76" cy="25" r="9" fill="#FFFFFF" />
          </g>
          {/* Cartoon coffee shop with bold ink stroke */}
          <g className="cartoon-wiggle">
            <rect x="30" y="60" width="114" height="84" rx="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
            <path d="M22 64L40 36H134L152 64H22Z" fill="#4F46E5" stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" />
            <rect x="46" y="80" width="32" height="28" rx="6" fill="#BAE6FD" stroke="#0F172A" strokeWidth="2.5" />
            <rect x="92" y="80" width="34" height="64" rx="6" fill="#10B981" stroke="#0F172A" strokeWidth="2.5" />
            <circle cx="118" cy="112" r="3" fill="#FEF08A" stroke="#0F172A" strokeWidth="1.5" />
            <text x="87" y="55" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">
              {en ? 'COFFEE CO.' : 'WARUNG KOPI'}
            </text>
          </g>
          {/* Dashed cartoon flow */}
          <path d="M156 98H208" stroke="#0F172A" strokeWidth="3" strokeDasharray="6 6" className="svg-dash-flow" />
          <polygon points="208,91 220,98 208,105" fill="#4F46E5" stroke="#0F172A" strokeWidth="2" />
          {/* Bouncy cartoon coin + slice */}
          <g className="cartoon-bounce">
            <rect x="226" y="34" width="108" height="112" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
            <circle cx="280" cy="76" r="24" fill="#FDE047" stroke="#0F172A" strokeWidth="2.8" />
            <path d="M280 76L280 52A24 24 0 0 1 301 64Z" fill="#4F46E5" stroke="#0F172A" strokeWidth="2" />
            {/* Cute eyes on coin */}
            <circle cx="272" cy="80" r="2.2" fill="#0F172A" />
            <circle cx="286" cy="80" r="2.2" fill="#0F172A" />
            <path d="M275 87 Q279 91 283 87" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
            <text x="280" y="120" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">
              {en ? '5% Stake!' : '5% Pemilik!'}
            </text>
            <text x="280" y="135" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="800">
              {en ? '+ Dividend Cash' : '+ Bagi Hasil'}
            </text>
          </g>
        </svg>
      )}

      {type === 'orderbook-market' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#E0F2FE" />
          <rect x="20" y="22" width="146" height="136" rx="14" fill="#ECFDF5" stroke="#0F172A" strokeWidth="2.8" />
          <text x="93" y="45" textAnchor="middle" fill="#059669" fontSize="11.5" fontWeight="800">
            {en ? 'BID (Buyers)' : 'BID (Pembeli)'}
          </text>
          <g className="cartoon-bounce">
            <rect x="34" y="58" width="118" height="24" rx="8" fill="#10B981" stroke="#0F172A" strokeWidth="2.2" />
            <text x="93" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">Rp 19.800</text>
          </g>
          <rect x="34" y="92" width="96" height="22" rx="7" fill="#6EE7B7" stroke="#0F172A" strokeWidth="2" />
          <text x="82" y="107" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="800">Rp 19.700</text>
          <text x="93" y="142" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="800">
            ← HAKI ({en ? 'Sell Fast' : 'Jual Cepat'})
          </text>

          <rect x="194" y="22" width="146" height="136" rx="14" fill="#FEF2F2" stroke="#0F172A" strokeWidth="2.8" />
          <text x="267" y="45" textAnchor="middle" fill="#DC2626" fontSize="11.5" fontWeight="800">
            {en ? 'ASK (Sellers)' : 'ASK (Penjual)'}
          </text>
          <g className="cartoon-bounce">
            <rect x="208" y="58" width="118" height="24" rx="8" fill="#EF4444" stroke="#0F172A" strokeWidth="2.2" />
            <text x="267" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">Rp 20.000</text>
          </g>
          <rect x="208" y="92" width="96" height="22" rx="7" fill="#FCA5A5" stroke="#0F172A" strokeWidth="2" />
          <text x="256" y="107" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="800">Rp 20.100</text>
          <text x="267" y="142" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="800">
            HAKA ({en ? 'Buy Fast' : 'Beli Cepat'}) →
          </text>
        </svg>
      )}

      {type === 'idx-basket' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#EEF2FF" />
          <rect x="22" y="24" width="150" height="132" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
          <text x="97" y="50" textAnchor="middle" fill="#4F46E5" fontSize="13.5" fontWeight="800">IHSG / IDX</text>
          <text x="97" y="68" textAnchor="middle" fill="#64748B" fontSize="10.5" fontWeight="700">
            {en ? '900+ Listed Stocks' : '900+ Emiten BEI'}
          </text>
          <g className="cartoon-wiggle">
            <rect x="40" y="86" width="114" height="48" rx="10" fill="#FEF08A" stroke="#0F172A" strokeWidth="2.4" />
            <text x="97" y="107" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">
              {en ? 'School Report' : 'Rapor Pasar'}
            </text>
            <text x="97" y="123" textAnchor="middle" fill="#4F46E5" fontSize="10" fontWeight="800">
              {en ? 'Average Score' : 'Rata-Rata Bursa'}
            </text>
          </g>

          <rect x="190" y="24" width="148" height="132" rx="14" fill="#1E1B4B" stroke="#0F172A" strokeWidth="2.8" />
          <text x="264" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="13.5" fontWeight="800">LQ45 · IDX30</text>
          <text x="264" y="68" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontWeight="700">
            {en ? 'Blue Chip Stars' : 'Kelas Unggulan'}
          </text>
          <g className="cartoon-bounce">
            <rect x="208" y="84" width="112" height="24" rx="8" fill="#10B981" stroke="#0F172A" strokeWidth="2" />
            <text x="264" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">
              ★ {en ? 'High Liquidity' : 'Likuid & Ramai'}
            </text>
          </g>
          <rect x="208" y="116" width="112" height="24" rx="8" fill="#4F46E5" stroke="#0F172A" strokeWidth="2" />
          <text x="264" y="132" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">
            {en ? 'Beginner Safe' : 'Ramah Pemula'}
          </text>
        </svg>
      )}

      {type === 'financial-health' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#ECFDF5" />
          {[
            { x: 22, title: en ? 'Income' : 'Laba Rugi', sub: en ? 'Profit!' : 'Untung!', h: 66, color: '#6366F1' },
            { x: 132, title: en ? 'Balance' : 'Neraca', sub: en ? 'Assets' : 'Harta', h: 54, color: '#38BDF8' },
            { x: 242, title: en ? 'Cash Flow' : 'Arus Kas', sub: en ? 'Real Cash!' : 'Uang Nyata!', h: 76, color: '#10B981' },
          ].map((bar) => (
            <g key={bar.title}>
              <rect x={bar.x} y="20" width="96" height="140" rx="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.6" />
              <text x={bar.x + 48} y="42" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">
                {bar.title}
              </text>
              <text x={bar.x + 48} y="57" textAnchor="middle" fill="#64748B" fontSize="9.5" fontWeight="700">
                {bar.sub}
              </text>
              <rect
                x={bar.x + 26}
                y={146 - bar.h}
                width="44"
                height={bar.h}
                rx="8"
                fill={bar.color}
                stroke="#0F172A"
                strokeWidth="2.4"
                className="svg-bar-grow"
              />
            </g>
          ))}
        </svg>
      )}

      {type === 'valuation-scale' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#FEF3C7" />
          <g className="cartoon-bounce">
            <rect x="22" y="24" width="146" height="132" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
            <text x="95" y="48" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="800">
              {en ? 'Property A (10x)' : 'Kost A (PER 10x)'}
            </text>
            <text x="95" y="72" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">Rp 1 Miliar</text>
            <text x="95" y="90" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="700">
              {en ? 'Profit Rp 100M/yr' : 'Laba Rp 100jt/thn'}
            </text>
            <rect x="36" y="108" width="118" height="30" rx="8" fill="#6EE7B7" stroke="#0F172A" strokeWidth="2.2" />
            <text x="95" y="127" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">
              ★ {en ? '10 yrs payback' : 'Balik 10 thn!'}
            </text>
          </g>
          <rect x="192" y="24" width="146" height="132" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
          <text x="265" y="48" textAnchor="middle" fill="#DC2626" fontSize="12" fontWeight="800">
            {en ? 'Property B (50x)' : 'Kost B (PER 50x)'}
          </text>
          <text x="265" y="72" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">Rp 500 Juta</text>
          <text x="265" y="90" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="700">
            {en ? 'Profit Rp 10M/yr' : 'Laba Rp 10jt/thn'}
          </text>
          <rect x="206" y="108" width="118" height="30" rx="8" fill="#FECACA" stroke="#0F172A" strokeWidth="2.2" />
          <text x="265" y="127" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="800">
            {en ? '50 yrs payback' : 'Balik 50 thn'}
          </text>
        </svg>
      )}

      {type === 'safety-discount' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#ECFDF5" />
          <line x1="30" y1="40" x2="330" y2="40" stroke="#4F46E5" strokeWidth="2.5" strokeDasharray="6 4" />
          <text x="326" y="31" textAnchor="end" fill="#4F46E5" fontSize="11" fontWeight="800">
            {en ? 'Fair Value Rp 5,000' : 'Nilai Wajar Rp 5.000'}
          </text>
          <rect x="30" y="40" width="300" height="66" rx="8" fill="#A7F3D0" stroke="#0F172A" strokeWidth="2.4" className="svg-pulse-soft" />
          <text x="180" y="78" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">
            {en ? '30% SAFETY CUSHION!' : 'BANTALAN DISKON 30%!'}
          </text>
          <line x1="30" y1="106" x2="330" y2="106" stroke="#0F172A" strokeWidth="3.5" />
          <text x="326" y="128" textAnchor="end" fill="#059669" fontSize="12" fontWeight="800">
            {en ? 'Buy Zone Rp 3,500' : 'Area Beli Aman Rp 3.500'}
          </text>
          <text x="32" y="156" fill="#0F172A" fontSize="10.5" fontWeight="700">
            {en ? '10-ton bridge safely holding a 6-ton truck' : 'Jembatan 10 ton aman untuk truk 6 ton'}
          </text>
        </svg>
      )}

      {type === 'trend-stairs' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#EEF2FF" />
          <path
            d="M28 142 L95 104 L125 118 L195 72 L228 88 L312 34"
            fill="none"
            stroke="#0F172A"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M28 142 L95 104 L125 118 L195 72 L228 88 L312 34"
            fill="none"
            stroke="#4F46E5"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="95" cy="104" r="6" fill="#FDE047" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="195" cy="72" r="6" fill="#FDE047" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="312" cy="34" r="8" fill="#10B981" stroke="#0F172A" strokeWidth="2.5" className="cartoon-bounce" />
          <text x="95" y="90" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">HH</text>
          <text x="195" y="58" textAnchor="middle" fill="#059669" fontSize="10.5" fontWeight="800">Higher High</text>
          <text x="125" y="138" textAnchor="middle" fill="#4F46E5" fontSize="10.5" fontWeight="800">HL</text>
          <text x="228" y="108" textAnchor="middle" fill="#4F46E5" fontSize="10.5" fontWeight="800">Higher Low</text>
          <text x="180" y="164" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">
            {en ? 'Uptrend = Climbing Cartoon Stairs!' : 'Tren Naik = Mendaki Anak Tangga!'}
          </text>
        </svg>
      )}

      {type === 'support-bounce' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#FEF2F2" />
          <line x1="24" y1="54" x2="336" y2="54" stroke="#DC2626" strokeWidth="3" strokeDasharray="6 4" />
          <text x="330" y="44" textAnchor="end" fill="#DC2626" fontSize="10.5" fontWeight="800">
            {en ? 'Ceiling (Resistance)' : 'Atap (Resistance)'}
          </text>
          <line x1="24" y1="138" x2="336" y2="138" stroke="#059669" strokeWidth="3.5" strokeDasharray="6 4" />
          <text x="330" y="158" textAnchor="end" fill="#059669" fontSize="10.5" fontWeight="800">
            {en ? 'Floor (Support)' : 'Lantai (Support)'}
          </text>
          <path
            d="M36 96 L88 136 L146 58 L206 136 L262 54 L314 24"
            fill="none"
            stroke="#0F172A"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="314" cy="24" r="8" fill="#FDE047" stroke="#0F172A" strokeWidth="2.5" className="cartoon-bounce" />
          <text x="268" y="28" fill="#059669" fontSize="11" fontWeight="800">BOOM!</text>
        </svg>
      )}

      {type === 'indicator-gauge' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#E0E7FF" />
          <path d="M80 130 A100 100 0 0 1 280 130" fill="none" stroke="#FFFFFF" strokeWidth="22" strokeLinecap="round" />
          <path d="M80 130 A100 100 0 0 1 132 48" fill="none" stroke="#10B981" strokeWidth="18" strokeLinecap="round" />
          <path d="M228 48 A100 100 0 0 1 280 130" fill="none" stroke="#EF4444" strokeWidth="18" strokeLinecap="round" />
          <g className="cartoon-wiggle">
            <line x1="180" y1="130" x2="225" y2="74" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
            <circle cx="180" cy="130" r="10" fill="#FDE047" stroke="#0F172A" strokeWidth="2.8" />
          </g>
          <text x="78" y="156" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="800">
            RSI &lt; 30 ({en ? 'Cold' : 'Dingin'})
          </text>
          <text x="180" y="156" textAnchor="middle" fill="#4F46E5" fontSize="10.5" fontWeight="800">
            RSI 50 ({en ? 'Healthy' : 'Sehat'})
          </text>
          <text x="282" y="156" textAnchor="middle" fill="#DC2626" fontSize="10" fontWeight="800">
            RSI &gt; 70 ({en ? 'Hot' : 'Panas'})
          </text>
        </svg>
      )}

      {type === 'position-shield' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#DBEAFE" />
          <rect x="28" y="30" width="304" height="68" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
          <g className="cartoon-wiggle">
            <rect x="38" y="40" width="48" height="48" rx="9" fill="#FCA5A5" stroke="#0F172A" strokeWidth="2.4" />
            <text x="62" y="69" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">2%</text>
          </g>
          <rect x="94" y="40" width="228" height="48" rx="9" fill="#6EE7B7" stroke="#0F172A" strokeWidth="2.4" className="svg-pulse-soft" />
          <text x="208" y="69" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="800">
            {en ? '98% Core Capital Safe!' : '98% Modal Inti Aman!'}
          </text>
          <text x="180" y="128" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">
            {en ? 'Max 1%–2% Risk Per Trade Rule' : 'Aturan Maksimal Risiko 1%–2% per Transaksi'}
          </text>
          <text x="180" y="148" textAnchor="middle" fill="#334155" fontSize="10.5" fontWeight="700">
            {en ? 'Sealed ship compartments keep you afloat!' : 'Sekat kapal kedap air menjaga modal tetap mengapung!'}
          </text>
        </svg>
      )}

      {type === 'dca-calendar' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#FEF9C3" />
          {[
            { x: 22, label: en ? 'Banking' : 'Bank', color: '#6366F1' },
            { x: 106, label: en ? 'Consumer' : 'Konsumsi', color: '#10B981' },
            { x: 190, label: en ? 'Telco' : 'Telko', color: '#38BDF8' },
            { x: 274, label: en ? 'Energy' : 'Energi', color: '#F59E0B' },
          ].map((basket) => (
            <g key={basket.label} className="cartoon-bounce">
              <rect x={basket.x} y="32" width="72" height="86" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.6" />
              <circle cx={basket.x + 36} cy="64" r="16" fill={basket.color} stroke="#0F172A" strokeWidth="2.2" />
              <text x={basket.x + 36} y="102" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">
                {basket.label}
              </text>
            </g>
          ))}
          <text x="180" y="148" textAnchor="middle" fill="#0F172A" fontSize="11.5" fontWeight="800">
            {en ? '4 Baskets + Monthly DCA = Calm Portfolio!' : '4 Keranjang Sektor + Cicil Rutin = Tenang!'}
          </text>
        </svg>
      )}

      {type === 'thesis-compass' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#E0F2FE" />
          <g className="svg-float-gentle">
            <rect x="38" y="18" width="284" height="144" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
            <text x="58" y="45" fill="#4F46E5" fontSize="12" fontWeight="800">
              {en ? 'PRE-BUY CHECKLIST (ANTI-FOMO)' : 'CATATAN RISET SEBELUM BELI'}
            </text>
            {[
              { y: 74, text: en ? '1. Why is this business growing?' : '1. Kenapa bisnis ini bertumbuh?' },
              { y: 102, text: en ? '2. Is the price below fair value?' : '2. Apakah valuasi masih diskon?' },
              { y: 130, text: en ? '3. Where is my Stop Loss plan?' : '3. Di mana batas Stop Loss saya?' },
            ].map((row) => (
              <g key={row.y}>
                <circle cx="66" cy={row.y - 4} r="8" fill="#6EE7B7" stroke="#0F172A" strokeWidth="2" />
                <path d={`M62.5 ${row.y - 4} L65.5 ${row.y - 1} L70 ${row.y - 7}`} fill="none" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
                <text x="84" y={row.y} fill="#0F172A" fontSize="11.5" fontWeight="700">
                  {row.text}
                </text>
              </g>
            ))}
          </g>
        </svg>
      )}

      {type === 'broker-app-signup' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#EEF2FF" />
          {/* Cartoon Smartphone */}
          <g className="cartoon-wiggle">
            <rect x="34" y="18" width="94" height="144" rx="16" fill="#0F172A" stroke="#0F172A" strokeWidth="3" />
            <rect x="42" y="30" width="78" height="114" rx="10" fill="#FFFFFF" />
            <rect x="52" y="42" width="58" height="16" rx="5" fill="#4F46E5" />
            <text x="81" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800">OJK APP</text>
            <circle cx="81" cy="84" r="18" fill="#FEF08A" stroke="#0F172A" strokeWidth="2.2" />
            <circle cx="75" cy="81" r="2" fill="#0F172A" />
            <circle cx="87" cy="81" r="2" fill="#0F172A" />
            <path d="M76 89 Q81 94 86 89" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
            <rect x="52" y="112" width="58" height="18" rx="6" fill="#10B981" stroke="#0F172A" strokeWidth="2" />
            <text x="81" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800">KYC OK!</text>
          </g>
          {/* Dashed flow */}
          <path d="M138 90 H188" stroke="#0F172A" strokeWidth="3" strokeDasharray="6 5" className="svg-dash-flow" />
          <polygon points="188,83 200,90 188,97" fill="#4F46E5" stroke="#0F172A" strokeWidth="2" />
          {/* e-KTP + Broker badges */}
          <g className="cartoon-bounce">
            <rect x="206" y="28" width="128" height="124" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
            <rect x="220" y="42" width="100" height="38" rx="8" fill="#BAE6FD" stroke="#0F172A" strokeWidth="2.2" />
            <text x="270" y="59" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">e-KTP + Selfie</text>
            <text x="270" y="72" textAnchor="middle" fill="#0369A1" fontSize="8.5" fontWeight="700">
              {en ? '5–10 min online' : '5–10 mnt online'}
            </text>
            <rect x="220" y="92" width="100" height="22" rx="6" fill="#ECFDF5" stroke="#0F172A" strokeWidth="2" />
            <text x="270" y="107" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="800">Stockbit · Ajaib</text>
            <text x="270" y="136" textAnchor="middle" fill="#4F46E5" fontSize="9.5" fontWeight="800">
              ✓ {en ? 'OJK Licensed' : 'Resmi Diawasi OJK'}
            </text>
          </g>
        </svg>
      )}

      {type === 'rdn-wallet-topup' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#ECFDF5" />
          {/* Personal Bank */}
          <rect x="22" y="44" width="104" height="92" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
          <text x="74" y="72" textAnchor="middle" fill="#4F46E5" fontSize="11.5" fontWeight="800">M-Banking</text>
          <text x="74" y="92" textAnchor="middle" fill="#64748B" fontSize="9.5" fontWeight="700">
            {en ? 'Your Bank' : 'Rek. Pribadi'}
          </text>
          <rect x="38" y="104" width="72" height="20" rx="6" fill="#FEF08A" stroke="#0F172A" strokeWidth="2" />
          <text x="74" y="118" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="800">Rp Top-Up</text>

          {/* Animated transfer */}
          <path d="M134 90 H196" stroke="#0F172A" strokeWidth="3" strokeDasharray="6 5" className="svg-dash-flow" />
          <polygon points="196,83 208,90 196,97" fill="#10B981" stroke="#0F172A" strokeWidth="2" />

          {/* RDN Vault */}
          <g className="cartoon-bounce">
            <rect x="214" y="28" width="124" height="124" rx="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
            <rect x="228" y="42" width="96" height="26" rx="8" fill="#10B981" stroke="#0F172A" strokeWidth="2.2" />
            <text x="276" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">RDN ANDA</text>
            <text x="276" y="90" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">
              {en ? 'Under Your Name' : 'Atas Nama Sendiri'}
            </text>
            <rect x="232" y="104" width="88" height="28" rx="8" fill="#EEF2FF" stroke="#0F172A" strokeWidth="2" />
            <text x="276" y="122" textAnchor="middle" fill="#4F46E5" fontSize="9.5" fontWeight="800">
              🔒 AKSes KSEI
            </text>
          </g>
        </svg>
      )}

      {type === 'first-buy-click' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#FEF9C3" />
          <rect x="34" y="20" width="292" height="140" rx="16" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <text x="54" y="48" fill="#0F172A" fontSize="13" fontWeight="800">BBCA · Blue Chip</text>
          <rect x="232" y="30" width="76" height="24" rx="8" fill="#ECFDF5" stroke="#0F172A" strokeWidth="2" />
          <text x="270" y="46" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="800">1 LOT = 100</text>

          <rect x="54" y="64" width="114" height="36" rx="8" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          <text x="64" y="79" fill="#64748B" fontSize="8.5" fontWeight="700">{en ? 'Limit Price' : 'Harga Beli'}</text>
          <text x="64" y="93" fill="#0F172A" fontSize="11" fontWeight="800">Rp 9.500</text>

          <rect x="180" y="64" width="128" height="36" rx="8" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          <text x="190" y="79" fill="#64748B" fontSize="8.5" fontWeight="700">{en ? 'Quantity' : 'Jumlah'}</text>
          <text x="190" y="93" fill="#4F46E5" fontSize="11" fontWeight="800">1 Lot (Rp 950rb)</text>

          <g className="cartoon-bounce">
            <rect x="54" y="112" width="254" height="34" rx="10" fill="#10B981" stroke="#0F172A" strokeWidth="2.5" />
            <text x="181" y="133" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
              {en ? 'BUY NOW → MATCH!' : 'BELI SEKARANG → MATCH!'}
            </text>
          </g>
        </svg>
      )}

      {type === 'portfolio-withdraw' && (
        <svg viewBox="0 0 360 180" className="lesson-visual-svg">
          <rect x="0" y="0" width="360" height="180" fill="#E0F2FE" />
          <rect x="24" y="28" width="132" height="124" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
          <text x="90" y="54" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">Portfolio</text>
          <rect x="38" y="68" width="104" height="28" rx="7" fill="#ECFDF5" stroke="#0F172A" strokeWidth="2" />
          <text x="90" y="86" textAnchor="middle" fill="#059669" fontSize="11" fontWeight="800">P&amp;L +12,4%</text>
          <rect x="38" y="106" width="104" height="26" rx="7" fill="#EF4444" stroke="#0F172A" strokeWidth="2" />
          <text x="90" y="123" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">
            {en ? 'SELL / TAKE PROFIT' : 'JUAL / CAIRKAN'}
          </text>

          <path d="M164 90 H214" stroke="#0F172A" strokeWidth="3" strokeDasharray="6 5" className="svg-dash-flow" />
          <polygon points="214,83 226,90 214,97" fill="#4F46E5" stroke="#0F172A" strokeWidth="2" />

          <g className="cartoon-wiggle">
            <rect x="230" y="34" width="106" height="112" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.8" />
            <rect x="246" y="48" width="74" height="28" rx="8" fill="#FDE047" stroke="#0F172A" strokeWidth="2.2" />
            <text x="283" y="67" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">T + 2</text>
            <text x="283" y="100" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="800">
              {en ? 'Settles to RDN' : 'Cair ke RDN'}
            </text>
            <text x="283" y="120" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="800">
              {en ? 'Withdraw Anytime' : 'Bebas Ditarik'}
            </text>
          </g>
        </svg>
      )}
    </div>
  );
}
