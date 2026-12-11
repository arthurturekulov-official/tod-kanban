import React, { useEffect, useState } from 'react';
import { X, Tag } from 'lucide-react';
import { RECOMMENDED_TAGS, getTagStyle } from '../utils/storage';

export function TaskModal({ isOpen, onClose, onSaveTask, editingTask = null }) {

  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [status, setStatus] = useState('todo');
  const [selectedTags, setSelectedTags] = useState(['Web']);
  const [customTag, setCustomTag] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingTask) {
      setTitle(editingTask.title || '');
      setPriority(editingTask.priority || 'Medium');
      setStatus(editingTask.status || 'todo');
      setSelectedTags(editingTask.tags || []);
    } else {
      setTitle('');
      setPriority('Medium');
      setStatus('todo');
      setSelectedTags(['Web']);
    }
    setCustomTag('');
  }, [isOpen, editingTask]);

  if (!isOpen) return null;

  const toggleTag = (tagLabel) => {
    setSelectedTags((prev) =>
      prev.includes(tagLabel)
        ? prev.filter((t) => t !== tagLabel)
        : [...prev, tagLabel]
    );
  };

  const handleAddCustomTag = (e) => {
    e.preventDefault();
    const clean = customTag.trim();
    if (!clean) return;
    if (!selectedTags.some((t) => t.toLowerCase() === clean.toLowerCase())) {
      setSelectedTags((prev) => [...prev, clean]);
    }
    setCustomTag('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSaveTask(
      {
        title: title.trim(),
        priority,
        status,
        tags: selectedTags,
      },
      editingTask?.id || null
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 p-0 sm:p-4 backdrop-blur-[2px]">
      <div className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl sm:rounded-2xl border border-zinc-200 bg-white p-5 sm:p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-extrabold text-zinc-900">
            {editingTask ? 'Редактировать задачу' : 'Новая задача'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-zinc-500">
              Название задачи
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Например, сделать адаптив колонок"
              className="mt-1.5 w-full rounded-xl border border-zinc-200 px-3.5 py-2.5 text-sm outline-none focus:border-zinc-900"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-zinc-500">
                Приоритет
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
              >
                <option value="Low">Низкий</option>
                <option value="Medium">Средний</option>
                <option value="High">Высокий</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-zinc-500">
                Колонка
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
              >
                <option value="todo">К выполнению</option>
                <option value="in-progress">В работе</option>
                <option value="completed">Выполнено</option>
              </select>
            </div>
          </div>

          <div>
            <label className="flex items-center gap-1.5 text-xs font-bold uppercase text-zinc-500">
              <Tag className="h-3.5 w-3.5" />
              Рекомендуемые бейджики
            </label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {RECOMMENDED_TAGS.map((tag) => {
                const active = selectedTags.includes(tag.label);
                return (
                  <button
                    key={tag.label}
                    type="button"
                    onClick={() => toggleTag(tag.label)}
                    style={{
                      backgroundColor: active ? tag.bg : '#f4f4f5',
                      color: active ? tag.text : '#3f3f46',
                    }}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                      active ? 'ring-2 ring-zinc-900 ring-offset-1' : 'hover:opacity-85'
                    }`}
                  >
                    {tag.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-zinc-500">
              Свой бейджик
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                type="text"
                value={customTag}
                onChange={(e) => setCustomTag(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddCustomTag(e);
                }}
                placeholder="Введи любой тег..."
                className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-900"
              />
              <button
                type="button"
                onClick={handleAddCustomTag}
                className="shrink-0 rounded-xl bg-zinc-100 px-3.5 py-2 text-xs font-bold text-zinc-800 hover:bg-zinc-200"
              >
                Добавить
              </button>
            </div>

            {selectedTags.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {selectedTags.map((tag) => {
                  const s = getTagStyle(tag);
                  return (
                    <span
                      key={tag}
                      style={{ backgroundColor: s.bg, color: s.text }}
                      className="inline-flex items-center gap-1 rounded-md px-2.5 py-0.5 text-xs font-semibold"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => toggleTag(tag)}
                        className="opacity-80 hover:opacity-100"
                      >
                        ×
                      </button>
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-sm font-semibold text-zinc-600 hover:bg-zinc-100"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#d96b38] px-5 py-2 text-sm font-semibold text-white hover:bg-[#c35a29]"
            >
              {editingTask ? 'Сохранить' : 'Создать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}