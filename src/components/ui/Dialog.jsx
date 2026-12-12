import { useLayoutEffect, useId, useRef } from "react";
import { X } from "lucide-react";

export default function Dialog({ title, children, onDismiss }) {
  const ref = useRef(null);
  const id = useId();

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} aria-labelledby={id} className="app-dialog"
      onCancel={event => {event.preventDefault();onDismiss();}} onClick={event => {
        if (event.target === ref.current) onDismiss();
      }}>
      <div className="dialog-body">
        <div className="row mb-4">
          <h2 id={id} className="section-title flex-1">{title}</h2>
          <button className="icon-control" aria-label="Tutup" onClick={onDismiss}><X/></button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
