import React, { useMemo, useState } from 'react';
import { TrendingUp, Coins, ShieldAlert, Table as TableIcon, ChevronDown, ChevronUp } from 'lucide-react';

interface YearlyRow {
  year: number;
  contributed: number;
  indexedBalance: number;
  bankBalance: number;
  feeSavings: number;
  realIndexed: number;
}

export const IndexFundsCalculatorEs: React.FC = () => {
  const [currency, setCurrency] = useState<'€' | '$'>('€');
  const [initialAmount, setInitialAmount] = useState<number>(5000);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(300);
  const [grossReturn, setGrossReturn] = useState<number>(8.0);
  const [terFee, setTerFee] = useState<number>(0.20);
  const [bankTerFee] = useState<number>(1.75);
  const [inflationRate, setInflationRate] = useState<number>(2.5);
  const [years, setYears] = useState<number>(20);
  const [showTable, setShowTable] = useState<boolean>(true);

  const simulation = useMemo(() => {
    const netIndexedMonthly = (grossReturn - terFee) / 100 / 12;
    const netBankMonthly = (grossReturn - bankTerFee) / 100 / 12;

    let indexedBal = Math.max(0, initialAmount);
    let bankBal = Math.max(0, initialAmount);
    let contributed = Math.max(0, initialAmount);
    const rows: YearlyRow[] = [];

    for (let y = 1; y <= years; y++) {
      for (let m = 1; m <= 12; m++) {
        indexedBal = indexedBal * (1 + netIndexedMonthly) + monthlyContribution;
        bankBal = bankBal * (1 + netBankMonthly) + monthlyContribution;
        contributed += monthlyContribution;
      }
      const realIndexed = indexedBal / Math.pow(1 + inflationRate / 100, y);
      rows.push({
        year: y,
        contributed: Math.round(contributed),
        indexedBalance: Math.round(indexedBal),
        bankBalance: Math.round(bankBal),
        feeSavings: Math.round(indexedBal - bankBal),
        realIndexed: Math.round(realIndexed),
      });
    }

    const finalRow = rows[rows.length - 1] || {
      contributed: initialAmount,
      indexedBalance: initialAmount,
      bankBalance: initialAmount,
      feeSavings: 0,
      realIndexed: initialAmount,
    };

    return {
      rows,
      finalIndexed: finalRow.indexedBalance,
      finalReal: finalRow.realIndexed,
      finalBank: finalRow.bankBalance,
      totalContributed: finalRow.contributed,
      netProfit: finalRow.indexedBalance - finalRow.contributed,
      feeSavings: finalRow.feeSavings,
      netAnnualRate: Math.max(-10, grossReturn - terFee).toFixed(2),
    };
  }, [initialAmount, monthlyContribution, grossReturn, terFee, bankTerFee, inflationRate, years]);

  const fmt = (n: number) => `${n.toLocaleString('es-ES')} ${currency}`;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Calculadora de Fondos Indexados e Interés Compuesto
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Simula MSCI World o S&amp;P 500 con aportaciones mensuales, impacto real del TER e inflación año a año.
            </p>
          </div>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-bold self-start">
          {(['€', '$'] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCurrency(c)}
              className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                currency === c
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
              }`}
            >
              {c === '€' ? 'EUR (€)' : 'USD ($)'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Inputs */}
        <div className="lg:col-span-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Capital Inicial ({currency})
              </label>
              <input
                type="number"
                min="0"
                step="500"
                value={initialAmount}
                onChange={(e) => setInitialAmount(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-base font-bold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                Aporte Mensual ({currency})
              </label>
              <input
                type="number"
                min="0"
                step="50"
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(Math.max(0, Number(e.target.value) || 0))}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-mono text-base font-bold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-500 dark:text-slate-400 uppercase">Rentabilidad Bruta Anual</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-mono">{grossReturn.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="2"
                max="12"
                step="0.5"
                value={grossReturn}
                onChange={(e) => setGrossReturn(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>Conservador 5%</span>
                <span>Histórico 8%</span>
                <span>12%</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-500 dark:text-slate-400 uppercase">Horizonte Temporal</span>
                <span className="text-indigo-600 dark:text-indigo-400 font-mono">{years} años</span>
              </div>
              <input
                type="range"
                min="1"
                max="40"
                step="1"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>1 año</span>
                <span>20 años</span>
                <span>40 años</span>
              </div>
            </div>
          </div>

          {/* TER & Inflation */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-2">
                <span className="text-slate-700 dark:text-slate-200 uppercase">Comisión Anual del Fondo (TER)</span>
                <span className="font-mono text-indigo-600 dark:text-indigo-400">{terFee.toFixed(2)}%</span>
              </div>
              <div className="flex flex-wrap gap-2 mb-2">
                {[
                  { label: '0,12% ETF Global', val: 0.12 },
                  { label: '0,20% Indexado', val: 0.20 },
                  { label: '0,60% Robo-advisor', val: 0.60 },
                  { label: '1,75% Banco Tradicional', val: 1.75 },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setTerFee(preset.val)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer transition-colors ${
                      Math.abs(terFee - preset.val) < 0.01
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-200 uppercase">Inflación Anual Estimada</span>
                <span className="font-mono text-amber-600 dark:text-amber-400">{inflationRate.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="6"
                step="0.5"
                value={inflationRate}
                onChange={(e) => setInflationRate(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-6 space-y-4">
          <div className="bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-800 text-white rounded-2xl p-6 sm:p-7 shadow-lg space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-indigo-100 font-semibold">
                Capital Final Tras Comisiones ({simulation.netAnnualRate}% neto)
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/15 font-semibold">
                {years} años
              </span>
            </div>

            <div className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight">
              {fmt(simulation.finalIndexed)}
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20 text-xs sm:text-sm">
              <div>
                <div className="text-indigo-200">Total Aportado</div>
                <div className="font-bold font-mono text-base mt-0.5">{fmt(simulation.totalContributed)}</div>
              </div>
              <div>
                <div className="text-indigo-200">Interés Neto Ganado</div>
                <div className="font-bold font-mono text-base text-emerald-300 mt-0.5">
                  +{fmt(simulation.netProfit)}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-amber-600 dark:text-amber-400 mb-1">
                <Coins className="w-4 h-4" />
                <span>Valor Real (Sin Inflación)</span>
              </div>
              <div className="text-xl font-extrabold font-mono text-slate-900 dark:text-white">
                {fmt(simulation.finalReal)}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Poder adquisitivo equivalente en {currency} de hoy ({inflationRate.toFixed(1)}% inflación).
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60">
              <div className="flex items-center gap-2 text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400 mb-1">
                <ShieldAlert className="w-4 h-4" />
                <span>Ahorro vs. Fondo Banco (1,75%)</span>
              </div>
              <div className="text-xl font-extrabold font-mono text-emerald-700 dark:text-emerald-300">
                {simulation.feeSavings >= 0 ? `+${fmt(simulation.feeSavings)}` : fmt(simulation.feeSavings)}
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1">
                Diferencia frente a pagar un 1,75% de comisión anual.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Year-by-Year Breakdown Toggle & Table */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
        <button
          type="button"
          onClick={() => setShowTable(!showTable)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
        >
          <TableIcon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>{showTable ? 'Ocultar tabla año por año' : 'Ver tabla año por año'}</span>
          {showTable ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showTable && (
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700 max-h-96 overflow-y-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead className="sticky top-0 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="py-2.5 px-4 font-bold">Año</th>
                  <th className="py-2.5 px-4 font-bold">Total Aportado</th>
                  <th className="py-2.5 px-4 font-bold">Indexado ({terFee.toFixed(2)}%)</th>
                  <th className="py-2.5 px-4 font-bold">Banco (1,75%)</th>
                  <th className="py-2.5 px-4 font-bold">Ahorro Comisiones</th>
                  <th className="py-2.5 px-4 font-bold">Valor Real</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-slate-700 dark:text-slate-300">
                {simulation.rows.map((r) => (
                  <tr key={r.year} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/50">
                    <td className="py-2.5 px-4 font-sans font-semibold text-slate-900 dark:text-white">Año {r.year}</td>
                    <td className="py-2.5 px-4">{fmt(r.contributed)}</td>
                    <td className="py-2.5 px-4 font-bold text-indigo-600 dark:text-indigo-400">{fmt(r.indexedBalance)}</td>
                    <td className="py-2.5 px-4 text-slate-500">{fmt(r.bankBalance)}</td>
                    <td className="py-2.5 px-4 text-emerald-600 dark:text-emerald-400 font-semibold">
                      {r.feeSavings >= 0 ? `+${fmt(r.feeSavings)}` : fmt(r.feeSavings)}
                    </td>
                    <td className="py-2.5 px-4">{fmt(r.realIndexed)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
