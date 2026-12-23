"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { PixelClose } from "./PixelIcons";

type Props = {
  title: string;
  onClose: () => void;
  // Focused first when there is a real keyboard; on phones it would pop up the on-screen one.
  initialFocus?: RefObject<HTMLElement | null>;
  className?: string;
  children: ReactNode;
};

// A modal that is open for as long as it is rendered.
const PixelDialog = ({ title, onClose, initialFocus, className = "", children }: Props) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
    if (window.matchMedia("(hover: hover)").matches) initialFocus?.current?.focus();
  }, [initialFocus]);

  return (
    <dialog
      ref={ref}
      className={`pixel-dialog ${className}`.trim()}
      aria-label={title}
      onClose={onClose}
      // A click on the dialog element itself is a click on the backdrop.
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="dialog-body">
        <h2>{title}</h2>
        {children}
        <button
          type="button"
          className="dialog-close"
          onClick={() => ref.current?.close()}
          aria-label="Close"
        >
          <PixelClose />
        </button>
      </div>
    </dialog>
  );
};

export default PixelDialog;
