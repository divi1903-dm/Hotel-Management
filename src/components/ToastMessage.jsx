import { useEffect } from "react";

function ToastMessage({ message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [message]);

  if (!message) return null;

  return <div className="toast">{message}</div>;
}

export default ToastMessage;