import React, { useState } from 'react';
import { X, UserCheck } from 'lucide-react';
import { AVATAR_PRESETS } from '../utils/storage';

export function AuthModal({ isOpen, onClose, users, onSelectUser, onRegisterUser }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('Student');
  const [avatar, setAvatar] = useState(AVATAR_PRESETS[3]);

  if (!isOpen) return null;

  const handleCreate = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    onRegisterUser({ name: name.trim(), role: role.trim() || 'Member', avatar });
    setName('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]">
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-zinc-900">Вход в аккаунт</h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-1 text-xs text-zinc-500">
          Выбери готовый профиль для теста команд или создай новый.
        </p>

        <div className="mt-3 space-y-2">
          {users.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => {
                onSelectUser(u.id);
                onClose();
              }}
              className="flex w-full items-center justify-between rounded-xl border border-zinc-200 px-3.5 py-2 text-left transition hover:border-zinc-900 hover:bg-stone-50"
            >
              <div className="flex items-center gap-2.5">
                <img
                  src={u.avatar}
                  alt={u.name}
                  className="h-8 w-8 rounded-full object-cover"
                />
                <div>
                  <div className="text-sm font-bold text-zinc-900">{u.name}</div>
                  <div className="text-xs text-zinc-500">{u.role}</div>
                </div>
              </div>
              <UserCheck className="h-4 w-4 text-zinc-400" />
            </button>
          ))}
        </div>

        <form onSubmit={handleCreate} className="mt-5 space-y-3 border-t border-zinc-100 pt-4">
          <div className="text-xs font-bold uppercase text-zinc-500">
            Новый пользователь
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Имя"
              className="rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
            />
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Роль"
              className="rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
            />
          </div>

          <div className="flex items-center gap-2">
            {AVATAR_PRESETS.map((url) => (
              <button
                key={url}
                type="button"
                onClick={() => setAvatar(url)}
                className={`rounded-full p-0.5 transition ${
                  avatar === url ? 'ring-2 ring-zinc-900' : 'opacity-65 hover:opacity-100'
                }`}
              >
                <img src={url} alt="" className="h-7 w-7 rounded-full object-cover" />
              </button>
            ))}
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-zinc-900 py-2.5 text-sm font-bold text-white hover:bg-zinc-800"
          >
            Создать и войти
          </button>
        </form>
      </div>
    </div>
  );
}