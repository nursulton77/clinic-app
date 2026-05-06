import * as React from 'react';
import { cn } from '../../utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'success' | 'warning';
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.4)]',
        {
          'border-transparent bg-primary/10 text-primary hover:bg-primary/20': variant === 'default',
          'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80': variant === 'secondary',
          'border-transparent bg-destructive/10 text-destructive hover:bg-destructive/20': variant === 'destructive',
          'text-foreground border-foreground/20': variant === 'outline',
          'border-transparent bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25': variant === 'success',
          'border-transparent bg-amber-500/15 text-amber-600 hover:bg-amber-500/25': variant === 'warning',
        },
        className
      )}
      {...props}
    />
  );
}

export { Badge };
