import { useEffect } from 'react';
import { X } from 'lucide-react';
import siteConfig from '../data/siteConfig.json';
import { QuoteForm } from './QuoteForm';

interface QuoteModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export function QuoteModal({ isOpen, initialService, onClose }: QuoteModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#051836]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] overflow-y-auto">
        <div className="bg-[#082452] px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <h2 id="quote-modal-title" className="text-xl font-bold text-white">
              {siteConfig.quoteModal.title}
            </h2>
            <p className="mt-1 text-sm text-slate-200">
              {siteConfig.quoteModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <QuoteForm initialService={initialService} compact />
        </div>
      </div>
    </div>
  );
}
