import { useToast } from '../context/ToastContext.jsx';

export default function ToastViewport() {
  const { toasts, removeToast } = useToast();

  return (
    <div className="toast-viewport" aria-live="polite">
      {toasts.map((toast) => (
        <button
          key={toast.id}
          className={`toast toast--${toast.type}`}
          type="button"
          onClick={() => removeToast(toast.id)}
        >
          <span>{toast.message}</span>
        </button>
      ))}
    </div>
  );
}
