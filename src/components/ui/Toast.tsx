import React, { useEffect } from 'react';
import { Check, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
  actionLabel?: string;
  onAction?: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose, actionLabel, onAction }) => {
  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onClose, 4500);
    return () => window.clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-pill bg-cocoa text-cream px-5 py-3 shadow-float max-w-[92vw]"
    >
      <Check className="w-4 h-4 shrink-0 text-mint" aria-hidden="true" />
      <span className="text-caption font-medium">{message}</span>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="text-caption font-semibold underline underline-offset-2 text-gold hover:text-cream whitespace-nowrap"
        >
          {actionLabel}
        </button>
      )}
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="ml-1 p-1 rounded-full hover:bg-cream/10"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
};
