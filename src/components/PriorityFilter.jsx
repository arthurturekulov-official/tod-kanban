import React from 'react';

const OPTIONS = [
  {
    value: 'ALL',
    label: 'Все',
    activeClass: 'bg-zinc-900 text-white border-zinc-900',
    idleClass: 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400',
  },
  {
    value: 'Low',
    label: 'Низкий',
    activeClass: 'bg-emerald-600 text-white border-emerald-700 ring-2 ring-emerald-300',
    idleClass: 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100',
  },
  {
    value: 'Medium',
    label: 'Средний',
    activeClass: 'bg-amber-500 text-zinc-950 border-amber-600 ring-2 ring-amber-200',
    idleClass: 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100',
  },
  {
    value: 'High',
    label: 'Высокий',
    activeClass: 'bg-rose-600 text-white border-rose-700 ring-2 ring-rose-300',
    idleClass: 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100',
  },
];

export function PriorityFilter({ value = 'ALL', onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {OPTIONS.map((opt) => {
        const isActive = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition active:scale-95 ${
              isActive ? opt.activeClass : opt.idleClass
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}