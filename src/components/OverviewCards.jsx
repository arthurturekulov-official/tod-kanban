import React from 'react';
import { CalendarClock, Hourglass, CheckCircle2 } from 'lucide-react';

export function OverviewCards({ stats, statusFilter = 'ALL', onSelectStatus }) {
  const cards = [
    {
      id: 'todo',
      title: 'К выполнению',
      count: stats.todo,
      icon: CalendarClock,
      bg: 'bg-[#f49ab2]',
    },
    {
      id: 'in-progress',
      title: 'В работе',
      count: stats.inProgress,
      icon: Hourglass,
      bg: 'bg-[#f6c85f]',
    },
    {
      id: 'completed',
      title: 'Выполнено',
      count: stats.completed,
      icon: CheckCircle2,
      bg: 'bg-[#5ec27a]',
    },
  ];

  return (
    <section className="space-y-2">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {cards.map(({ id, title, count, icon: Icon, bg }) => {
          const isSelected = statusFilter === id;
          const isDimmed = statusFilter !== 'ALL' && !isSelected;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectStatus?.(isSelected ? 'ALL' : id)}
              className={`rounded-2xl border-2 border-zinc-900 ${bg} p-5 text-left text-zinc-900 shadow-[0_4px_0_#18181b] transition hover:-translate-y-0.5 ${
                isSelected ? 'ring-4 ring-zinc-900/35 -translate-y-0.5' : ''
              } ${isDimmed ? 'opacity-65 hover:opacity-100' : ''}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-900 bg-white/80">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span>{title}</span>
                </div>
                {isSelected && (
                  <span className="rounded-full bg-zinc-900 px-2.5 py-0.5 text-[11px] font-bold text-white">
                    Фильтр
                  </span>
                )}
              </div>
              <div className="mt-3 text-4xl font-black tracking-tight">{count}</div>
            </button>
          );
        })}
      </div>

      {statusFilter !== 'ALL' && (
        <div className="flex items-center justify-between rounded-xl bg-white/80 px-3.5 py-2 text-xs font-semibold text-zinc-700 border border-zinc-200">
          <span>
            Активен фильтр по статусу: <strong>{statusFilter}</strong>
          </span>
          <button
            type="button"
            onClick={() => onSelectStatus?.('ALL')}
            className="font-bold text-amber-700 hover:underline"
          >
            Сбросить
          </button>
        </div>
      )}
    </section>
  );
}