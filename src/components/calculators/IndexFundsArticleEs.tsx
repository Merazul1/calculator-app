import React, { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen, HelpCircle, ShieldCheck, Calculator } from 'lucide-react';
import { NavLink } from '../NavLink';
import { PageId } from '../../types';

interface ArticleEsProps {
  onNavigate?: (page: PageId) => void;
}

const FAQS = [
  {
    q: '¿Qué rentabilidad anual realista puedo usar para simular un fondo indexado?',
    a: 'Históricamente, índices globales como el MSCI World o el S&P 500 han promediado alrededor de un 7 % a 9 % anual nominal en periodos de 20 a 30 años. Sin embargo, la rentabilidad anual varía mucho de un año a otro y existen caídas temporales del 20 % al 40 %. Para planificar con margen de seguridad, prueba escenarios del 5 % al 7 % neto o descuenta un 2,5 % de inflación.',
  },
  {
    q: '¿Cuánto dinero me quita una comisión TER del 1,75 % frente a un 0,20 %?',
    a: 'Las comisiones se descuentan cada año sobre todo el capital acumulado, frenando el interés compuesto. Con 5.000 € iniciales y 300 €/mes al 8 % bruto, un fondo indexado con 0,20 % de TER alcanza 196.052 € en 20 años y 480.880 € en 30 años, frente a 160.188 € y 348.622 € en un fondo tradicional al 1,75 %: una diferencia de 35.864 € a 20 años y 132.258 € a 30 años.',
  },
  {
    q: '¿Conviene elegir fondos de acumulación o de distribución?',
    a: 'Para aprovechar el interés compuesto a largo plazo suele preferirse un fondo indexado de acumulación, porque reinvierte automáticamente los dividendos dentro del propio fondo sin tributar en cada cobro. En países como España, además, los fondos indexados traspasables permiten cambiar de fondo sin pagar impuestos por plusvalías hasta el reembolso final.',
  },
  {
    q: '¿Es mejor invertir todo de golpe o hacer aportaciones mensuales (DCA)?',
    a: 'Invertir mediante aportaciones periódicas mensuales (Dollar-Cost Averaging o DCA) encaja con el ahorro del sueldo mensual, evita intentar adivinar el mejor día para entrar y compra más participaciones cuando la bolsa cae y menos cuando sube.',
  },
  {
    q: '¿Cuál es la diferencia entre un fondo indexado y un ETF?',
    a: 'Ambos replican un índice (como MSCI World o S&P 500) con comisiones bajas. La diferencia principal es operativa y fiscal: los ETFs cotizan en bolsa en tiempo real durante la sesión, mientras que los fondos indexados tradicionales se suscriben a valor liquidativo diario y en jurisdicciones como España permiten traspasos sin tributación inmediata.',
  },
];

