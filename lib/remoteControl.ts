/**
 * TV Remote Control Key Mapping
 * Supports both traditional keyboard and TV remote keycodes
 */

export const REMOTE_KEYS = {
  // Navigation
  UP: ['ArrowUp', 'w', 'W'],
  DOWN: ['ArrowDown', 's', 'S'],
  LEFT: ['ArrowLeft', 'a', 'A'],
  RIGHT: ['ArrowRight', 'd', 'D'],

  // Controls
  SELECT: ['Enter', ' '],
  BACK: ['Escape', 'Backspace'],
  MENU: ['m', 'M'],
  INFO: ['i', 'I'],

  // Playback
  PLAY_PAUSE: [' ', 'k', 'K'],
  STOP: ['x', 'X'],
  REWIND: ['ArrowLeft', ','],
  FORWARD: ['ArrowRight', '.'],
  SKIP_NEXT: ['n', 'N'],
  SKIP_PREV: ['p', 'P'],

  // Volume
  VOLUME_UP: ['ArrowUp'],
  VOLUME_DOWN: ['ArrowDown'],
  MUTE: ['m', 'M'],

  // Display
  FULLSCREEN: ['f', 'F'],
  EXIT_FULLSCREEN: ['Escape'],

  // Playback Speed
  SPEED_UP: ['>', 'Shift+.'],
  SPEED_DOWN: ['<', 'Shift+,'],
};

export type RemoteAction =
  | 'navigate-up'
  | 'navigate-down'
  | 'navigate-left'
  | 'navigate-right'
  | 'select'
  | 'back'
  | 'menu'
  | 'info'
  | 'play-pause'
  | 'stop'
  | 'rewind'
  | 'forward'
  | 'skip-next'
  | 'skip-prev'
  | 'volume-up'
  | 'volume-down'
  | 'mute'
  | 'fullscreen'
  | 'exit-fullscreen'
  | 'speed-up'
  | 'speed-down';

export const getRemoteAction = (key: string): RemoteAction | null => {
  // Check all remote keys
  for (const [action, keys] of Object.entries(REMOTE_KEYS)) {
    if ((keys as string[]).includes(key)) {
      // Convert action name to kebab-case
      const kebabAction = action
        .replace(/([A-Z])/g, (m) => `-${m.toLowerCase()}`)
        .toLowerCase();
      return kebabAction as RemoteAction;
    }
  }
  return null;
};

// Check if a key is a navigation key
export const isNavigationKey = (key: string): boolean => {
  return (
    REMOTE_KEYS.UP.includes(key) ||
    REMOTE_KEYS.DOWN.includes(key) ||
    REMOTE_KEYS.LEFT.includes(key) ||
    REMOTE_KEYS.RIGHT.includes(key)
  );
};

// Get navigation direction
export const getNavigationDirection = (key: string): 'up' | 'down' | 'left' | 'right' | null => {
  if (REMOTE_KEYS.UP.includes(key)) return 'up';
  if (REMOTE_KEYS.DOWN.includes(key)) return 'down';
  if (REMOTE_KEYS.LEFT.includes(key)) return 'left';
  if (REMOTE_KEYS.RIGHT.includes(key)) return 'right';
  return null;
};
