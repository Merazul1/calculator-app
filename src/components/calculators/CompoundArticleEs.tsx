import React, { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen, HelpCircle, ShieldCheck, Calculator } from 'lucide-react';
import { NavLink } from '../NavLink';
import { PageId } from '../../types';

interface ArticleEsProps {
  onNavigate?: (page: PageId) => void;
}

const FAQS = [
  {
    q: '¿Qué es el interés compuesto?',
    a: 'Es el interés que se calcula sobre el capital inicial más los intereses ya acumulados en períodos anteriores. De ese modo, tu dinero crece sobre una base cada vez mayor, generando un efecto bola de nieve con el paso de los años.',
  },
  {
    q: '¿Cuál es la diferencia entre interés simple e interés compuesto?',
    a: 'El interés simple se calcula siempre únicamente sobre el capital inicial. El interés compuesto suma los rendimientos al capital acumulado. Con 10.000 al 8 % durante 10 años, el interés simple produce 18.000, mientras que el compuesto anual alcanza 21.589 (y 22.196 con capitalización mensual).',
  },
  {
    q: '¿Cómo se calcula el interés compuesto con aportes mensuales?',
    a: 'Se suma el crecimiento del capital inicial más el valor futuro de los aportes periódicos: VF = C × (1 + i)^N + A × [((1 + i)^N − 1) / i], donde i = r/n, N = n×t y A es la aportación mensual.',
  },
  {
    q: '¿Qué es la Regla del 72 y cómo se aplica?',
    a: 'Divide 72 entre la rentabilidad anual esperada para estimar cuántos años tardará tu capital en duplicarse. Al 8 % anual, tu dinero se duplica en unos 9 años (72 ÷ 8 = 9); al 6 % anual tarda aproximadamente 12 años.',
  },
  {
    q: '¿Sirve este simulador para fondos indexados, plazos fijos o ahorro?',
    a: 'Sí. Introduce la rentabilidad anual esperada como tasa. En renta variable (como fondos indexados globales) el retorno no está garantizado y varía cada año; además, ten en cuenta comisiones (TER), impuestos e inflación.',
  },
];

