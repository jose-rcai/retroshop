import { useEffect } from 'react';
import { X } from 'lucide-react';
import Button from './Button';

const Modal = ({ isOpen, onClose, title, children, className = '' }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div
        className={`
          relative bg-dark-bg border-4 border-neon-purple
          shadow-neon-purple max-w-2xl w-full max-h-[90vh] overflow-y-auto
          ${className}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b-2 border-neon-purple/30">
          <h2 className="text-2xl font-pixel text-neon-cyan uppercase">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="text-white hover:text-neon-purple transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
