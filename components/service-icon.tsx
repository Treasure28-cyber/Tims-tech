import { Radio, RefreshCw, ShieldCheck, Wrench } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  'Flashing & Software Upgrades': RefreshCw,
  'Phone Repairs': Wrench,
  'FRP & Bypass Support': ShieldCheck,
  'Network Services': Radio,
};

export function ServiceIcon({ title, size = 28 }: { title: string; size?: number }) {
  const Icon = icons[title] || Wrench;
  return <Icon size={size} strokeWidth={2} aria-hidden="true" />;
}
