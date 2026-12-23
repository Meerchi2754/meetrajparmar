"use client";

import { useRef, type ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  // Distances and positions are fractions of the positioned parent's size.
  onPickUp?: (left: number) => void; // the button's left edge when pressed
  onMove: (dx: number, dy: number) => void; // from where it was picked up
  onRelease: (x: number, y: number) => void;
  onAbort: () => void;
  onActivate: () => void; // a tap, a click or the keyboard
};

const MIN_DISTANCE = 5; // smaller movements count as a click

const parentRect = (el: HTMLElement) => (el.offsetParent ?? el).getBoundingClientRect();

// How far along its parent an element's left edge is, even while it is animated.
export const leftOf = (el: HTMLElement) => {
  const rect = parentRect(el);
  return (el.getBoundingClientRect().left - rect.left) / rect.width;
};

// A button that can also be dragged, with a mouse, pen or finger.
const DragButton = ({ onPickUp, onMove, onRelease, onAbort, onActivate, ...props }: Props) => {
  const start = useRef<{ x: number; y: number } | null>(null);
  const moved = useRef(false);

  return (
    <button
      type="button"
      {...props}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = { x: e.clientX, y: e.clientY };
        moved.current = false;
        onPickUp?.(leftOf(e.currentTarget));
      }}
      onPointerMove={(e) => {
        if (!start.current) return;
        const dx = e.clientX - start.current.x;
        const dy = e.clientY - start.current.y;
        if (!moved.current && Math.hypot(dx, dy) < MIN_DISTANCE) return;
        moved.current = true;
        const rect = parentRect(e.currentTarget);
        onMove(dx / rect.width, dy / rect.height);
      }}
      onPointerUp={(e) => {
        if (start.current && moved.current) {
          const rect = parentRect(e.currentTarget);
          onRelease((e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height);
        }
        start.current = null;
      }}
      onPointerCancel={() => {
        start.current = null;
        onAbort();
      }}
      onClick={(e) => {
        // `detail` is 0 for the keyboard; a drag also ends in a click, so skip that.
        if (e.detail === 0 || !moved.current) onActivate();
      }}
    />
  );
};

export default DragButton;
