import { createContext, useCallback, useContext, useState } from "react";

const ToastContext = createContext();
const useToast = () => useContext(ToastContext);

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  // useCallback keeps the same function, so consumers don't re-render when a toast appears
  const showToast = useCallback((message) => {
    const id = crypto.randomUUID();
    setToasts((old) => [...old, { id, message }]);
    setTimeout(() => setToasts((old) => old.filter((t) => t.id !== id)), 3000);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className="toasts" aria-live="polite">
        {toasts.map((t) => <div key={t.id} className="toast">{t.message}</div>)}
      </div>
    </ToastContext.Provider>
  );
}

function SaveButton() {
  const showToast = useToast(); // works from any component
  return <button onClick={() => showToast("Saved!")}>Save</button>;
}

export default function Demo() {
  return (
    <ToastProvider>
      <SaveButton />
    </ToastProvider>
  );
}
