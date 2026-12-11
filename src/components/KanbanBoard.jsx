import React, { useEffect, useRef, useState } from 'react';
import {
  DndContext,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useDroppable,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TaskCard } from './TaskCard';

const COLUMNS = [
  { id: 'todo', title: 'К выполнению' },
  { id: 'in-progress', title: 'В работе' },
  { id: 'completed', title: 'Выполнено' },
];
function Column({ column, tasks, isTargetPreview, children }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  const highlighted = isTargetPreview || isOver;

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-1 flex-col rounded-2xl border-2 p-3.5 transition-colors duration-150 lg:p-4 ${
        highlighted
          ? 'border-sky-500 bg-sky-100/80 ring-2 ring-sky-400/40'
          : 'border-zinc-200/90 bg-white/80'
      }`}
    >
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-zinc-900">{column.title}</h3>
          {highlighted && (
            <span className="rounded-full bg-sky-600 px-2 py-0.5 text-[10px] font-bold text-white">
              Сюда
            </span>
          )}
        </div>
        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-bold text-zinc-600">
          {tasks.length}
        </span>
      </div>
      <div className="flex min-h-[260px] flex-1 flex-col gap-3 lg:min-h-[380px]">
        {children}
      </div>
    </div>
  );
}

export function KanbanBoard({
  tasks,
  onMoveTask,
  onDeleteTask,
  onEditTask,
  isTeamMode = false,
  teamMembers = [],
  currentUser,
  onToggleCompleteUser,
}) {
  const [activeTask, setActiveTask] = useState(null);
  const [mobileCol, setMobileCol] = useState('todo');
  const [hoverSide, setHoverSide] = useState(null); // 'left' | 'right' | null
  const [previewColId, setPreviewColId] = useState(null);

  const leftZoneRef = useRef(null);
  const rightZoneRef = useRef(null);
  const hoverSideRef = useRef(null);

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 120, tolerance: 6 },
    })
  );

  const getCyclicColId = (fromStatus, side) => {
    const idx = COLUMNS.findIndex((c) => c.id === fromStatus);
    if (idx === -1) return null;
    const delta = side === 'left' ? -1 : 1;
    const nextIdx = (idx + delta + COLUMNS.length) % COLUMNS.length;
    return COLUMNS[nextIdx].id;
  };

  const setSide = (side, currentStatus) => {
    hoverSideRef.current = side;
    setHoverSide(side);
    if (side && currentStatus) {
      setPreviewColId(getCyclicColId(currentStatus, side));
    } else {
      setPreviewColId(null);
    }
  };

  useEffect(() => {
    if (!activeTask) {
      setSide(null, null);
      return;
    }

    const detectSide = (clientX, clientY) => {
      const leftRect = leftZoneRef.current?.getBoundingClientRect();
      const rightRect = rightZoneRef.current?.getBoundingClientRect();

      const inLeft =
        leftRect &&
        clientX >= leftRect.left - 10 &&
        clientX <= leftRect.right + 14 &&
        clientY >= leftRect.top - 14 &&
        clientY <= leftRect.bottom + 14;

      const inRight =
        rightRect &&
        clientX >= rightRect.left - 14 &&
        clientX <= rightRect.right + 10 &&
        clientY >= rightRect.top - 14 &&
        clientY <= rightRect.bottom + 14;

      if (inLeft) return 'left';
      if (inRight) return 'right';
      return null;
    };

    const onTouchMove = (e) => {
      const touch = e.touches[0];
      if (touch) setSide(detectSide(touch.clientX, touch.clientY), activeTask.status);
    };

    const onPointerMove = (e) => {
      setSide(detectSide(e.clientX, e.clientY), activeTask.status);
    };

    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [activeTask]);

  const handleDragStart = ({ active }) => {
    const found = tasks.find((t) => t.id === active.id);
    if (found) {
      setActiveTask(found);
      setMobileCol(found.status);
    }
    setSide(null, null);
  };

  const handleDragOver = ({ over }) => {
    if (!activeTask || hoverSideRef.current) return;
    if (!over) {
      setPreviewColId(null);
      return;
    }
    const overTask = tasks.find((t) => t.id === over.id);
    const hoveredStatus = COLUMNS.some((c) => c.id === over.id)
      ? over.id
      : overTask?.status || null;

    setPreviewColId(hoveredStatus);
  };

  const handleDragEnd = ({ active, over }) => {
    const currentTask = activeTask;
    const droppedOnSide = hoverSideRef.current;

    setActiveTask(null);
    setSide(null, null);
    setPreviewColId(null);

    if (!currentTask) return;

    if (droppedOnSide) {
      const nextStatus = getCyclicColId(currentTask.status, droppedOnSide);
      if (nextStatus) {
        onMoveTask(active.id, nextStatus);
        setMobileCol(nextStatus);
        return;
      }
    }

    if (!over) {
      setMobileCol(currentTask.status);
      return;
    }

    const overTask = tasks.find((t) => t.id === over.id);
    const targetStatus = COLUMNS.some((c) => c.id === over.id)
      ? over.id
      : overTask?.status || currentTask.status;

    if (targetStatus) {
      onMoveTask(active.id, targetStatus);
      setMobileCol(targetStatus);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      {activeTask && (
        <>
          <div
            ref={leftZoneRef}
            className={`fixed left-2 top-1/2 z-50 flex h-14 w-11 -translate-y-1/2 items-center justify-center rounded-2xl border-2 transition lg:hidden ${
              hoverSide === 'left'
                ? 'scale-110 border-sky-700 bg-sky-500 text-white shadow-lg'
                : 'border-zinc-900/80 bg-white/95 text-zinc-900 shadow-md'
            }`}
          >
            <ChevronLeft className="h-6 w-6" />
          </div>

          <div
            ref={rightZoneRef}
            className={`fixed right-2 top-1/2 z-50 flex h-14 w-11 -translate-y-1/2 items-center justify-center rounded-2xl border-2 transition lg:hidden ${
              hoverSide === 'right'
                ? 'scale-110 border-sky-700 bg-sky-500 text-white shadow-lg'
                : 'border-zinc-900/80 bg-white/95 text-zinc-900 shadow-md'
            }`}
          >
            <ChevronRight className="h-6 w-6" />
          </div>
        </>
      )}

      <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-[#f3ead8] p-1 lg:hidden">
        {COLUMNS.map((col) => {
          const count = tasks.filter((t) => t.status === col.id).length;
          const active = mobileCol === col.id;
          const isPreview = previewColId === col.id && !active;

          return (
            <button
              key={col.id}
              type="button"
              onClick={() => setMobileCol(col.id)}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
                isPreview
                  ? 'bg-sky-100 text-sky-900 ring-2 ring-sky-500'
                  : active
                    ? 'bg-white text-zinc-900 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              <span>{col.title}</span>
              <span className="rounded-full bg-zinc-100 px-1.5 py-0.5 text-[10px]">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
        {COLUMNS.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col.id);
          const hiddenOnMobile = col.id !== mobileCol ? 'hidden lg:flex' : 'flex';

          return (
            <div key={col.id} className={hiddenOnMobile}>
              <Column
                column={col}
                tasks={colTasks}
                isTargetPreview={previewColId === col.id}
              >
                <SortableContext
                  items={colTasks.map((t) => t.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {colTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      isTeamMode={isTeamMode}
                      teamMembers={teamMembers}
                      currentUser={currentUser}
                      onToggleCompleteUser={onToggleCompleteUser}
                      onDeleteTask={onDeleteTask}
                      onEditTask={onEditTask}
                      onMoveTask={(id, nextStatus) => {
                        onMoveTask(id, nextStatus);
                        setMobileCol(nextStatus);
                      }}
                    />
                  ))}
                </SortableContext>
              </Column>
            </div>
          );
        })}
      </div>

      <DragOverlay dropAnimation={{ duration: 180, easing: 'ease-out' }}>
        {activeTask ? (
          <TaskCard
            task={activeTask}
            isTeamMode={isTeamMode}
            teamMembers={teamMembers}
            currentUser={currentUser}
            isOverlay
          />
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}