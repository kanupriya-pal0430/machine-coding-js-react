import { useEffect, useRef, useState } from "react";

function Modal({ title, onClose, children }) {
  const ref = useRef(null);

  // showModal() gives us Escape and focus trap for free
  useEffect(() => ref.current.showModal(), []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()} // click outside
    >
      <div className="modal-body">
        <h3>{title}</h3>
        {children}
        <button onClick={() => ref.current.close()}>Close</button>
      </div>
    </dialog>
  );
}

export default function Demo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Open modal</button>
      {open && (
        <Modal title="Delete file?" onClose={() => setOpen(false)}>
          <p>Press Escape or click outside.</p>
        </Modal>
      )}
    </>
  );
}
