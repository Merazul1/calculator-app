import React from 'react';
import { PageId } from '../../types';
import { METHOD_INTRO, METHOD_UPDATED, TOOL_NOTES } from '../../data/calculatorNotes';
import { BookOpen, ExternalLink } from 'lucide-react';

interface MethodologyProps {
  onNavigate: (page: PageId) => void;
}

export const Methodology: React.FC<MethodologyProps> = ({ onNavigate }) => {
  return (
    <article className="max-w-4xl mx-auto space-y-8 text-slate-700 dark:text-slate-300">
      <header className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Formula record</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          How the calculators work
        </h1>
        <p className="text-sm text-slate-500">
          Written by Merazul Khan. Last checked against the calculator code on {METHOD_UPDATED}.
        </p>
        {METHOD_INTRO.map((para) => (
          <p key={para.slice(0, 24)} className="text-base leading-relaxed">
            {para}
          </p>
        ))}
      </header>

      {TOOL_NOTES.map((note) => (
        <section
          key={note.id}
          id={note.id}
          className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{note.name}</h2>
            <a href={note.path} className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline">
              Open the calculator
            </a>
          </div>
          <p className="font-mono text-sm leading-relaxed bg-slate-950 text-amber-200 rounded-xl p-4">
            {note.formula}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">What it includes</h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
                {note.does.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white mb-2">What it leaves out</h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed">
                {note.doesNot.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white mb-2">{note.exampleTitle}</h3>
            <div className="space-y-2 text-sm leading-relaxed">
              {note.example.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
          </div>
          {note.table && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="text-left text-slate-500">
                    {note.table.headers.map((header) => (
                      <th key={header} className="py-2 pr-4 font-semibold border-b border-slate-200 dark:border-slate-700">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {note.table.rows.map((row) => (
                    <tr key={row.join('|')} className="font-mono text-slate-800 dark:text-slate-200">
                      {row.map((cell) => (
                        <td key={cell} className="py-2 pr-4 border-b border-slate-100 dark:border-slate-800">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <ul className="text-sm space-y-1">
            {note.sources.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline"
                >
                  {source.label}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="bg-slate-50 dark:bg-slate-800 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-700 space-y-3 text-sm leading-relaxed">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">What changed in December 2026</h2>
        <p>
          The salary pages used to say the calculator applied 2026 federal brackets, Publication 15-T, and a separate 401(k) line. The calculator applies the two rates you type. The pages now say that.
        </p>
        <p>
          The mortgage guide table listed the first month’s interest next to a year-end balance. It now shows interest and principal for the full year on a $320,000 loan at 6.5% for 30 years.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('guides')}
          className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
        >
          Read the longer guides
        </button>
      </section>
    </article>
  );
};
