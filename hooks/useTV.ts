import { useCallback, useEffect, useState } from 'react';

export type TVNavDirection = 'up' | 'down' | 'left' | 'right';
export type TVControlAction = 'select' | 'back' | 'menu' | 'info';

interface FocusableElement {
  id: string;
  element: HTMLElement;
}

export const useTV = () => {
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [focusables, setFocusables] = useState<Map<string, FocusableElement>>(new Map());

  // Register a focusable element
  const registerFocusable = useCallback((id: string, element: HTMLElement) => {
    setFocusables((prev) => {
      const newMap = new Map(prev);
      newMap.set(id, { id, element });
      return newMap;
    });

    // Auto-focus first element
    if (focusedId === null) {
      setFocusedId(id);
    }
  }, [focusedId]);

  // Unregister a focusable element
  const unregisterFocusable = useCallback((id: string) => {
    setFocusables((prev) => {
      const newMap = new Map(prev);
      newMap.delete(id);
      return newMap;
    });
  }, []);

  // Get position of element for navigation
  const getPosition = (element: HTMLElement) => {
    const rect = element.getBoundingClientRect();
    return {
      top: rect.top,
      left: rect.left,
      right: rect.right,
      bottom: rect.bottom,
      centerX: rect.left + rect.width / 2,
      centerY: rect.top + rect.height / 2,
    };
  };

  // Calculate distance between two elements
  const getDistance = (from: DOMRect, to: DOMRect): number => {
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    return Math.sqrt(dx * dx + dy * dy);
  };

  // Navigate in a direction
  const navigate = useCallback((direction: TVNavDirection) => {
    if (!focusedId || focusables.size === 0) return;

    const currentElement = focusables.get(focusedId)?.element;
    if (!currentElement) return;

    const currentRect = currentElement.getBoundingClientRect();
    let candidates: [string, number][] = [];

    focusables.forEach((focusable) => {
      if (focusable.id === focusedId) return;

      const rect = focusable.element.getBoundingClientRect();
      const isVisible = rect.width > 0 && rect.height > 0 && rect.top < window.innerHeight && rect.bottom > 0;

      if (!isVisible) return;

      let distance = Infinity;
      let shouldConsider = false;

      const centerX = currentRect.left + currentRect.width / 2;
      const centerY = currentRect.top + currentRect.height / 2;
      const targetCenterX = rect.left + rect.width / 2;
      const targetCenterY = rect.top + rect.height / 2;

      switch (direction) {
        case 'down':
          if (targetCenterY > centerY) {
            shouldConsider = true;
            distance = getDistance(currentRect, rect);
          }
          break;
        case 'up':
          if (targetCenterY < centerY) {
            shouldConsider = true;
            distance = getDistance(currentRect, rect);
          }
          break;
        case 'right':
          if (targetCenterX > centerX) {
            shouldConsider = true;
            distance = getDistance(currentRect, rect);
          }
          break;
        case 'left':
          if (targetCenterX < centerX) {
            shouldConsider = true;
            distance = getDistance(currentRect, rect);
          }
          break;
      }

      if (shouldConsider) {
        candidates.push([focusable.id, distance]);
      }
    });

    if (candidates.length > 0) {
      candidates.sort((a, b) => a[1] - b[1]);
      const nextId = candidates[0][0];
      setFocusedId(nextId);
      focusables.get(nextId)?.element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [focusedId, focusables]);

  // Handle keyboard events for TV remote simulation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault();
          navigate('up');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          navigate('down');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          navigate('left');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          navigate('right');
          break;
        case 'Enter':
          e.preventDefault();
          if (focusedId) {
            const element = focusables.get(focusedId)?.element;
            if (element) {
              element.click();
            }
          }
          break;
        case 'Escape':
          e.preventDefault();
          // Back action
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate, focusedId, focusables]);

  return {
    focusedId,
    setFocusedId,
    registerFocusable,
    unregisterFocusable,
    navigate,
  };
};
