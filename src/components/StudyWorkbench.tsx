import { useState } from 'react';
import { BarChart3, BookMarked, Calculator } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { getUiStrings } from '../i18n/uiStrings';
import { getLocalizedData } from '../data/localizedData';
import { TechnicalChart } from './TechnicalChart';

type WorkbenchTabId = 'fundamental' | 'technical' | 'mechanics';

export function StudyWorkbench() {
  const { locale } = useLocale();
  const ui = getUiStrings(locale).workbench;
  const { fundamentalRatios, marketMechanics } = getLocalizedData(locale);

  const [activeTab, setActiveTab] = useState<WorkbenchTabId>('fundamental');
  const [selectedCode, setSelectedCode] = useState<string>('PER');
  const [priceInput, setPriceInput] = useState<string>('4200');
  const [epsInput, setEpsInput] = useState<string>('400');
  const [bvpsInput, setBvpsInput] = useState<string>('3000');

  const selectedRatio =
    fundamentalRatios.find((item) => item.code === selectedCode) ?? fundamentalRatios[0];

  const priceNum = Number(priceInput) || 0;
  const epsNum = Number(epsInput) || 0;
  const bvpsNum = Number(bvpsInput) || 0;
  const decSep = locale === 'en' ? '.' : ',';
  const computedPer =
    epsNum > 0 ? (priceNum / epsNum).toFixed(1).replace('.', decSep) : `0${decSep}0`;
  const computedPbv =
    bvpsNum > 0 ? (priceNum / bvpsNum).toFixed(2).replace('.', decSep) : `0${decSep}00`;

  return (
    <div id="view-workbench" className="view-stack">
      <div id="workbench-header-section" className="section-header" data-reveal="pop" style={{ marginBottom: 0 }}>
        <div>
          <div className="section-eyebrow">
            <Calculator size={14} aria-hidden="true" />
            <span>{ui.eyebrow}</span>
          </div>
          <h1 id="workbench-heading" className="section-title">
            {ui.title}
          </h1>
          <p className="section-desc">{ui.desc}</p>
        </div>
      </div>

      <section id="workbench-container" className="workbench-card" data-reveal="pop" aria-label={ui.cardTitle}>
        <div className="workbench-header">
          <div>
            <h2 style={{ fontSize: '18px' }}>{ui.cardTitle}</h2>
            <p style={{ fontSize: '13.5px', color: 'var(--color-muted)', marginTop: '2px' }}>
              {ui.cardSubtitle}
            </p>
          </div>

          <div id="workbench-tablist" className="tablist" role="tablist" aria-label={ui.cardTitle}>
            <button
              id="tab-fundamental-analysis"
              type="button"
              role="tab"
              aria-selected={activeTab === 'fundamental'}
              aria-controls="panel-fundamental-analysis"
              className="tab-btn"
              onClick={() => setActiveTab('fundamental')}
            >
              <Calculator size={15} aria-hidden="true" />
              <span>{ui.tabFundamental}</span>
            </button>
            <button
              id="tab-technical-analysis"
              type="button"
              role="tab"
              aria-selected={activeTab === 'technical'}
              aria-controls="panel-technical-analysis"
              className="tab-btn"
              onClick={() => setActiveTab('technical')}
            >
              <BarChart3 size={15} aria-hidden="true" />
              <span>{ui.tabTechnical}</span>
            </button>
            <button
              id="tab-market-mechanics"
              type="button"
              role="tab"
              aria-selected={activeTab === 'mechanics'}
              aria-controls="panel-market-mechanics"
              className="tab-btn"
              onClick={() => setActiveTab('mechanics')}
            >
              <BookMarked size={15} aria-hidden="true" />
              <span>{ui.tabMechanics}</span>
            </button>
          </div>
        </div>

        <div className="workbench-body">
          {activeTab === 'fundamental' && (
            <div
              id="panel-fundamental-analysis"
              role="tabpanel"
              aria-labelledby="tab-fundamental-analysis"
              className="workbench-split"
            >
              <div id="fundamental-ratios-wrapper">
                <div className="data-table-wrap">
                  <table id="fundamental-ratios-table" className="data-table">
                    <thead>
                      <tr>
                        <th scope="col">{ui.ratioCols[0]}</th>
                        <th scope="col">{ui.ratioCols[1]}</th>
                        <th scope="col" className="num">
                          {ui.ratioCols[2]}
                        </th>
                        <th scope="col" className="num">
                          {ui.ratioCols[3]}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {fundamentalRatios.map((ratio) => {
                        const isSelected = ratio.code === selectedRatio.code;
                        return (
                          <tr
                            id={ratio.id}
                            key={ratio.code}
                            className={`is-interactive ${isSelected ? 'is-selected' : ''}`}
                            onClick={() => setSelectedCode(ratio.code)}
                          >
                            <td>
                              <button
                                type="button"
                                className="ratio-select-btn"
                                onClick={() => setSelectedCode(ratio.code)}
                              >
                                <span className="ratio-code">{ratio.code}</span>
                              </button>
                            </td>
                            <td>{ratio.name}</td>
                            <td className="num">{ratio.sampleValue}</td>
                            <td className="num">{ratio.benchmark}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <aside id="ratio-detail-sidebar" className="workbench-aside" aria-label={ui.selectedRatioPill}>
                <div id="selected-ratio-overview">
                  <span className="pill pill--primary" style={{ marginBottom: '10px' }}>
                    {ui.selectedRatioPill}
                  </span>
                  <h3 style={{ fontSize: '18px' }}>
                    {selectedRatio.code} — {selectedRatio.name}
                  </h3>
                  <p className="mono" style={{ fontSize: '12.5px', color: 'var(--color-muted)', marginTop: '6px' }}>
                    {ui.formulaPrefix} {selectedRatio.formula}
                  </p>
                  <p style={{ marginTop: '10px', fontSize: '14px', color: 'var(--color-ink-secondary)' }}>
                    {selectedRatio.meaning}
                  </p>
                </div>

                <div id="valuation-calculator-panel" className="calc-block">
                  <h3 style={{ fontSize: '16px' }}>{ui.calcTitle}</h3>
                  <div className="calc-fields">
                    <div className="field">
                      <label htmlFor="valuation-input-price">{ui.priceLbl}</label>
                      <input
                        id="valuation-input-price"
                        type="number"
                        inputMode="numeric"
                        min="50"
                        step="50"
                        value={priceInput}
                        onChange={(e) => setPriceInput(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="valuation-input-eps">{ui.epsLbl}</label>
                      <input
                        id="valuation-input-eps"
                        type="number"
                        inputMode="numeric"
                        min="1"
                        step="10"
                        value={epsInput}
                        onChange={(e) => setEpsInput(e.target.value)}
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="valuation-input-bvps">{ui.bvpsLbl}</label>
                      <input
                        id="valuation-input-bvps"
                        type="number"
                        inputMode="numeric"
                        min="1"
                        step="50"
                        value={bvpsInput}
                        onChange={(e) => setBvpsInput(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="calc-results">
                    <div id="valuation-output-per" className="calc-stat-card">
                      <p className="calc-stat__label">{ui.perOutLbl}</p>
                      <p className="calc-stat__value">{computedPer}x</p>
                    </div>
                    <div id="valuation-output-pbv" className="calc-stat-card">
                      <p className="calc-stat__label">{ui.pbvOutLbl}</p>
                      <p className="calc-stat__value">{computedPbv}x</p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          )}

          {activeTab === 'technical' && (
            <div
              id="panel-technical-analysis"
              role="tabpanel"
              aria-labelledby="tab-technical-analysis"
            >
              <TechnicalChart />
            </div>
          )}

          {activeTab === 'mechanics' && (
            <div
              id="panel-market-mechanics"
              role="tabpanel"
              aria-labelledby="tab-market-mechanics"
            >
              <div className="data-table-wrap">
                <table id="market-mechanics-table" className="data-table">
                  <thead>
                    <tr>
                      <th scope="col">{ui.mechCols[0]}</th>
                      <th scope="col">{ui.mechCols[1]}</th>
                      <th scope="col">{ui.mechCols[2]}</th>
                      <th scope="col" className="num">
                        {ui.mechCols[3]}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {marketMechanics.map((item) => (
                      <tr id={item.id} key={item.id}>
                        <td className="ratio-code">{item.topic}</td>
                        <td>{item.rule}</td>
                        <td>{item.note}</td>
                        <td className="num">{item.figure}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
