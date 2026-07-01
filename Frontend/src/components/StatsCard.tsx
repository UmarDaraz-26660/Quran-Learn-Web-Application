import { ReactNode } from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  variant?: 'default' | 'teal' | 'gold' | 'success';
}

const variantClasses = {
  default: 'bg-card',
  teal: 'bg-teal-light',
  gold: 'bg-gold-light',
  success: 'bg-emerald-50',
};

const iconVariantClasses = {
  default: 'bg-muted text-muted-foreground',
  teal: 'gradient-teal text-primary-foreground',
  gold: 'gradient-gold text-primary-foreground',
  success: 'bg-emerald-100 text-emerald-700',
};

export function StatsCard({ title, value, icon: Icon, description, variant = 'default' }: StatsCardProps) {
  return (
    <div className={`${variantClasses[variant]} rounded-xl p-5 shadow-card hover:shadow-card-hover transition-shadow`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <p className="text-2xl font-bold mt-1 font-display">{value}</p>
          {description && <p className="text-xs text-muted-foreground mt-1">{description}</p>}
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${iconVariantClasses[variant]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
