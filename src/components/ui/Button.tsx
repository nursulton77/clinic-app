import * as React from 'react';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', isLoading, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={isLoading || props.disabled}
        className={cn(
          'inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold ring-offset-background transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]',
          {
            'bg-gradient-to-b from-primary to-primary/90 text-primary-foreground shadow-[0_2px_10px_-3px_rgba(var(--primary),0.5),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_6px_20px_-4px_rgba(var(--primary),0.6)] hover:-translate-y-[1px] border border-primary/20': variant === 'default',
            'bg-gradient-to-b from-destructive to-destructive/90 text-destructive-foreground shadow-sm hover:shadow-md hover:-translate-y-[1px]': variant === 'destructive',
            'border-2 border-input bg-transparent hover:bg-accent/50 hover:text-accent-foreground hover:border-primary/30': variant === 'outline',
            'bg-secondary/60 text-secondary-foreground hover:bg-secondary/80 shadow-sm': variant === 'secondary',
            'hover:bg-accent/60 hover:text-accent-foreground': variant === 'ghost',
            'text-primary underline-offset-4 hover:underline': variant === 'link',
            'h-11 px-5 py-2': size === 'default',
            'h-9 rounded-lg px-4': size === 'sm',
            'h-12 rounded-xl px-8 text-base': size === 'lg',
            'h-11 w-11': size === 'icon',
          },
          className
        )}
        {...props}
      >
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';

export { Button };
