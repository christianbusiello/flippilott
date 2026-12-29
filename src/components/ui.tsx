import { ReactNode } from 'react';
import { TranslationKey } from '@/lib/i18n';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-navy-800 bg-navy-900/60 ${className}`}>
      {children}
    </div>
  );
}

export function StatCard({ label, value, accent = false, sub }: { label: string; value: string; accent?: boolean; sub?: string }) {
  return (
    <Card className="p-4 sm:p-5">
      <p className="text-xs font-medium uppercase tracking-wide text-navy-300">{label}</p>
      <p className={`mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight ${accent ? 'text-emerald-400' : 'text-white'}`}>{value}</p>
      {sub && <p className="mt-1 text-xs text-navy-300">{sub}</p>}
    </Card>
  );
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  className = '',
  disabled = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'danger' | 'outline';
  type?: 'button' | 'submit';
  className?: string;
  disabled?: boolean;
}) {
  const styles = {
    primary: 'bg-emerald-500 text-navy-950 hover:bg-emerald-400 font-semibold shadow-lg shadow-emerald-500/20',
    outline: 'border border-navy-700 text-white hover:bg-navy-800 font-medium',
    ghost: 'text-navy-300 hover:text-white hover:bg-navy-800 font-medium',
    danger: 'border border-red-500/40 text-red-400 hover:bg-red-500/10 font-medium',
  }[variant];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed ${styles} ${className}`}
    >
      {children}
    </button>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-navy-300">{label}</span>
      {children}
    </label>
  );
}

export const inputClass =
  'w-full rounded-lg border border-navy-700 bg-navy-950 px-3 py-2 text-sm text-white placeholder-navy-400 outline-none transition-colors focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500';

export function Badge({ children, tone = 'emerald' }: { children: ReactNode; tone?: 'emerald' | 'navy' | 'red' | 'amber' }) {
  const tones = {
    emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    navy: 'bg-navy-800 text-navy-200 border-navy-700',
    red: 'bg-red-500/15 text-red-400 border-red-500/30',
    amber: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  }[tone];
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${tones}`}>
      {children}
    </span>
  );
}

export function PageHeader({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">{title}</h1>
        {sub && <p className="mt-1 text-sm text-navy-300">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 p-0 sm:p-4" onClick={onClose}>
      <div
        className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl border border-navy-700 bg-navy-900 p-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          <button onClick={onClose} className="rounded-lg p-1.5 text-navy-300 hover:bg-navy-800 hover:text-white transition-colors" aria-label="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Chart({ data, revenueLabel, profitLabel }: {
  data: { label: string; revenue: number; profit: number }[];
  revenueLabel: string;
  profitLabel: string;
}) {
  const max = Math.max(...data.map((d) => Math.max(d.revenue, d.profit)), 1);
  return (
    <div>
      <div className="flex items-end gap-2 sm:gap-4 h-44 sm:h-52">
        {data.map((d) => (
          <div key={d.label} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
            <div className="flex h-full w-full items-end justify-center gap-1">
              <div className="group relative flex h-full w-3 sm:w-4 items-end">
                <div
                  className="w-full rounded-t bg-gradient-to-t from-sky-600 to-sky-400 transition-all duration-300"
                  style={{ height: `${(d.revenue / max) * 100}%`, minHeight: d.revenue > 0 ? 3 : 0 }}
                />
                {d.revenue > 0 && (
                  <span className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-navy-800 px-1.5 py-0.5 text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    €{d.revenue.toFixed(0)}
                  </span>
                )}
              </div>
              <div className="group relative flex h-full w-3 sm:w-4 items-end">
                <div
                  className="w-full rounded-t bg-gradient-to-t from-emerald-700 to-emerald-400 transition-all duration-300"
                  style={{ height: `${(d.profit / max) * 100}%`, minHeight: d.profit > 0 ? 3 : 0 }}
                />
                {d.profit > 0 && (
                  <span className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-navy-800 px-1.5 py-0.5 text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    €{d.profit.toFixed(0)}
                  </span>
                )}
              </div>
            </div>
            <span className="text-[11px] text-navy-300">{d.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-center gap-4 text-xs text-navy-300">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-sky-400" />{revenueLabel}</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-emerald-400" />{profitLabel}</span>
      </div>
    </div>
  );
}
