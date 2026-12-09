import { AlertTriangle, Trash2, X } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({ isOpen, onConfirm, onCancel }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center p-4" dir="rtl">
      {/* Animated Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-red-600 rounded-full blur-3xl opacity-20 top-1/4 left-1/4 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-orange-500 rounded-full blur-3xl opacity-20 bottom-1/4 right-1/4"></div>
      </div>

      <div className="relative bg-gradient-to-br from-[#1F2937] via-[#111827] to-[#1F2937] rounded-3xl max-w-md w-full p-8 border-2 border-red-500/30 shadow-2xl shadow-red-500/20 animate-scale-in backdrop-blur-2xl">
        {/* Close Button */}
        <button
          onClick={onCancel}
          className="absolute top-4 left-4 w-10 h-10 bg-white/5 hover:bg-white/10 rounded-full flex items-center justify-center transition-all duration-300 group"
        >
          <X className="w-5 h-5 text-white/70 group-hover:text-white" />
        </button>

        {/* Icon with Glow Effect */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl blur-2xl opacity-60 animate-pulse"></div>
            <div className="relative bg-gradient-to-br from-red-500/20 to-orange-500/20 backdrop-blur-xl rounded-2xl p-6 border border-red-500/30">
              <AlertTriangle className="w-16 h-16 text-red-500" strokeWidth={2} />
            </div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-white text-2xl text-center mb-4 font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
          تحذير: حذف الحساب
        </h2>

        {/* Message */}
        <p className="text-white/70 text-center mb-6 leading-relaxed">
          هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
        </p>

        {/* Warning Box with Glassmorphism */}
        <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 backdrop-blur-xl rounded-2xl p-4 mb-8 border border-red-500/20">
          <div className="flex items-center justify-center gap-3">
            <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0" />
            <p className="text-sm text-red-300 font-medium">
              هذا الإجراء لا يمكن التراجع عنه
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onCancel}
            className="flex-1 bg-white/5 hover:bg-white/10 backdrop-blur-xl text-white rounded-2xl py-4 transition-all duration-300 border-2 border-white/10 hover:border-white/20 hover:scale-105 font-medium"
          >
            إلغاء
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-2xl py-4 transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-red-500/30 hover:shadow-2xl hover:shadow-red-500/40 hover:scale-105 border-2 border-red-500/50 font-medium"
          >
            <Trash2 className="w-5 h-5" />
            <span>حذف الحساب</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>
    </div>
  );
}