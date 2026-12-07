import React from 'react';
import { Language, PageId } from '../types';
import { HOME_NOTES, TOOL_NOTES } from '../data/calculatorNotes';

interface HomeValueSectionProps {
  currentLang: Language;
  onNavigate?: (page: PageId) => void;
}

const featured = ['loan', 'salary', 'bmi'] as const;

export const HomeValueSection: React.FC<HomeValueSectionProps> = ({ currentLang, onNavigate }) => {
  if (currentLang !== 'en') {
    const notes = HOME_NOTES[currentLang] ?? [];
    if (notes.length === 0) return null;
    return (
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          {currentLang === 'es' && 'Qué calculan realmente estas herramientas'}
          {currentLang === 'pt' && 'O que estas ferramentas realmente calculam'}
          {currentLang === 'fr' && 'Ce que ces outils calculent vraiment'}
          {currentLang === 'de' && 'Was diese Rechner tatsächlich ausrechnen'}
          {currentLang === 'ar' && 'ماذا تحسب هذه الأدوات فعلًا'}
          {currentLang === 'hi' && 'ये उपकरण वास्तव में क्या गणना करते हैं'}
        </h2>
        {notes.map((para) => (
          <p key={para.slice(0, 24)} className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {para}
          </p>
        ))}
        <a href="/methodology" className="inline-block text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
          {currentLang === 'es' && 'Fórmulas completas (inglés)'}
          {currentLang === 'pt' && 'Fórmulas completas (inglês)'}
          {currentLang === 'fr' && 'Formules complètes (anglais)'}
          {currentLang === 'de' && 'Vollständige Formeln (Englisch)'}
          {currentLang === 'ar' && 'الصيغ الكاملة (بالإنجليزية)'}
          {currentLang === 'hi' && 'पूरे सूत्र (अंग्रेज़ी)'}
        </a>
      </section>
    );
  }

  const cards = featured.map((id) => TOOL_NOTES.find((note) => note.id === id)!);

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Worked examples from the same formulas
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2 max-w-3xl leading-relaxed">
          These figures come from the calculators on this site. The salary tool does not look up a tax bracket. The mortgage PMI line is a flat 0.6% estimate. BMI is the WHO adult ratio, not a diagnosis.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {cards.map((note) => (
          <article
            key={note.id}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3"
          >
            <h3 className="font-bold text-slate-900 dark:text-white">{note.exampleTitle}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{note.example[0]}</p>
            <a href={note.path} className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
              Open {note.name}
            </a>
          </article>
        ))}
      </div>
      {onNavigate && (
        <button
          type="button"
          onClick={() => onNavigate('methodology')}
          className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
        >
          Read every formula, limitation, and source
        </button>
      )}
    </section>
  );
};