export const IndexFundsArticleEs: React.FC<ArticleEsProps> = ({ onNavigate }) => {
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
            <span>Simulación: <strong>TER + Inflación</strong></span>
            <span>•</span>
            <span>Actualizado: <strong>Diciembre 2026</strong></span>
          </div>
        </div>

        <div>
          <div className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider mb-2">
            <BookOpen className="w-4 h-4" />
            <span>Guía de Inversión Indexada a Largo Plazo</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Por qué un simulador de fondos indexados debe incluir comisiones (TER) e inflación
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            La mayoría de las calculadoras genéricas de interés compuesto muestran una cifra optimista porque asumen cero
            comisiones y olvidan la pérdida de poder adquisitivo. Cuando inviertes en <strong>fondos indexados</strong> o ETFs
            sobre índices como el MSCI World o el S&amp;P 500, tu rentabilidad neta real depende de la rentabilidad bruta del
            mercado menos el <strong>TER (Total Expense Ratio)</strong> del fondo y la <strong>inflación</strong>.
          </p>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
            Este simulador compara al instante cuánto acumulas en un fondo indexado de bajo coste (por ejemplo 0,20 % TER) frente
            a un fondo bancario tradicional (1,75 % TER), y calcula el valor real equivalente en dinero de hoy.
          </p>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Para sacar el máximo partido a la simulación, prueba tres escenarios de rentabilidad bruta (conservador al 6 %, base al
            8 % y optimista al 10 %) y compara siempre la columna de <strong>Valor Real</strong>: esa cifra te indica cuántas
            cosas podrás comprar realmente con tu patrimonio en el futuro descontando la subida de precios.
          </p>
        </div>
      </section>

      {/* Tabla comparativa indexado vs tradicional */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Ejemplo trabajado: 5.000 € iniciales + 300 €/mes al 8 % bruto anual
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Con <strong>5.000 € de inicio</strong> y <strong>300 €/mes</strong> durante 30 años, tu aportación total acumulada es
          de 113.000 €. Observa cómo una diferencia anual del 1,55 % en comisiones se convierte en más de{' '}
          <strong>132.000 € de diferencia</strong> por efecto del interés compuesto negativo:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-semibold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="py-3 px-4">Horizonte</th>
                <th className="py-3 px-4">Aportado</th>
                <th className="py-3 px-4">Indexado (0,20% TER)</th>
                <th className="py-3 px-4">Fondo Banco (1,75% TER)</th>
                <th className="py-3 px-4">Ahorro en Comisiones</th>
                <th className="py-3 px-4">Valor Real (2,5% infl.)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-slate-700 dark:text-slate-300">
              <tr><td className="py-3 px-4 font-sans font-medium">5 años</td><td className="py-3 px-4">23.000 €</td><td className="py-3 px-4 font-bold">29.304 €</td><td className="py-3 px-4">27.895 €</td><td className="py-3 px-4 text-emerald-600 dark:text-emerald-400">+1.409 €</td><td className="py-3 px-4">25.901 €</td></tr>
              <tr><td className="py-3 px-4 font-sans font-medium">10 años</td><td className="py-3 px-4">41.000 €</td><td className="py-3 px-4 font-bold">65.156 €</td><td className="py-3 px-4">59.163 €</td><td className="py-3 px-4 text-emerald-600 dark:text-emerald-400">+5.993 €</td><td className="py-3 px-4">50.899 €</td></tr>
              <tr><td className="py-3 px-4 font-sans font-medium">15 años</td><td className="py-3 px-4">59.000 €</td><td className="py-3 px-4 font-bold">118.041 €</td><td className="py-3 px-4">101.866 €</td><td className="py-3 px-4 text-emerald-600 dark:text-emerald-400">+16.175 €</td><td className="py-3 px-4">81.503 €</td></tr>
              <tr><td className="py-3 px-4 font-sans font-medium">20 años</td><td className="py-3 px-4">77.000 €</td><td className="py-3 px-4 font-bold text-indigo-600 dark:text-indigo-400">196.052 €</td><td className="py-3 px-4">160.188 €</td><td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-bold">+35.864 €</td><td className="py-3 px-4">119.645 €</td></tr>
              <tr><td className="py-3 px-4 font-sans font-medium">25 años</td><td className="py-3 px-4">95.000 €</td><td className="py-3 px-4 font-bold">311.129 €</td><td className="py-3 px-4">239.839 €</td><td className="py-3 px-4 text-emerald-600 dark:text-emerald-400">+71.290 €</td><td className="py-3 px-4">167.820 €</td></tr>
              <tr className="bg-emerald-50/60 dark:bg-emerald-950/30 font-bold text-emerald-700 dark:text-emerald-300">
                <td className="py-3 px-4 font-sans">30 años</td><td className="py-3 px-4">113.000 €</td><td className="py-3 px-4">480.880 €</td><td className="py-3 px-4">348.622 €</td><td className="py-3 px-4">+132.258 €</td><td className="py-3 px-4">229.256 €</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Claves prácticas + Errores comunes + Fórmula */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Fórmula aplicada: rentabilidad neta tras TER e inflación
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Para evitar proyecciones irreales, el simulador descuenta la comisión anual del fondo (<em>TER</em>) mes a mes antes de
          capitalizar los rendimientos, y luego divide el capital nominal entre el factor acumulado de inflación:
        </p>
        <div className="p-4 rounded-2xl bg-slate-900 text-amber-300 font-mono text-xs sm:text-sm space-y-1.5 overflow-x-auto">
          <div>Tasa mensual neta = (Rentabilidad bruta − TER) ÷ 12 ÷ 100</div>
          <div>Valor real (hoy) = Capital nominal ÷ (1 + Inflación anual)^Años</div>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white pt-2">
          Qué revisar antes de elegir un fondo indexado
        </h2>
        <ul className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-5">
          <li><strong>Índice de referencia:</strong> un fondo MSCI World invierte en más de 1.400 empresas de 23 países desarrollados, mientras que el S&amp;P 500 concentra las 500 mayores empresas de Estados Unidos. Si quieres incluir países emergentes (China, India, Taiwán, Brasil), existe el índice MSCI ACWI o combinar MSCI World + Emerging Markets.</li>
          <li><strong>TER y comisiones de custodia:</strong> revisa tanto los gastos corrientes del fondo (TER entre 0,10 % y 0,30 %) como las posibles comisiones de custodia del bróker o banco, que pueden añadir un 0,30 % extra anual si no eliges una entidad competitiva.</li>
          <li><strong>Horizonte temporal:</strong> la renta variable indexada tiene sentido para dinero que no vayas a necesitar en al menos 7 a 10 años; para metas a corto plazo (como la entrada de una vivienda en 2 años) conlleva riesgo de vender en caídas.</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white pt-2">
          Errores frecuentes que reducen tu rentabilidad
        </h2>
        <ul className="space-y-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-5">
          <li><strong>Vender en pánico durante caídas del 20 %–35 %:</strong> las bolsas globales sufren retrocesos severos cada pocos años; retirar el dinero en mínimos consolida pérdidas y rompe la recuperación posterior.</li>
          <li><strong>Pagar un 1,5 % o 2 % en fondos bancarios que copian al índice:</strong> muchos fondos comercializados en sucursales tienen carteras muy parecidas a un índice mundial pero cobran comisiones seis o diez veces mayores.</li>
          <li><strong>Dejar de aportar cuando el mercado baja:</strong> precisamente en las caídas es cuando tus aportaciones mensuales compran más participaciones por el mismo dinero.</li>
        </ul>
      </section>

      {/* FAQs */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-xs uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          <span>Preguntas Frecuentes</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Preguntas frecuentes sobre fondos indexados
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
          Las simulaciones usan rentabilidades constantes ilustrativas; los mercados reales fluctúan cada año. Este contenido es
          informativo y no constituye asesoramiento financiero. Correcciones:{' '}
          <a href="mailto:contact@smartcalclab.com" className="text-indigo-600 dark:text-indigo-400 underline">
            contact@smartcalclab.com
          </a>.
        </p>
        <div className="flex flex-wrap gap-3">
          <NavLink lang="es" page="compound" onNavigate={nav} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium hover:border-indigo-500 transition-colors">
            <Calculator className="w-4 h-4 text-indigo-600" />
            <span>Calculadora de Interés Compuesto</span>
          </NavLink>
          <NavLink lang="es" page="loan" onNavigate={nav} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium hover:border-indigo-500 transition-colors">
            <Calculator className="w-4 h-4 text-blue-600" />
            <span>Calculadora de Préstamos e Hipotecas</span>
          </NavLink>
          <NavLink lang="es" page="salary" onNavigate={nav} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-medium hover:border-indigo-500 transition-colors">
            <Calculator className="w-4 h-4 text-emerald-600" />
            <span>Calculadora de Sueldo Neto</span>
          </NavLink>
        </div>
      </section>
    </article>
  );
};
