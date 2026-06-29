import React, { useEffect } from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

/**
 * Toast displays dynamic slide-in/fade notifications.
 *
 * @param {object} props
 * @param {string} props.message - Text description
 * @param {'success'|'error'|'info'} [props.type='info'] - Style status
 * @param {function} props.onClose - Action to close toast
 * @param {number} [props.duration=5000] - Lifespan in milliseconds
 */
export default function Toast({ message, type = 'info', onClose, duration = 5000 }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  const iconMap = {
    success: <CheckCircle2 className="w-5 h-5 text-teal-400 shrink-0" />,
    error: <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0" />,
    info: <Info className="w-5 h-5 text-cosmic-purple shrink-0" />,
  };

  const borderMap = {
    success: 'border-teal-500/20 shadow-teal-950/20',
    error: 'border-rose-500/20 shadow-rose-950/20',
    info: 'border-purple-500/20 shadow-purple-950/20',
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-sm w-[calc(100vw-3rem)]">
      <div 
        className={`flex items-start space-x-3 p-4 border rounded-xl shadow-2xl bg-slate-950/90 backdrop-blur-xl transition-all duration-300 ${borderMap[type]}`}
      >
        {iconMap[type]}
        <div className="flex-1 text-sm font-medium text-slate-200 leading-snug break-all">
          {message}
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-200 transition-colors focus:outline-none shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
