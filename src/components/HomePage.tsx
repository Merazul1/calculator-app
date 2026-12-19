import React, { useState } from 'react';
import { ToolId, Language, PageId } from '../types';
import { TRANSLATIONS, LANGUAGES } from '../translations';
import { GUIDES } from '../data/guides';
import { ToolCard } from './ToolCard';
import { AdSlot } from './AdSlot';
import { Search, Sparkles, Globe2, BookOpen, ArrowRight } from 'lucide-react';
import { HomeValueSection } from './HomeValueSection';

interface HomePageProps {
  currentLang: Language;
  onSelectTool: (id: ToolId) => void;
  onSelectLang: (lang: Language) => void;
  onSelectGuide?: (slug: string) => void;
  onNavigate?: (page: PageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ 
  currentLang, 
  onSelectTool, 
  onSelectLang,
  onSelectGuide,
  onNavigate,
}) => {
  const t = TRANSLATIONS[currentLang];
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'finance' | 'health' | 'daily'>('all');

  const toolIds: ToolId[] = ['loan', 'autoloan', 'currency', 'bmi', 'percentage', 'compound', 'salary'];

  // Filter tools based on search and category
  const filteredTools = toolIds.filter((id) => {
    const tool = t.tools[id];
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const matchesQuery =
      searchQuery.trim() === '' ||
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.seo.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-8 sm:py-12 max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-4 animate-in fade-in duration-300">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Formulas, worked examples, and the limits of each tool</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight sm:leading-none mb-4">
          {t.tagline}
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
          Seven free calculators for mortgages, car loans, salary, compound growth, currency, BMI, and percentages. Each page states the formula, a figure you can check by hand, and what the tool does not calculate.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto mb-6">
          <Search className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-12 rtl:pl-4 rtl:pr-12 pr-4 py-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 text-sm shadow-md focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
          {[
            { id: 'all', label: t.categories.all },
            { id: 'finance', label: t.categories.finance },
            { id: 'health', label: t.categories.health },
            { id: 'daily', label: t.categories.daily },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      <HomeValueSection currentLang={currentLang} onNavigate={onNavigate} />

      {/* Top Banner AdSlot */}
      <AdSlot currentLang={currentLang} format="leaderboard" />

      {/* Calculators Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            {selectedCategory === 'all' ? 'Popular Tools' : t.categories[selectedCategory]}
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'} available
          </span>
        </div>

        {filteredTools.length === 0 ? (
          <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              No calculators found matching &quot;{searchQuery}&quot;.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="mt-3 text-xs text-blue-600 font-bold hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((id) => (
              <ToolCard
                key={id}
                id={id}
                currentLang={currentLang}
                onSelect={onSelectTool}
              />
            ))}
          </div>
        )}

        {currentLang === 'es' && onNavigate && (
          <div className="mt-6 p-5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Nuevo Simulador Español
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                Calculadora de Fondos Indexados (TER + Inflación)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                Compara MSCI World / S&amp;P 500 (0,20 % TER) frente a fondos bancarios tradicionales (1,75 %) año por año.
              </p>
            </div>
            <a
              href="/es/calculadora-fondos-indexados"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                onNavigate('indexfunds');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold whitespace-nowrap transition-colors"
            >
              <span>Abrir Simulador</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </section>

      {/* Featured Educational Guides & Research Hub */}
      <section className="space-y-6 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-1">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Publisher Research &amp; Knowledge Hub</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Featured Calculation &amp; Financial Guides
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
              Mathematical breakdowns, public formula references, and step-by-step practical guides written by Merazul Khan.
            </p>
          </div>
          {onNavigate && (
            <button
              onClick={() => onNavigate('guides')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Explore All {GUIDES.length} Guides</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDES.map((guide) => (
            <article
              key={guide.slug}
              className="flex flex-col justify-between p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-blue-700 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-400 dark:text-slate-500 mb-3">
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-900 font-medium">
                    {guide.category}
                  </span>
                  <span>{guide.readTime}</span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2 leading-snug">
                  {guide.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 mb-4">
                  {guide.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end text-xs">
                <button
                  onClick={() => onSelectGuide ? onSelectGuide(guide.slug) : (onNavigate && onNavigate('guides'))}
                  className="font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Middle AdSlot */}
      <AdSlot currentLang={currentLang} format="in-article" />

      {currentLang === 'en' && (
        <section className="space-y-8">
          {/* Direct Answer Question-Style Headings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                How accurate are SmartCalcLab&apos;s online calculators?
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                SmartCalcLab calculators use standard published formulas (amortization, WHO BMI bands, and a flat tax rate you enter for salary) and run in your browser, so your inputs are not sent to our servers. Every principal-and-interest mortgage calculation matches published amortization tables to the cent.
              </p>
            </article>

            <article className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                How do I calculate a monthly mortgage payment with PITI?
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Multiply your loan principal by the monthly amortization factor, then add one-twelfth of annual property taxes, homeowners insurance, and PMI. For a $400,000 home with 20% down at 6.5% over 30 years, principal and interest is $2,022.62 per month.
              </p>
            </article>

            <article className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                How is net take-home salary estimated from gross pay?
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Net pay is calculated as gross salary multiplied by (1 − income tax rate − social contribution rate). Using the US preset of 15% tax and 7.65% FICA, a $60,000 gross salary nets $46,410 per year or $3,867.50 per month.
              </p>
            </article>
          </div>

          {/* Frequently Asked Questions */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Are SmartCalcLab calculators free to use?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Yes. All 7 calculators and educational guides on SmartCalcLab are 100% free with no account, subscription, or usage limits.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Do SmartCalcLab tools store or upload my financial data?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  No. Every calculation runs client-side in your browser, so your income, loan amounts, and health inputs never leave your device.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Where do live currency exchange rates come from?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  The Currency Converter fetches mid-market reference rates from Frankfurter (European Central Bank data) with an automatic fallback feed when needed.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Which pages are written in Spanish?
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  The mortgage calculator, the compound-interest calculator, and the index-fund calculator have full Spanish explanations. Salary, auto loan, currency, BMI, and percentage pages are published in English so the site is not a set of thin translated copies.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Multilingual Market Selector Banner */}
      <section className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-8 text-white shadow-xl">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-blue-300 text-xs font-bold uppercase tracking-wider">
            <Globe2 className="w-4 h-4" />
            <span>English and Spanish</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            English site, with three Spanish guides
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Spanish covers the loan calculator, compound interest, and index funds. The other tools stay in English, with the formula and a worked example on each page.
          </p>

          <div className="grid grid-cols-2 gap-3 pt-4 max-w-md mx-auto">
            {LANGUAGES.filter((lang) => lang.code === 'en' || lang.code === 'es').map((lang) => (
              <button
                key={lang.code}
                onClick={() => onSelectLang(lang.code)}
                className={`p-3.5 rounded-2xl border text-left rtl:text-right transition-all cursor-pointer ${
                  currentLang === lang.code
                    ? 'bg-blue-600/40 border-blue-400 shadow-md'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="text-2xl mb-1">{lang.flag}</div>
                <div className="font-bold text-sm text-white">{lang.nativeName}</div>
                <div className="text-[11px] text-slate-400 truncate">{lang.region}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
