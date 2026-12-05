import React, { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen, HelpCircle, ShieldCheck, CheckCircle2, Calculator } from 'lucide-react';
import { NavLink } from '../NavLink';
import { PageId } from '../../types';

interface ArticleEsProps {
  onNavigate?: (page: PageId) => void;
}

const FAQS = [
  {
    q: '¿Qué diferencia hay entre TIN y TAE?',
    a: 'El TIN (Tipo de Interés Nominal) es el porcentaje puro que cobra el banco por prestar el dinero y el que se usa para calcular la cuota mensual. La TAE (Tasa Anual Equivalente) incluye comisiones de apertura, mantenimiento y el coste de seguros vinculados obligatorios, permitiendo comparar ofertas reales entre bancos.',
  },
  {
    q: '¿Qué es el sistema francés de amortización?',
    a: 'Es el sistema habitual en España y gran parte de Latinoamérica. Mantiene una cuota total fija cada mes (en préstamos a tipo fijo), pero en los primeros años pagas principalmente intereses sobre el capital pendiente y poco a poco crece la parte destinada a amortizar capital.',
  },
  {
    q: '¿Conviene amortizar cuota o amortizar plazo?',
    a: 'Amortizar plazo ahorra muchos más intereses totales porque eliminas meses enteros de deuda. Amortizar cuota solo conviene si necesitas aliviar tus gastos mensuales o protegerte ante una subida de tipos.',
  },
  {
    q: '¿Qué porcentaje de mis ingresos debería destinar a la cuota?',
    a: 'Como regla prudente, la suma de todas tus cuotas de financiación (hipoteca, coche y préstamos personales) no debería superar entre el 30 % y el 35 % de tus ingresos netos mensuales.',
  },
  {
    q: '¿Sirve esta calculadora para préstamos en México, Colombia o Argentina?',
    a: 'Sí. La fórmula de cuota fija es idéntica en cualquier moneda (euros, pesos o dólares). Ten en cuenta únicamente si tu entidad añade IVA sobre los intereses o seguros obligatorios aparte de la cuota base.',
  },
];

