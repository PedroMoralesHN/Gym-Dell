import type { BacklogItem, MoscowPriority, Requirement } from '../../types/docs';

type BadgeProps = {
  children: string;
  tone?: 'neutral' | 'blue' | 'cyan' | 'green' | 'amber' | 'rose' | 'slate';
};

const toneClasses = {
  neutral: 'bg-white text-slate-700 ring-slate-200',
  blue: 'bg-blue-50 text-blue-700 ring-blue-100',
  cyan: 'bg-cyan-50 text-cyan-700 ring-cyan-100',
  green: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  amber: 'bg-amber-50 text-amber-700 ring-amber-100',
  rose: 'bg-rose-50 text-rose-700 ring-rose-100',
  slate: 'bg-slate-100 text-slate-600 ring-slate-200',
};

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold ring-1 ${toneClasses[tone]}`}>
      {children}
    </span>
  );
}

export function RequirementTypeBadge({ type }: { type: Requirement['type'] }) {
  return <Badge tone={type === 'Funcional' ? 'blue' : 'cyan'}>{type === 'Funcional' ? 'RF' : 'RNF'}</Badge>;
}

export function MoscowBadge({ priority }: { priority: MoscowPriority }) {
  const toneByPriority: Record<MoscowPriority, BadgeProps['tone']> = {
    Must: 'rose',
    Should: 'amber',
    Could: 'cyan',
    'Won\'t': 'slate',
  };

  return <Badge tone={toneByPriority[priority]}>{priority}</Badge>;
}

export function StatusBadge({ status }: { status: Requirement['status'] | BacklogItem['status'] }) {
  const toneByStatus: Record<string, BadgeProps['tone']> = {
    Validado: 'green',
    Pendiente: 'slate',
    'En revision': 'amber',
    'Por hacer': 'slate',
    'En progreso': 'amber',
    Listo: 'green',
  };

  return <Badge tone={toneByStatus[status] ?? 'neutral'}>{status}</Badge>;
}
