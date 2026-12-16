import React from 'react';
import { TOOL_NOTES } from '../data/calculatorNotes';

interface ToolRecordProps {
  toolId: string;
}

export const ToolRecord: React.FC<ToolRecordProps> = ({ toolId }) => {
  const note = TOOL_NOTES.find((item) => item.id === toolId);
  if (!note) return null;

  return (
    <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          What this calculator includes, and what it leaves out
        </h2>
        <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          The figures below come from the formula on this page. They are planning numbers, not a lender quote, a paycheck, or a diagnosis.
        </p>
      </div>
      <p className="font-mono text-sm leading-relaxed bg-slate-950 text-amber-200 rounded-xl p-4">
        {note.formula}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white mb-2">Included</h3>
          <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {note.does.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white mb-2">Left out</h3>
          <ul className="list-disc pl-5 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {note.doesNot.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div>
        <h3 className="font-bold text-slate-900 dark:text-white mb-2">{note.exampleTitle}</h3>
        <div className="space-y-2 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {note.example.map((para) => (
            <p key={para.slice(0, 40)}>{para}</p>
          ))}
        </div>
      </div>
      {note.table && (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="text-left text-slate-500">
                {note.table.headers.map((header) => (
                  <th key={header} className="py-2 px-3 font-semibold border-b border-slate-200 dark:border-slate-700">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {note.table.rows.map((row) => (
                <tr key={row.join('|')} className="border-b border-slate-100 dark:border-slate-800">
                  {row.map((cell) => (
                    <td key={cell} className="py-2 px-3 text-slate-700 dark:text-slate-300">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Sources:{' '}
        {note.sources.map((source, index) => (
          <span key={source.href}>
            {index > 0 ? ' · ' : ''}
            <a href={source.href} className="text-blue-600 dark:text-blue-400 hover:underline" target="_blank" rel="noreferrer">
              {source.label}
            </a>
          </span>
        ))}
      </p>
    </section>
  );
};
