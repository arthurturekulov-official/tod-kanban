import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Check, Trash2, Pencil, ArrowLeft, ArrowRight, GripVertical } from 'lucide-react';
import { getTagStyle } from '../utils/storage';

const PRIORITY_STYLE = {
  Low: 'bg-emerald-100 text-emerald-800',
  Medium: 'bg-amber-100 text-amber-800',
  High: 'bg-rose-600 text-white',
};

const STATUS_FLOW = ['todo', 'in-progress', 'completed'];

export function TaskCard({
  task,
  isTeamMode = false,
  teamMembers = [],
  currentUser,
  onToggleCompleteUser,
  onDeleteTask,
  onEditTask,
  onMoveTask,
  isOverlay = false,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    disabled: isOverlay,
  });

  const style = isOverlay
    ? undefined
    : {
        transform: CSS.Transform.toString(transform),
        transition,
      };

  const completedIds = task.completedBy || [];
  const totalMembers = Math.max(teamMembers.length, 1);
  const completedUsers = teamMembers.filter((m) => completedIds.includes(m.id));
  const isDoneByMe = currentUser ? completedIds.includes(currentUser.id) : false;

  const statusIdx = STATUS_FLOW.indexOf(task.status);
  const prevStatus = statusIdx > 0 ? STATUS_FLOW[statusIdx - 1] : null;
  const nextStatus =
    statusIdx >= 0 && statusIdx < STATUS_FLOW.length - 1
      ? STATUS_FLOW[statusIdx + 1]
      : null;

  return (
    <div
      ref={isOverlay ? undefined : setNodeRef}
      style={style}
      className={`rounded-2xl border border-zinc-200 bg-white p-3.5 shadow-sm transition ${
        isOverlay ? 'card-dragging border-zinc-900' : 'hover:border-zinc-300'
      } ${isDragging && !isOverlay ? 'opacity-35' : 'opacity-100'}`}
    >
      <div className="flex items-center justify-between gap-1.5">
        <div className="flex items-center gap-1.5">
          {!isOverlay && (
            <button
              type="button"
              {...attributes}
              {...listeners}
              style={{ touchAction: 'none' }}
              title="Потяни для переноса"
              className="cursor-grab rounded-md p-1.5 text-zinc-400 active:cursor-grabbing hover:bg-zinc-100 hover:text-zinc-700"
            >
              <GripVertical className="h-4 w-4" />
            </button>
          )}
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              PRIORITY_STYLE[task.priority] || PRIORITY_STYLE.Low
            }`}
          >
            {task.priority}
          </span>
        </div>

        {!isOverlay && (
          <div className="flex items-center gap-0.5">
            {prevStatus && onMoveTask && (
              <button
                type="button"
                onClick={() => onMoveTask(task.id, prevStatus)}
                title="Влево"
                className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 lg:hidden"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            )}
            {nextStatus && onMoveTask && (
              <button
                type="button"
                onClick={() => onMoveTask(task.id, nextStatus)}
                title="Вправо"
                className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 lg:hidden"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
            {onEditTask && (
              <button
                type="button"
                onClick={() => onEditTask(task)}
                title="Редактировать"
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-amber-50 hover:text-amber-700"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
            )}
            {onDeleteTask && (
              <button
                type="button"
                onClick={() => onDeleteTask(task.id)}
                title="Удалить"
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}
      </div>

      <h4 className="mt-2 break-words text-sm font-semibold leading-snug text-zinc-900">
        {task.title}
      </h4>

      {task.tags?.length > 0 && (
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {task.tags.map((tag) => {
            const s = getTagStyle(tag);
            return (
              <span
                key={tag}
                style={{ backgroundColor: s.bg, color: s.text }}
                className="rounded-md px-2 py-0.5 text-xs font-semibold"
              >
                {tag}
              </span>
            );
          })}
        </div>
      )}

      <div className="mt-3 flex items-center justify-between gap-2 pt-1">
        <span className="text-xs font-medium text-zinc-400">{task.date}</span>

        {isTeamMode ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleCompleteUser?.(task.id)}
              className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition ${
                isDoneByMe
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-100 text-zinc-700 hover:bg-emerald-50 hover:text-emerald-700'
              }`}
            >
              <Check className="h-3.5 w-3.5" />
              <span>
                {completedIds.length}/{totalMembers}
              </span>
            </button>

            <div className="flex -space-x-2">
              {completedUsers.map((member) => (
                <img
                  key={member.id}
                  src={member.avatar}
                  alt={member.name}
                  title={`Выполнил: ${member.name}`}
                  className="h-6 w-6 rounded-full border-2 border-white object-cover"
                />
              ))}
            </div>
          </div>
        ) : (
          currentUser && (
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="h-7 w-7 rounded-full border border-zinc-200 object-cover"
            />
          )
        )}
      </div>
    </div>
  );
}