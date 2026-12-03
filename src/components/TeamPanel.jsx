import React, { useState } from 'react';
import { Copy, Check, UserPlus, Users, LogOut } from 'lucide-react';

export function TeamPanel({
  teams,
  users,
  currentUser,
  activeTeamId,
  onSelectTeam,
  onCreateTeam,
  onJoinByCode,
  onLeaveTeam,
}) {
  const [newTeamName, setNewTeamName] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [copiedCode, setCopiedCode] = useState('');

  const myTeams = currentUser
    ? teams.filter((t) => t.memberIds.includes(currentUser.id))
    : [];
  const activeTeam =
    myTeams.find((t) => t.id === activeTeamId) || myTeams[0] || null;
  const members = activeTeam
    ? users.filter((u) => activeTeam.memberIds.includes(u.id))
    : [];

  const handleCopy = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(''), 1500);
  };

  const submitCreate = (e) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;
    onCreateTeam(newTeamName.trim());
    setNewTeamName('');
  };

  const submitJoin = (e) => {
    e.preventDefault();
    if (!inviteCode.trim()) return;
    onJoinByCode(inviteCode.trim().toUpperCase());
    setInviteCode('');
  };

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center gap-1.5 text-sm font-bold text-zinc-700">
            <Users className="h-4 w-4 text-indigo-600" />
            Мои команды:
          </span>
          {myTeams.length > 0 ? (
            myTeams.map((team) => (
              <button
                key={team.id}
                type="button"
                onClick={() => onSelectTeam(team.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  activeTeam?.id === team.id
                    ? 'bg-zinc-900 text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {team.name}
              </button>
            ))
          ) : (
            <span className="text-xs font-medium text-zinc-400">
              Вы пока не состоите ни в одной команде
            </span>
          )}
        </div>

        {activeTeam && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900">
              <span>Код: {activeTeam.code}</span>
              <button
                type="button"
                onClick={() => handleCopy(activeTeam.code)}
                className="rounded-md p-1 hover:bg-amber-100"
                title="Скопировать код"
              >
                {copiedCode === activeTeam.code ? (
                  <Check className="h-3.5 w-3.5 text-emerald-700" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {onLeaveTeam && (
              <button
                type="button"
                onClick={() => onLeaveTeam(activeTeam.id)}
                className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100"
                title="Покинуть команду"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Выйти</span>
              </button>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
        <form onSubmit={submitCreate} className="flex gap-2">
          <input
            type="text"
            value={newTeamName}
            onChange={(e) => setNewTeamName(e.target.value)}
            placeholder="Название новой команды..."
            className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
          />
          <button
            type="submit"
            className="shrink-0 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-zinc-800"
          >
            Создать
          </button>
        </form>

        <form onSubmit={submitJoin} className="flex gap-2">
          <input
            type="text"
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value)}
            placeholder="Код приглашения (TEAM-2026)"
            className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm uppercase outline-none focus:border-zinc-900"
          />
          <button
            type="submit"
            className="flex shrink-0 items-center gap-1 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-700"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Войти
          </button>
        </form>

        <div className="flex items-center justify-between rounded-xl bg-stone-50 px-3.5 py-2">
          <span className="text-xs font-semibold text-zinc-600">
            Участников: {members.length}
          </span>
          <div className="flex -space-x-2">
            {members.map((m) => (
              <img
                key={m.id}
                src={m.avatar}
                alt={m.name}
                title={`${m.name} (${m.role})`}
                className="h-7 w-7 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}