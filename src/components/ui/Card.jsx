const Card = ({
  children,
  className = '',
  hover = false,
  scanline = false,
  ...props
}) => {
  return (
    <div
      className={`
        bg-dark-card border-2 border-neon-purple/30 p-6
        ${hover ? 'hover:border-neon-purple hover:shadow-neon-purple transition-all duration-300 cursor-pointer' : ''}
        ${scanline ? 'scanline' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
