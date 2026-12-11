import React from 'react';
import { CheckSquare, Users, Plus, LogIn, LogOut } from 'lucide-react';

export function Navbar({
  activeTab,
  onChangeTab,
  currentUser,
  onOpenAuth,
  onLogout,
  onOpenCreateTask,
  activeTeamName,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#fbf6ec]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3">
        <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#d96b38] to-amber-500 text-white shadow-sm">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 sm:h-5 sm:w-5"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="4.5" height="15" rx="1.5" />
              <rect x="9.75" y="4" width="4.5" height="10" rx="1.5" />
              <rect x="16.5" y="4" width="4.5" height="13" rx="1.5" />
            </svg>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-base sm:text-lg font-extrabold tracking-tight text-zinc-900">
              Tasker
            </span>
            {activeTab === 'teams' && activeTeamName && (
              <span className="hidden sm:inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                {activeTeamName}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 md:order-3">
          {currentUser && (
            <button
              type="button"
              onClick={onOpenCreateTask}
              className="flex items-center gap-1.5 rounded-xl bg-[#d96b38] px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#c35a29] active:scale-[0.98]"
            >
              <Plus className="h-4 w-4" />
              <span>Задача</span>
            </button>
          )}

          {currentUser ? (
            <div className="flex items-center gap-2 rounded-full border border-stone-200 bg-white py-1 pl-1.5 pr-2.5">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="h-6 w-6 sm:h-7 sm:w-7 rounded-full object-cover"
              />
              <span className="max-w-[80px] truncate text-xs sm:text-sm font-semibold text-zinc-800">
                {currentUser.name}
              </span>
              <button
                type="button"
                onClick={onLogout}
                title="Выйти"
                className="rounded-full p-1 text-zinc-400 transition hover:bg-rose-50 hover:text-rose-600"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 rounded-xl border border-zinc-900 bg-zinc-900 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-zinc-800"
            >
              <LogIn className="h-4 w-4" />
              Войти
            </button>
          )}
        </div>

        <nav className="order-3 md:order-2 flex w-full md:w-auto items-center gap-1.5 rounded-2xl bg-[#f3ead8] p-1">
          <button
            type="button"
            onClick={() => onChangeTab('personal')}
            className={`flex flex-1 md:flex-initial items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${
              activeTab === 'personal'
                ? 'bg-white text-zinc-900 shadow-sm'
                : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            <CheckSquare className="h-4 w-4 text-orange-500" />
            Личный задачник
          </button>

          <button
            type="button"
            onClick={() => onChangeTab('teams')}
            className={`flex flex-1 md:flex-initial items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${
              activeTab === 'teams'
                ? 'bg-white text-zinc-900 shadow-sm'
                : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            <Users className="h-4 w-4 text-indigo-600" />
            Teams
          </button>
        </nav>
      </div>
    </header>
  );
}