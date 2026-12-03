import React from 'react';
import { CheckCircle2, Info, AlertTriangle, XCircle, RotateCcw } from 'lucide-react';

const STYLES = {
  success: 'border-emerald-500 bg-emerald-600 text-white',
  info: 'border-sky-500 bg-sky-600 text-white',
  warning: 'border-amber-500 bg-amber-500 text-zinc-950',
  danger: 'border-rose-500 bg-rose-600 text-white',
};

const ICONS = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  danger: XCircle,
};

export function ToastContainer({ toasts }) {
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2.5">
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type] || Info;
        return (
          <div
            key={toast.id}
            className={`toast-enter pointer-events-auto flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-semibold shadow-lg ${
              STYLES[toast.type] || STYLES.info
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{toast.message}</span>
            {toast.action && (
              <button
                type="button"
                onClick={toast.action.onClick}
                className="ml-1 inline-flex items-center gap-1 rounded-lg bg-white/20 px-2.5 py-1 text-xs font-extrabold text-white transition hover:bg-white/30 active:scale-95"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {toast.action.label}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}