export const CompoundArticleEs: React.FC<ArticleEsProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const nav = onNavigate || (() => {});

  return (
    <article className="mt-12 space-y-10 text-slate-800 dark:text-slate-200">
      {/* Autor y Resumen */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>
              Por{' '}
              <NavLink lang="es" page="about" onNavigate={nav} className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">
                Merazul Khan
              </NavLink>
              , Fundador y desarrollador de SmartCalcLab
            </span>
          </div>
          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
            <span>Capitalización: <strong>Mensual / Anual</strong></span>
            <span>•</span>
            <span>Actualizado: <strong>Diciembre 2026</strong></span>
          </div>
        </div>

        <div>
          <div className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider mb-2">
            <BookOpen className="w-4 h-4" />
            <span>Guía Práctica de Interés Compuesto</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            ¿Qué es el interés compuesto y por qué transforma el ahorro a largo plazo?
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            El <strong>interés compuesto</strong> es el mecanismo por el cual los intereses que genera una inversión se suman al
            capital y, desde ese momento, también producen nuevos intereses. Al principio el crecimiento parece modesto, pero
            a partir de los 10 a 15 años la curva deja de ser lineal y se vuelve exponencial: es la base de los fondos
            indexados, el ahorro periódico y la planificación de la jubilación.
          </p>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Con esta calculadora gratuita sin registro puedes simular cuánto crecerá tu dinero combinando capital inicial,
            aportaciones mensuales, rentabilidad anual estimada y plazo, visualizando el desglose entre lo que aportas de tu
            bolsillo y los intereses generados.
          </p>
        </div>
      </section>

      {/* Paso a paso y fórmula */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Cómo usar el simulador y fórmula matemática
        </h2>
        <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          <li><strong>Capital inicial (C):</strong> el dinero con el que comienzas hoy (puede ser 0 si partes desde cero).</li>
          <li><strong>Aporte mensual (A):</strong> la cantidad fija que planeas ahorrar e invertir cada mes.</li>
          <li><strong>Rentabilidad anual (r):</strong> la tasa anual esperada en porcentaje (por ejemplo, 4 %, 6 % u 8 %).</li>
          <li><strong>Plazo (t):</strong> número total de años que mantendrás la inversión sin retirar beneficios.</li>
        </ol>

        <div className="p-5 rounded-2xl bg-slate-900 text-amber-300 font-mono text-xs sm:text-sm space-y-2 overflow-x-auto">
          <div>Sin aportes: VF = C × (1 + r/n)^(n×t)</div>
          <div>Con aportes mensuales: VF = C × (1 + i)^N + A × [((1 + i)^N − 1) / i]</div>
        </div>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Donde <em>r</em> es la tasa anual en decimal (8 % = 0,08), <em>n</em> las capitalizaciones por año (12 si es mensual),{' '}
          <em>i = r / n</em> y <em>N = n × t</em>.
        </p>
      </section>

      {/* Ejemplos: 10.000 al 8% a 10 años + comparativa */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Ejemplos trabajados: 10.000 al 8 % anual durante 10 años
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Ejemplo 1: sin aportes adicionales</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Inviertes <strong>10.000</strong> al <strong>8 % anual</strong> durante <strong>10 años</strong> con capitalización mensual:
            </p>
            <ul className="text-sm text-slate-700 dark:text-slate-200 space-y-1 font-mono">
              <li>Capital final: <strong>22.196,40</strong></li>
              <li>Intereses ganados: <strong>12.196,40</strong></li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 space-y-2">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Ejemplo 2: con 200 al mes</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Los mismos 10.000 iniciales más <strong>200 al mes</strong> (al final de cada mes) al 8 % durante 10 años:
            </p>
            <ul className="text-sm text-slate-700 dark:text-slate-200 space-y-1 font-mono">
              <li>Total aportado: <strong>34.000</strong> (10.000 + 24.000)</li>
              <li>Capital final: <strong>58.785,61</strong></li>
              <li>Intereses ganados: <strong>24.785,61</strong></li>
            </ul>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white pt-2">
          Interés simple vs. interés compuesto (10.000 al 8 % · 10 años)
        </h3>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="py-3 px-4">Modalidad</th>
                <th className="py-3 px-4 text-right">Resultado Final</th>
                <th className="py-3 px-4 text-right">Interés Neto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-slate-700 dark:text-slate-300">
              <tr>
                <td className="py-3 px-4 font-sans font-medium">Interés simple</td>
                <td className="py-3 px-4 text-right">18.000,00</td>
                <td className="py-3 px-4 text-right">8.000,00</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-sans font-medium">Compuesto anual</td>
                <td className="py-3 px-4 text-right">21.589,25</td>
                <td className="py-3 px-4 text-right">11.589,25</td>
              </tr>
              <tr className="bg-emerald-50/60 dark:bg-emerald-950/30 font-bold text-emerald-700 dark:text-emerald-300">
                <td className="py-3 px-4 font-sans">Compuesto mensual</td>
                <td className="py-3 px-4 text-right">22.196,40</td>
                <td className="py-3 px-4 text-right">12.196,40</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Tabla año por año 5 a 30 años */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Crecimiento a 5, 10, 20 y 30 años (3.000 € + 250 €/mes al 8 %)
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Con el paso de las décadas el peso de tus aportaciones disminuye frente al interés compuesto. A los 5 años tus aportes
          son el 79 % del total; a los 30 años, el <strong>77 %</strong> del saldo corresponde únicamente a los intereses generados:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="py-3 px-4">Horizonte</th>
                <th className="py-3 px-4">Total Aportado</th>
                <th className="py-3 px-4">Intereses Generados</th>
                <th className="py-3 px-4 text-right">Capital Final</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-slate-700 dark:text-slate-300">
              <tr><td className="py-3 px-4 font-sans">5 años</td><td className="py-3 px-4">18.000 €</td><td className="py-3 px-4">4.839 €</td><td className="py-3 px-4 text-right font-bold">22.839 €</td></tr>
              <tr><td className="py-3 px-4 font-sans">10 años</td><td className="py-3 px-4">33.000 €</td><td className="py-3 px-4">19.395 €</td><td className="py-3 px-4 text-right font-bold">52.395 €</td></tr>
              <tr><td className="py-3 px-4 font-sans">15 años</td><td className="py-3 px-4">48.000 €</td><td className="py-3 px-4">48.430 €</td><td className="py-3 px-4 text-right font-bold">96.430 €</td></tr>
              <tr><td className="py-3 px-4 font-sans">20 años</td><td className="py-3 px-4">63.000 €</td><td className="py-3 px-4">99.036 €</td><td className="py-3 px-4 text-right font-bold">162.036 €</td></tr>
              <tr><td className="py-3 px-4 font-sans">25 años</td><td className="py-3 px-4">78.000 €</td><td className="py-3 px-4">181.777 €</td><td className="py-3 px-4 text-right font-bold">259.777 €</td></tr>
              <tr className="bg-emerald-50/60 dark:bg-emerald-950/30 font-bold text-emerald-700 dark:text-emerald-300">
                <td className="py-3 px-4 font-sans">30 años</td><td className="py-3 px-4">93.000 €</td><td className="py-3 px-4">312.397 €</td><td className="py-3 px-4 text-right">405.397 €</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
          <strong>Vigila comisiones e inflación:</strong> una comisión anual del 1,5 % en un fondo frente a un fondo indexado
          del 0,20 % resta decenas de miles de euros en 25 años. Para estimar poder adquisitivo real, resta la inflación
          esperada (p. ej., usa un 5,5 % real en lugar de un 8 % nominal).
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          <span>Preguntas Frecuentes</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Dudas comunes sobre interés compuesto e inversión
        </h2>
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50/50 dark:bg-slate-800/50">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 dark:text-white"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-indigo-600 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-200/60 dark:border-slate-800 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Enlaces internos + contacto */}
      <section className="bg-slate-50 dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-5 text-sm text-slate-600 dark:text-slate-300">
        <p className="text-xs sm:text-sm">
          Los resultados son estimaciones matemáticas informativas y no constituyen asesoramiento financiero. Correcciones:{' '}
          <a href="mailto:contact@smartcalclab.com" className="text-indigo-600 dark:text-indigo-400 underline">
            contact@smartcalclab.com
          </a>.
        </p>
        <div className="flex flex-wrap gap-3">
          <NavLink lang="es" page="indexfunds" onNavigate={nav} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 text-white border border-indigo-600 font-semibold hover:bg-indigo-700 transition-colors">
            <Calculator className="w-4 h-4" />
            <span>Calculadora de Fondos Indexados (TER + Inflación)</span>
          </NavLink>
          <NavLink lang="es" page="loan" onNavigate={nav} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium hover:border-indigo-500 transition-colors">
            <Calculator className="w-4 h-4 text-indigo-600" />
            <span>Calculadora de Préstamos y Amortización</span>
          </NavLink>
          <NavLink lang="es" page="salary" onNavigate={nav} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium hover:border-indigo-500 transition-colors">
            <Calculator className="w-4 h-4 text-emerald-600" />
            <span>Calculadora de Sueldo Neto</span>
          </NavLink>
          <NavLink lang="es" page="autoloan" onNavigate={nav} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium hover:border-indigo-500 transition-colors">
            <Calculator className="w-4 h-4 text-amber-600" />
            <span>Calculadora de Préstamo de Coche</span>
          </NavLink>
        </div>
      </section>
    </article>
  );
};
