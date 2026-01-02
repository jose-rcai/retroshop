const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-dark-panel border-neon-purple text-neon-purple',
    console: 'bg-dark-panel border-neon-cyan text-neon-cyan',
    category: 'bg-dark-panel border-neon-magenta text-neon-magenta',
    success: 'bg-dark-panel border-neon-green text-neon-green',
    warning: 'bg-dark-panel border-neon-yellow text-neon-yellow',
    danger: 'bg-dark-panel border-neon-pink text-neon-pink',
  };

  return (
    <span
      className={`
        inline-block px-2 py-1 border-2 font-pixel text-xs uppercase
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
};

export default Badge;
