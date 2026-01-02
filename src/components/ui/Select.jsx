import { forwardRef } from 'react';

const Select = forwardRef(({
  label,
  error,
  options = [],
  placeholder = 'Select an option',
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
      <select
        ref={ref}
        className={`
          w-full bg-dark-card text-white font-retro text-lg px-4 py-2
          border-2 border-neon-purple/50
          focus:border-neon-purple focus:shadow-neon-purple focus:outline-none
          transition-all duration-200
          cursor-pointer
          ${error ? 'border-neon-magenta' : ''}
          ${className}
        `}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-xs font-retro text-neon-magenta">{error}</p>
      )}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;
