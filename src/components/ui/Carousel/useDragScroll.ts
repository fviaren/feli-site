import { type MouseEvent, type PointerEvent, useRef } from "react";

// Below this, a press counts as a click, so a small wobble still zooms
const DRAG_THRESHOLD = 5;

type DragState = {
  pointerId: number;
  startX: number;
  startScroll: number;
  moved: boolean;
};

/**
 * Lets a mouse drag a scroll container sideways. Touch and trackpads scroll
 * natively, so only the mouse is handled. `onRelease` runs after a drag,
 * e.g. to settle on the nearest slide.
 */
export const useDragScroll = (onRelease: (track: HTMLElement) => void) => {
  const drag = useRef<DragState | null>(null);
  const suppressClick = useRef(false);

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) {
      return;
    }

    drag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScroll: event.currentTarget.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const state = drag.current;

    if (!state) {
      return;
    }

    const track = event.currentTarget;
    const distance = event.clientX - state.startX;

    if (!state.moved && Math.abs(distance) > DRAG_THRESHOLD) {
      state.moved = true;
      // Keeps the drag going even if the mouse leaves the track
      track.setPointerCapture(state.pointerId);
      // Set on the element directly, not through state: snapping and smooth
      // scrolling must be off before the next move, not after a re-render
      track.dataset.dragging = "";
    }

    if (state.moved) {
      track.scrollLeft = state.startScroll - distance;
    }
  };

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const state = drag.current;
    drag.current = null;

    if (!state?.moved) {
      return;
    }

    const track = event.currentTarget;
    delete track.dataset.dragging;
    suppressClick.current = true;
    onRelease(track);
  };

  // The browser still fires a click when a drag ends on an image; without
  // this, every drag would also open the lightbox
  const onClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      event.preventDefault();
      event.stopPropagation();
    }
  };

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: onPointerUp,
    onClickCapture,
  };
};
