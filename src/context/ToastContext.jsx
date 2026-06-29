import { createContext, useContext, useState } from "react";

const ToastContext = createContext();

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState("");

  function showToast(message) {
    setToast(message);

    setTimeout(() => {
      setToast("");
    }, 1200);
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {toast && (
        <div className="toast-global">
          {toast}
        </div>
      )}
    </ToastContext.Provider>
  );
}