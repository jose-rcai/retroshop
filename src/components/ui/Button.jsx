import { Loader2 } from 'lucide-react';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'font-pixel text-xs uppercase tracking-wider transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2';

  const variants = {
    primary: 'bg-neon-purple text-white hover:shadow-neon-purple border-2 border-neon-purple hover:scale-105',
    secondary: 'bg-transparent text-neon-cyan border-2 border-neon-cyan hover:bg-neon-cyan hover:text-dark-bg hover:shadow-neon-cyan',
    danger: 'bg-transparent text-neon-magenta border-2 border-neon-magenta hover:bg-neon-magenta hover:text-dark-bg hover:shadow-neon-magenta',
    ghost: 'bg-transparent text-white border-2 border-white/30 hover:border-white hover:shadow-inner-glow',
  };

  const sizes = {
    sm: 'px-3 py-1.5',
    md: 'px-4 py-2',
    lg: 'px-6 py-3',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
};

export default Button;
