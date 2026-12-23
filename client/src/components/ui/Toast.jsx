import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';

const ToastContext = createContext(null);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((toast) => {
    const id = Date.now() + Math.random();
    const newToast = { id, ...toast, duration: toast.duration ?? 4000 };
    setToasts(prev => [...prev, newToast]);
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const success = useCallback((title, description, opts = {}) => 
    addToast({ type: 'success', title, description, ...opts }), [addToast]);
  const error = useCallback((title, description, opts = {}) => 
    addToast({ type: 'error', title, description, ...opts }), [addToast]);
  const info = useCallback((title, description, opts = {}) => 
    addToast({ type: 'info', title, description, ...opts }), [addToast]);

  useEffect(() => {
    toasts.forEach(toast => {
      if (!toast.timer && toast.duration > 0) {
        const timer = setTimeout(() => removeToast(toast.id), toast.duration);
        setToasts(prev => prev.map(t => t.id === toast.id ? { ...t, timer } : t));
      }
    });
  }, [toasts, removeToast]);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast, success, error, info }}>
      {children}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onRemove={() => removeToast(toast.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

const TYPE_STYLES = {
  success: 'bg-brand-forest border-brand-forest',
  error: 'bg-[#C0504D] border-[#C0504D]',
  info: 'bg-brand-muted-green border-brand-muted-green',
};

const TYPE_ICONS = {
  success: 'CheckCircle2',
  error: 'AlertCircle',
  info: 'Info',
};

const Toast = ({ toast, onRemove }) => {
  const Icon = TYPE_ICONS[toast.type] || 'Info';
  const typeStyle = TYPE_STYLES[toast.type] || TYPE_STYLES.info;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, x: 30 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className={`pointer-events-auto flex items-center gap-3 px-5 py-4 rounded-md border text-white shadow-lg backdrop-blur-sm min-w-[320px] ${typeStyle}`}
    >
      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
        <span className="text-[10px]">{Icon === 'CheckCircle2' ? '✓' : Icon === 'AlertCircle' ? '!' : 'i'}</span>
      </div>
      <div className="flex-1 min-w-0">
        {toast.title && (
          <h4 className="text-sm font-semibold leading-tight">{toast.title}</h4>
        )}
        {toast.description && (
          <p className="text-xs opacity-90 mt-1 leading-snug">{toast.description}</p>
        )}
      </div>
      <button
        onClick={onRemove}
        className="flex-shrink-0 w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
      >
        <span className="text-[10px] font-bold">✕</span>
      </button>
    </motion.div>
  );
};
