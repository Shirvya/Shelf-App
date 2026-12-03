import { useEffect } from "react";


export default function Toast({ toast, onUndo, onDismiss }) {
  useEffect(() => {
    if (!toast) return undefined;

    const timer = window.setTimeout(onDismiss, 8000);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  return (
    <div id="toast" className={"toast" + (toast ? " is-on" : "")} role="status" aria-live="polite">
      <span id="toastText">{toast ? toast.text : ""}</span>
      <button type="button" id="undoBtn" onClick={onUndo}>
        Undo
      </button>
    </div>
  );
}
