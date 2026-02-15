import { useEffect } from "react";

function getFocusable(container) {
  if (!container) return [];
  const selectors = [
    "a[href]",
    "button:not([disabled])",
    "textarea:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "[tabindex]:not([tabindex='-1'])",
  ];
  return Array.from(container.querySelectorAll(selectors.join(","))).filter(
    (el) => !el.hasAttribute("disabled") && !el.getAttribute("aria-hidden")
  );
}

export function useFocusTrap(isOpen, containerRef, initialFocusRef) {
  useEffect(() => {
    if (!isOpen) return;

    const container = containerRef?.current;
    if (!container) return;

    const previouslyFocused = document.activeElement;

    // Foco inicial
    const focusTarget = initialFocusRef?.current || getFocusable(container)[0];
    if (focusTarget && typeof focusTarget.focus === "function") {
      focusTarget.focus();
    }

    function onKeyDown(e) {
      if (e.key !== "Tab") return;

      const focusables = getFocusable(container);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown, true);

    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      // volta pro foco anterior
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, containerRef, initialFocusRef]);
}
