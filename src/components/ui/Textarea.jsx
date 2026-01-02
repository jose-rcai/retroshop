import { forwardRef } from 'react';

const Textarea = forwardRef(({
  label,
  error,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block font-pixel text-xs text-neon-cyan mb-2 uppercase tracking-wider">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        className={`
          w-full bg-dark-card text-white font-retro text-lg px-4 py-2
          border-2 border-neon-purple/50
          focus:border-neon-purple focus:shadow-neon-purple focus:outline-none
          transition-all duration-200
          placeholder:text-gray-500
          resize-vertical min-h-[120px]
          ${error ? 'border-neon-magenta' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1 text-xs font-retro text-neon-magenta">{error}</p>
      )}
    </div>
  );
});

Textarea.displayName = 'Textarea';

export default Textarea;
