import { useEffect, useMemo, useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import type { LabId } from '../types';
import { CodeBlock } from './CodeBlock';

interface LabsViewProps {
  labId?: string;
  onNavigate: (hash: string) => void;
  onRecordVisit: (label: string, hash: string) => void;
}

const LAB_TABS: { id: LabId; label: string; examRef: string }[] = [
  { id: 'pipeline', label: '1. String pipeline', examRef: 'May 2026 Q1' },
  { id: 'stats-viz', label: '2. NumPy stats & chart', examRef: 'Q2 all papers + May 2026 Q3/Q4' },
  { id: 'pandas-query', label: '3. Pandas 10 queries', examRef: 'Sep 2025 Q3' },
  { id: 'retail-tuples', label: '4. Retail tuples', examRef: 'Q4 May 2024 / Jan & Sep 2025' },
];

// Deterministic PRNG for reproducible interactive simulations
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DEFAULT_PIPELINE = '101-mohd-450.50,102-abdul-1200.00,103-lee-89.99,104-babu-665.67';

const BASE_SALES: { month: string; values: number[] }[] = [
  { month: 'JAN', values: [87, 100, 94, 100, 83] },
  { month: 'FEB', values: [96, 87, 77, 81, 65] },
  { month: 'MAR', values: [70, 90, 90, 82, 85] },
];

const PANDAS_QUERIES = [
  { id: 'q1', label: '1. Current table', code: 'print(sales)' },
  { id: 'q2', label: '2. Rename rows JAN/FEB/MAR', code: "sales.index = ['JAN', 'FEB', 'MAR']" },
  { id: 'q3', label: '3. First product', code: "sales['Product1']" },
  { id: 'q4', label: '4. January sales', code: "sales.loc['JAN']" },
  { id: 'q5', label: '5. JAN to MAR', code: "sales.loc['JAN':'MAR']" },
  { id: 'q6', label: '6. First two months', code: 'sales.iloc[0:2]' },
  { id: 'q7', label: '7. JAN & MAR, first 3 products', code: "sales.loc[['JAN', 'MAR'], ['Product1', 'Product2', 'Product3']]" },
  { id: 'q8', label: '8. Values >= 90', code: 'sales[sales >= 90]' },
  { id: 'q9', label: '9. Values 80 to 89', code: 'sales[(sales >= 80) & (sales <= 89)]' },
  { id: 'q10', label: '10. Update FEB Product3 = 87', code: "sales.at['FEB', 'Product3'] = 87" },
] as const;

type RetailRow = { id: number; name: string; price: number; qty: number; date: string };

const INITIAL_RETAIL: RetailRow[] = [
  { id: 1, name: 'Laptop', price: 1200, qty: 50, date: '2023-06-01' },
  { id: 2, name: 'Smartphone', price: 800, qty: 120, date: '2023-06-02' },
  { id: 3, name: 'Headphones', price: 100, qty: 300, date: '2023-06-03' },
  { id: 4, name: 'Tablet', price: 600, qty: 80, date: '2023-06-04' },
];

export function LabsView({ labId, onNavigate, onRecordVisit }: LabsViewProps) {
  const activeLab: LabId =
    LAB_TABS.some((t) => t.id === labId) ? (labId as LabId) : 'pipeline';

  // Lab 1 state
  const [rawInput, setRawInput] = useState(DEFAULT_PIPELINE);
  const [useUpper, setUseUpper] = useState(true);

  // Lab 2 state
  const [scenario, setScenario] = useState<'gps' | 'feedback'>('gps');
  const [seed, setSeed] = useState(42);
  const [sampleSize, setSampleSize] = useState(1000);

  // Lab 3 state
  const [activeQuery, setActiveQuery] = useState<(typeof PANDAS_QUERIES)[number]['id']>('q8');
  const [stripCols, setStripCols] = useState(true);

  // Lab 4 state
  const [retailRows, setRetailRows] = useState<RetailRow[]>(INITIAL_RETAIL);

  useEffect(() => {
    const info = LAB_TABS.find((t) => t.id === activeLab) ?? LAB_TABS[0];
    onRecordVisit(`Interactive Lab: ${info.label}`, `#labs/${activeLab}`);
  }, [activeLab, onRecordVisit]);

  // Lab 1 computation
  const pipelineResult = useMemo(() => {
    const records: { cid: string; name: string; amount: number }[] = [];
    const errors: string[] = [];
    rawInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((seg, idx) => {
        const parts = seg.split('-');
        if (parts.length !== 3) {
          errors.push(`Segment ${idx + 1} ("${seg}") does not have 3 hyphen-separated fields.`);
          return;
        }
        const cid = parts[0].trim();
        const rawName = parts[1].trim();
        const name = useUpper
          ? rawName.toUpperCase()
          : rawName.charAt(0).toUpperCase() + rawName.slice(1).toLowerCase();
        const amount = Number.parseFloat(parts[2].trim());
        if (Number.isNaN(amount)) {
          errors.push(`Segment ${idx + 1} has non-numeric amount "${parts[2]}".`);
          return;
        }
        records.push({ cid, name, amount });
      });
    const total = records.reduce((acc, r) => acc + r.amount, 0);
    const pythonOutput =
      '[' +
      records.map((r) => `('${r.cid}', '${r.name}', ${Number.isInteger(r.amount) ? `${r.amount}.0` : r.amount})`).join(', ') +
      ']';
    return { records, errors, total, pythonOutput };
  }, [rawInput, useUpper]);

  // Lab 2 computation
  const simResult = useMemo(() => {
    const n = Math.min(5000, Math.max(50, Number.isFinite(sampleSize) ? sampleSize : 1000));
    const rand = mulberry32(Number.isFinite(seed) ? seed : 42);
    const counts = [0, 0, 0, 0, 0];
    const data: number[] = [];
    let sum = 0;

    for (let i = 0; i < n; i += 1) {
      const val = Math.floor(rand() * 5) + 1;
      data.push(val);
      counts[val - 1] += 1;
      sum += val;
    }

    const mean = sum / n;
    const sorted = [...data].sort((a, b) => a - b);
    const median = n % 2 === 1 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    const maxCount = Math.max(...counts);
    const modes = counts
      .map((c, idx) => (c === maxCount ? idx + 1 : -1))
      .filter((v) => v !== -1);

    let sqSum = 0;
    for (let i = 0; i < n; i += 1) {
      const diff = data[i] - mean;
      sqSum += diff * diff;
    }
    const popSd = Math.sqrt(sqSum / n);
    const sampleSd = Math.sqrt(sqSum / (n - 1));
    const highRiskCount = counts[3] + counts[4];

    const labels =
      scenario === 'gps'
        ? ['Recovery', 'Aerobic', 'Threshold', 'Anaerobic', 'Max Sprint']
        : ['1 Awful', '2 Bad', '3 Neutral', '4 Good', '5 Excellent'];

    return { n, counts, labels, mean, median, modes, maxCount, popSd, sampleSd, highRiskCount };
  }, [scenario, seed, sampleSize]);

  // Lab 3 computed sales
  const salesTable = useMemo(() => {
    return BASE_SALES.map((row) => ({
      month: row.month,
      values: [...row.values],
    }));
  }, []);

  const displayedSales = useMemo(() => {
    if (activeQuery !== 'q10') return salesTable;
    return salesTable.map((row) =>
      row.month === 'FEB'
        ? { ...row, values: row.values.map((v, idx) => (idx === 2 ? 87 : v)) }
        : row,
    );
  }, [activeQuery, salesTable]);

  const colNames = stripCols
    ? ['Product1', 'Product2', 'Product3', 'Product4', 'Product5']
    : ['Product1', ' Product2', ' Product3', ' Product4', ' Product5'];

  // Lab 4 computation
  const retailSummary = useMemo(() => {
    const revByProduct = new Map<string, number>();
    const qtyByProduct = new Map<string, number>();
    const unitsByDay = new Map<string, number>();
    const revByDay = new Map<string, number>();

    retailRows.forEach((row) => {
      const rev = row.price * row.qty;
      revByProduct.set(row.name, (revByProduct.get(row.name) ?? 0) + rev);
      qtyByProduct.set(row.name, (qtyByProduct.get(row.name) ?? 0) + row.qty);
      unitsByDay.set(row.date, (unitsByDay.get(row.date) ?? 0) + row.qty);
      revByDay.set(row.date, (revByDay.get(row.date) ?? 0) + rev);
    });

    const maxQty = Math.max(0, ...qtyByProduct.values());
    const bestProducts = [...qtyByProduct.entries()]
      .filter(([, q]) => q === maxQty)
      .map(([name]) => name);

    const maxUnitsDay = Math.max(0, ...unitsByDay.values());
    const topUnitDays = [...unitsByDay.entries()]
      .filter(([, q]) => q === maxUnitsDay)
      .map(([d]) => d);

    const maxRevDay = Math.max(0, ...revByDay.values());
    const topRevDays = [...revByDay.entries()]
      .filter(([, r]) => r === maxRevDay)
      .map(([d]) => d);

    return {
      productList: [...revByProduct.entries()].map(([name, rev]) => ({
        name,
        rev,
        qty: qtyByProduct.get(name) ?? 0,
      })),
      bestProducts,
      maxQty,
      topUnitDays,
      maxUnitsDay,
      topRevDays,
      maxRevDay,
    };
  }, [retailRows]);

  const currentQueryMeta = PANDAS_QUERIES.find((q) => q.id === activeQuery) ?? PANDAS_QUERIES[0];

  const isCellHighlighted = (rowIdx: number, colIdx: number, val: number) => {
    switch (activeQuery) {
      case 'q3':
        return colIdx === 0;
      case 'q4':
        return rowIdx === 0;
      case 'q5':
        return true;
      case 'q6':
        return rowIdx <= 1;
      case 'q7':
        return (rowIdx === 0 || rowIdx === 2) && colIdx <= 2;
      case 'q8':
        return val >= 90;
      case 'q9':
        return val >= 80 && val <= 89;
      case 'q10':
        return rowIdx === 1 && colIdx === 2;
      default:
        return false;
    }
  };

  return (
    <div className="workspace-stack">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#overview');
          }}
        >
          Overview
        </a>
        <span aria-hidden="true">/</span>
        <span>Interactive labs</span>
      </nav>

      <section className="page-header">
        <div className="page-header__copy">
          <h1 className="page-header__title">Interactive OAS5073 Python sandboxes</h1>
          <p className="page-header__sub">
            Test every major OAS5073 exam algorithm directly in the browser: change seeds, edit input
            strings, inspect Pandas slices, and verify retail aggregations instantaneously.
          </p>
        </div>
      </section>

      <div className="tab-strip" role="tablist" aria-label="Select interactive lab">
        {LAB_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={tab.id === activeLab}
            className={`tab-btn${tab.id === activeLab ? ' is-active' : ''}`}
            onClick={() => onNavigate(`#labs/${tab.id}`)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* LAB 1: STRING INGESTION PIPELINE */}
      {activeLab === 'pipeline' ? (
        <section className="surface-panel workspace-stack" aria-labelledby="lab1-title">
          <div className="part-header">
            <div>
              <h2 id="lab1-title">Lab 1: Raw String Ingestion Pipeline (May 2026 Q1)</h2>
              <p className="field-helper">
                Edit the raw transaction string or toggle .upper() vs .capitalize() to see why May 2026
                Q1(a) requires .upper().
              </p>
            </div>
            <button
              type="button"
              className="btn btn--sm"
              onClick={() => {
                setRawInput(DEFAULT_PIPELINE);
                setUseUpper(true);
              }}
            >
              <RotateCcw size={14} aria-hidden="true" />
              <span>Reset exam input</span>
            </button>
          </div>

          <div className="field-group">
            <label htmlFor="pipeline-input" className="field-label">
              Raw comma-separated customer string
            </label>
            <textarea
              id="pipeline-input"
              className="textarea"
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
            />
            <span className="field-helper">
              Format: CustomerID-Name-Amount separated by commas. Try adding a 5th customer!
            </span>
          </div>

          <div className="disclosure-row">
            <button
              type="button"
              className={`tab-btn${useUpper ? ' is-active' : ''}`}
              onClick={() => setUseUpper(true)}
            >
              .upper() (MOHD)
            </button>
            <button
              type="button"
              className={`tab-btn${!useUpper ? ' is-active' : ''}`}
              onClick={() => setUseUpper(false)}
            >
              .capitalize() (Mohd)
            </button>
          </div>

          {pipelineResult.errors.length > 0 ? (
            <div className="callout-trap section-stack">
              <strong>Input parsing warnings</strong>
              <ul className="bullet-list">
                {pipelineResult.errors.map((err, i) => (
                  <li key={i}>{err}</li>
                ))}
              </ul>
            </div>
          ) : null}

          <CodeBlock
            label="Resulting Python list of immutable tuples"
            code={pipelineResult.pythonOutput}
            consoleOutput={`Records parsed: ${pipelineResult.records.length}\nTotal amount spent (Part 1b): ${pipelineResult.total.toFixed(2)}`}
          />
        </section>
      ) : null}

      {/* LAB 2: NUMPY STATS & CONDITIONAL BAR CHART */}
      {activeLab === 'stats-viz' ? (
        <section className="surface-panel workspace-stack" aria-labelledby="lab2-title">
          <div className="part-header">
            <div>
              <h2 id="lab2-title">Lab 2: NumPy Descriptive Statistics & Conditional Bar Chart</h2>
              <p className="field-helper">
                Models Q2 across all 4 papers (Customer Feedback) and May 2026 Q2 to Q4 (Football GPS
                Exertion Zones with High Risk coloring).
              </p>
            </div>
            <div className="disclosure-row">
              <button
                type="button"
                className={`tab-btn${scenario === 'gps' ? ' is-active' : ''}`}
                onClick={() => setScenario('gps')}
              >
                GPS Exertion Zones
              </button>
              <button
                type="button"
                className={`tab-btn${scenario === 'feedback' ? ' is-active' : ''}`}
                onClick={() => setScenario('feedback')}
              >
                Customer Feedback
              </button>
            </div>
          </div>

          <div className="grid-2">
            <div className="field-group">
              <label htmlFor="sim-seed" className="field-label">
                Reproducible seed
              </label>
              <input
                id="sim-seed"
                type="number"
                className="input"
                value={seed}
                onChange={(e) => setSeed(Number(e.target.value))}
              />
              <span className="field-helper">Change the seed to test reproducibility across reruns.</span>
            </div>
            <div className="field-group">
              <label htmlFor="sim-n" className="field-label">
                Sample size N (50 to 5,000)
              </label>
              <input
                id="sim-n"
                type="number"
                min={50}
                max={5000}
                step={50}
                className="input"
                value={sampleSize}
                onChange={(e) => setSampleSize(Number(e.target.value))}
              />
              <span className="field-helper">Notice how Sample SD (ddof=1) approaches Pop SD as N grows.</span>
            </div>
          </div>

          <div className="stat-strip">
            <div className="stat-cell">
              <span className="stat-cell__label">Mean</span>
              <span className="stat-cell__value">{simResult.mean.toFixed(4)}</span>
              <span className="stat-cell__meta">Theoretical expected = 3.0</span>
            </div>
            <div className="stat-cell">
              <span className="stat-cell__label">Mode / Median</span>
              <span className="stat-cell__value">
                {simResult.modes.join(', ')} / {simResult.median.toFixed(1)}
              </span>
              <span className="stat-cell__meta">Max bar count = {simResult.maxCount}</span>
            </div>
            <div className="stat-cell">
              <span className="stat-cell__label">Sample SD (ddof=1)</span>
              <span className="stat-cell__value">{simResult.sampleSd.toFixed(4)}</span>
              <span className="stat-cell__meta">Pop SD (ddof=0) = {simResult.popSd.toFixed(4)}</span>
            </div>
            <div className="stat-cell">
              <span className="stat-cell__label">
                {scenario === 'gps' ? 'High Risk (Zones 4 & 5)' : 'Good & Excellent (4 & 5)'}
              </span>
              <span className="stat-cell__value">{simResult.highRiskCount}</span>
              <span className="stat-cell__meta">
                {((simResult.highRiskCount / simResult.n) * 100).toFixed(1)}% of N = {simResult.n}
              </span>
            </div>
          </div>

          <div className="chart-frame">
            <svg
              viewBox="0 0 720 280"
              width="100%"
              role="img"
              aria-label="Frequency bar chart of simulated ratings or exertion zones"
            >
              {[0.25, 0.5, 0.75, 1].map((frac) => {
                const maxAxis = Math.ceil((simResult.maxCount * 1.15) / 50) * 50 || 50;
                const y = 230 - frac * 190;
                return (
                  <g key={frac}>
                    <line x1="56" y1={y} x2="696" y2={y} className="chart-grid-line" />
                    <text x="46" y={y + 4} textAnchor="end" className="chart-axis-text">
                      {Math.round(maxAxis * frac)}
                    </text>
                  </g>
                );
              })}

              {simResult.counts.map((count, idx) => {
                const maxAxis = Math.ceil((simResult.maxCount * 1.15) / 50) * 50 || 50;
                const barHeight = (count / maxAxis) * 190;
                const x = 84 + idx * 124;
                const y = 230 - barHeight;
                const isRisk = scenario === 'gps' && idx >= 3;
                return (
                  <g key={simResult.labels[idx]}>
                    <rect
                      x={x}
                      y={y}
                      width="78"
                      height={barHeight}
                      rx="6"
                      className={isRisk ? 'chart-bar-risk' : 'chart-bar-normal'}
                    />
                    <text x={x + 39} y={y - 8} textAnchor="middle" className="chart-value-text">
                      {count}
                    </text>
                    <text x={x + 39} y="254" textAnchor="middle" className="chart-axis-text">
                      {simResult.labels[idx]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </section>
      ) : null}

      {/* LAB 3: PANDAS 10 QUERIES SANDBOX */}
      {activeLab === 'pandas-query' ? (
        <section className="surface-panel workspace-stack" aria-labelledby="lab3-title">
          <div className="part-header">
            <div>
              <h2 id="lab3-title">Lab 3: Pandas 10-Query Sandbox (Sep 2025 Q3)</h2>
              <p className="field-helper">
                Click any of the ten Sep 2025 Q3(a)(iii) tasks to highlight the exact rows/cells selected
                and inspect the verified Pandas expression.
              </p>
            </div>
            <button
              type="button"
              className={`btn btn--sm${stripCols ? ' btn--primary' : ' btn--danger'}`}
              onClick={() => setStripCols((v) => !v)}
            >
              {stripCols ? 'Headers stripped (.str.strip())' : 'Raw FIGURE Q3 spaces active'}
            </button>
          </div>

          {!stripCols ? (
            <div className="callout-trap">
              <p>
                <strong>Exam trap active:</strong> Columns 2 to 5 currently contain leading spaces
                (&apos; Product2&apos;, &apos; Product3&apos;). Calling <code>sales[&apos;Product3&apos;]</code> or{' '}
                <code>sales.at[&apos;FEB&apos;, &apos;Product3&apos;]</code> raises <code>KeyError</code> unless you
                run <code>sales.columns = sales.columns.str.strip()</code>.
              </p>
            </div>
          ) : null}

          <div className="tab-strip tab-strip--wrap" role="tablist" aria-label="Select Sep 2025 Q3 query">
            {PANDAS_QUERIES.map((q) => (
              <button
                key={q.id}
                type="button"
                role="tab"
                aria-selected={q.id === activeQuery}
                className={`tab-btn${q.id === activeQuery ? ' is-active' : ''}`}
                onClick={() => setActiveQuery(q.id)}
              >
                {q.label}
              </button>
            ))}
          </div>

          <CodeBlock label={`Task ${currentQueryMeta.label}`} code={currentQueryMeta.code} />

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Index</th>
                  {colNames.map((col, idx) => (
                    <th key={idx} className="num">
                      {JSON.stringify(col)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {displayedSales.map((row, rIdx) => (
                  <tr key={row.month}>
                    <td>
                      <strong>{activeQuery === 'q1' ? rIdx : row.month}</strong>
                    </td>
                    {row.values.map((val, cIdx) => {
                      const matched = isCellHighlighted(rIdx, cIdx, val);
                      let cls = 'num';
                      if (activeQuery === 'q10' && matched) cls += ' cell-updated';
                      else if (matched) cls += ' cell-highlight';
                      else if (activeQuery === 'q8' || activeQuery === 'q9') cls += ' cell-dim';
                      return (
                        <td key={cIdx} className={cls}>
                          {(activeQuery === 'q8' || activeQuery === 'q9') && !matched ? 'NaN' : val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}

      {/* LAB 4: RETAIL TUPLES AGGREGATOR */}
      {activeLab === 'retail-tuples' ? (
        <section className="surface-panel workspace-stack" aria-labelledby="lab4-title">
          <div className="part-header">
            <div>
              <h2 id="lab4-title">Lab 4: Retail Sales Tuples Aggregator (Q4 Across 3 Papers)</h2>
              <p className="field-helper">
                Add a duplicate product or date transaction to see why dictionary accumulation beats
                single-pass tuple comparison.
              </p>
            </div>
            <div className="disclosure-row">
              <button
                type="button"
                className="btn btn--sm btn--primary"
                onClick={() =>
                  setRetailRows((prev) => [
                    ...prev,
                    {
                      id: prev.length + 1,
                      name: 'Laptop',
                      price: 1200,
                      qty: 40,
                      date: '2023-06-02',
                    },
                  ])
                }
              >
                <Plus size={14} aria-hidden="true" />
                <span>Add repeat Laptop sale</span>
              </button>
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => setRetailRows(INITIAL_RETAIL)}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>Reset FIGURE Q4</span>
              </button>
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Product</th>
                  <th>Unit price ($)</th>
                  <th>Qty sold</th>
                  <th>Sales date</th>
                  <th>Line revenue</th>
                </tr>
              </thead>
              <tbody>
                {retailRows.map((row) => (
                  <tr key={row.id}>
                    <td className="num">{row.id}</td>
                    <td>{row.name}</td>
                    <td className="num">{row.price.toFixed(2)}</td>
                    <td className="num">{row.qty}</td>
                    <td className="num">{row.date}</td>
                    <td className="num">${(row.price * row.qty).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="stat-strip">
            <div className="stat-cell">
              <span className="stat-cell__label">Best-selling (quantity)</span>
              <span className="stat-cell__value">{retailSummary.bestProducts.join(', ')}</span>
              <span className="stat-cell__meta">{retailSummary.maxQty} total units sold</span>
            </div>
            <div className="stat-cell">
              <span className="stat-cell__label">Peak day (by units)</span>
              <span className="stat-cell__value">{retailSummary.topUnitDays.join(', ')}</span>
              <span className="stat-cell__meta">{retailSummary.maxUnitsDay} units</span>
            </div>
            <div className="stat-cell">
              <span className="stat-cell__label">Peak day (by revenue)</span>
              <span className="stat-cell__value">{retailSummary.topRevDays.join(', ')}</span>
              <span className="stat-cell__meta">
                ${retailSummary.maxRevDay.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="stat-cell">
              <span className="stat-cell__label">Transactions</span>
              <span className="stat-cell__value">{retailRows.length}</span>
              <span className="stat-cell__meta">{retailSummary.productList.length} unique products</span>
            </div>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Aggregated product</th>
                  <th>Total units sold</th>
                  <th>Total sales revenue</th>
                </tr>
              </thead>
              <tbody>
                {retailSummary.productList.map((item) => (
                  <tr key={item.name}>
                    <td>
                      <strong>{item.name}</strong>
                    </td>
                    <td className="num">{item.qty}</td>
                    <td className="num">${item.rev.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
    </div>
  );
}