export const LoanArticleEs: React.FC<ArticleEsProps> = ({ onNavigate }) => {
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
              <NavLink lang="es" page="about" onNavigate={nav} className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
                Merazul Khan
              </NavLink>
              , Fundador y desarrollador de SmartCalcLab
            </span>
          </div>
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Actualizado: Diciembre 2026
          </span>
        </div>

        <div>
          <div className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-wider mb-2">
            <BookOpen className="w-4 h-4" />
            <span>Guía Completa de Préstamos e Hipotecas</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight mb-3">
            Cómo funciona tu cuota mensual y cuánto pagas realmente en intereses
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
            Conocer la cuota mensual antes de firmar una hipoteca o un préstamo personal evita comprometer tu presupuesto.
            Casi todos los bancos aplican el <strong>sistema francés de amortización</strong>: pagas la misma cuota cada mes,
            pero al principio la mayor parte de ese pago cubre intereses y solo una fracción pequeña reduce la deuda.
          </p>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            La fórmula de cuota es <code>Cuota = [C × i × (1 + i)^n] / [(1 + i)^n − 1]</code>, donde <em>C</em> es el capital
            prestado, <em>i</em> es el tipo mensual (TIN anual ÷ 12 ÷ 100) y <em>n</em> el número total de meses.
          </p>
        </div>
      </section>

      {/* Evolución mes a mes */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Ejemplo real: hipoteca de 150.000 € al 3,25 % TIN a 25 años
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Con un tipo mensual del 0,27083 % sobre 300 meses, la cuota mensual fija es de <strong>730,97 €</strong>. Al cabo de
          25 años habrás devuelto 219.292 € (69.292 € en intereses). Observa cómo cambia la proporción entre intereses y
          capital a lo largo del préstamo:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                <th className="py-3 px-4 font-bold">Cuota / Año</th>
                <th className="py-3 px-4 font-bold">Cuota Fija</th>
                <th className="py-3 px-4 font-bold">Intereses</th>
                <th className="py-3 px-4 font-bold">Capital Amortizado</th>
                <th className="py-3 px-4 font-bold">Pendiente</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300 font-mono">
              <tr><td className="py-3 px-4 font-sans font-medium text-slate-900 dark:text-white">Mes 1</td><td className="py-3 px-4">730,97 €</td><td className="py-3 px-4">406,25 €</td><td className="py-3 px-4">324,72 €</td><td className="py-3 px-4">149.675 €</td></tr>
              <tr><td className="py-3 px-4 font-sans font-medium text-slate-900 dark:text-white">Año 1 (Mes 12)</td><td className="py-3 px-4">730,97 €</td><td className="py-3 px-4">396,44 €</td><td className="py-3 px-4">334,53 €</td><td className="py-3 px-4">146.045 €</td></tr>
              <tr><td className="py-3 px-4 font-sans font-medium text-slate-900 dark:text-white">Año 5 (Mes 60)</td><td className="py-3 px-4">730,97 €</td><td className="py-3 px-4">350,07 €</td><td className="py-3 px-4">380,91 €</td><td className="py-3 px-4">128.875 €</td></tr>
              <tr><td className="py-3 px-4 font-sans font-medium text-slate-900 dark:text-white">Año 10 (Mes 120)</td><td className="py-3 px-4">730,97 €</td><td className="py-3 px-4">282,96 €</td><td className="py-3 px-4">448,02 €</td><td className="py-3 px-4">104.028 €</td></tr>
              <tr><td className="py-3 px-4 font-sans font-medium text-slate-900 dark:text-white">Año 15 (Mes 180)</td><td className="py-3 px-4">730,97 €</td><td className="py-3 px-4">204,02 €</td><td className="py-3 px-4">526,95 €</td><td className="py-3 px-4">74.804 €</td></tr>
              <tr><td className="py-3 px-4 font-sans font-medium text-slate-900 dark:text-white">Año 20 (Mes 240)</td><td className="py-3 px-4">730,97 €</td><td className="py-3 px-4">111,18 €</td><td className="py-3 px-4">619,80 €</td><td className="py-3 px-4">40.430 €</td></tr>
              <tr><td className="py-3 px-4 font-sans font-medium text-slate-900 dark:text-white">Año 25 (Mes 300)</td><td className="py-3 px-4">730,97 €</td><td className="py-3 px-4">1,97 €</td><td className="py-3 px-4">729,00 €</td><td className="py-3 px-4">0,00 €</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Comparativa plazos */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Comparativa de plazos: 15, 20, 25 y 30 años (150.000 € al 3,25 %)
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Estirar la hipoteca de 15 a 30 años rebaja la cuota 401 €/mes, pero duplica con creces los intereses totales
          que recibe el banco. Además, pasar de un 2,50 % TIN (672,93 €/mes y 51.878 € de intereses a 25 años) a un 4,50 % TIN
          eleva la cuota a 833,75 €/mes y los intereses hasta 100.125 €.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                <th className="py-3 px-4 font-bold">Plazo</th>
                <th className="py-3 px-4 font-bold">Cuota Mensual</th>
                <th className="py-3 px-4 font-bold">Total Intereses</th>
                <th className="py-3 px-4 font-bold">Total Devuelto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300 font-mono">
              <tr><td className="py-3 px-4 font-sans font-medium text-slate-900 dark:text-white">15 años (180 meses)</td><td className="py-3 px-4">1.054,00 €</td><td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-bold">39.721 €</td><td className="py-3 px-4">189.721 €</td></tr>
              <tr><td className="py-3 px-4 font-sans font-medium text-slate-900 dark:text-white">20 años (240 meses)</td><td className="py-3 px-4">850,79 €</td><td className="py-3 px-4">54.190 €</td><td className="py-3 px-4">204.190 €</td></tr>
              <tr><td className="py-3 px-4 font-sans font-medium text-slate-900 dark:text-white">25 años (300 meses)</td><td className="py-3 px-4">730,97 €</td><td className="py-3 px-4">69.292 €</td><td className="py-3 px-4">219.292 €</td></tr>
              <tr><td className="py-3 px-4 font-sans font-medium text-slate-900 dark:text-white">30 años (360 meses)</td><td className="py-3 px-4">652,81 €</td><td className="py-3 px-4 text-rose-600 dark:text-rose-400 font-bold">85.011 €</td><td className="py-3 px-4">235.011 €</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Errores frecuentes */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Errores frecuentes al comparar préstamos
        </h2>
        <ul className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <span><strong>Mirar solo el TIN y olvidar la TAE:</strong> seguros obligatorios de vida/hogar o comisiones de apertura encarecen la TAE aunque el TIN parezca bajo.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <span><strong>Olvidar impuestos y gastos de compraventa:</strong> notaría, registro, tasación e ITP/IVA suelen exigir entre un 8 % y un 12 % adicional a la entrada.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <span><strong>Elegir solo por la cuota más baja:</strong> reducir 80 €/mes alargando el préstamo 10 años puede costarte decenas de miles de euros extra en intereses.</span>
          </li>
        </ul>
      </section>

      {/* FAQs */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          <span>Preguntas Frecuentes</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Dudas frecuentes sobre préstamos y amortización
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
                  {isOpen ? <ChevronUp className="w-4 h-4 text-blue-600 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />}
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
          Resultados orientativos con fines informativos; confirma siempre la oferta vinculante con tu entidad. Correcciones:{' '}
          <a href="mailto:contact@smartcalclab.com" className="text-blue-600 dark:text-blue-400 underline">
            contact@smartcalclab.com
          </a>.
        </p>
        <div className="flex flex-wrap gap-3">
          <NavLink lang="es" page="compound" onNavigate={nav} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium hover:border-blue-500 transition-colors">
            <Calculator className="w-4 h-4 text-indigo-600" />
            <span>Calculadora de Interés Compuesto</span>
          </NavLink>
          <NavLink lang="es" page="autoloan" onNavigate={nav} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium hover:border-blue-500 transition-colors">
            <Calculator className="w-4 h-4 text-amber-600" />
            <span>Calculadora de Préstamo de Coche</span>
          </NavLink>
          <NavLink lang="es" page="salary" onNavigate={nav} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium hover:border-blue-500 transition-colors">
            <Calculator className="w-4 h-4 text-emerald-600" />
            <span>Calculadora de Sueldo Neto</span>
          </NavLink>
        </div>
      </section>
    </article>
  );
};
