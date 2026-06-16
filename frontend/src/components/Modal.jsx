export default function Modal({ open, title, onClose, children, footer }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-sm">
      <div className="bg-paper w-full max-w-lg rounded-card shadow-card border border-ink/10
                      max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-ink/10">
          <h2 className="font-display font-bold text-xl">{title}</h2>
          <button onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-ink/5 flex items-center justify-center text-ink-soft">
            ✕
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
        {footer && <div className="px-6 py-4 border-t border-ink/10 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}
