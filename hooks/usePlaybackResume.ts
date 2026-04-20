import { useEffect, useCallback } from 'react';

interface PlaybackState {
  movieId: string;
  timestamp: number;
  duration: number;
  lastUpdated: number;
}

const STORAGE_KEY = 'tv-playback-history';
const SAVE_INTERVAL = 10000; // Save every 10 seconds

export const usePlaybackResume = (movieId: string | null) => {
  // Get saved playback position
  const getPlaybackState = useCallback((): PlaybackState | null => {
    if (typeof window === 'undefined') return null;
    try {
      const data = localStorage.getItem(`${STORAGE_KEY}-${movieId}`);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }, [movieId]);

  // Save playback position
  const savePlaybackState = useCallback(
    (timestamp: number, duration: number) => {
      if (typeof window === 'undefined' || !movieId) return;
      try {
        const state: PlaybackState = {
          movieId,
          timestamp,
          duration,
          lastUpdated: Date.now(),
        };
        localStorage.setItem(`${STORAGE_KEY}-${movieId}`, JSON.stringify(state));
      } catch {
        // Silently fail if storage is full
      }
    },
    [movieId]
  );

  // Clear playback state (for when video is finished)
  const clearPlaybackState = useCallback(() => {
    if (typeof window === 'undefined' || !movieId) return;
    try {
      localStorage.removeItem(`${STORAGE_KEY}-${movieId}`);
    } catch {
      // Silently fail
    }
  }, [movieId]);

  // Get resume time if within last 7 days
  const getResumeTime = useCallback((): number | null => {
    const state = getPlaybackState();
    if (!state) return null;

    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    if (state.lastUpdated < sevenDaysAgo) {
      clearPlaybackState();
      return null;
    }

    // Don't resume if at the very start or very end
    if (state.timestamp < 5 || state.timestamp > state.duration - 10) {
      return null;
    }

    return state.timestamp;
  }, [getPlaybackState, clearPlaybackState]);

  return {
    getPlaybackState,
    savePlaybackState,
    clearPlaybackState,
    getResumeTime,
  };
};

// Hook for tracking video playback and auto-saving
export const useVideoTracking = (videoRef: React.RefObject<HTMLVideoElement>, movieId: string | null) => {
  const { savePlaybackState, clearPlaybackState } = usePlaybackResume(movieId);

  const handleTimeUpdate = useCallback(() => {
    if (!videoRef.current || !movieId) return;

    // Capture current time and duration immediately
    const currentTime = videoRef.current.currentTime;
    const duration = videoRef.current.duration;

    // Schedule save with the captured values
    const saveTimer = setTimeout(() => {
      savePlaybackState(currentTime, duration);
    }, SAVE_INTERVAL);

    // Return cleanup function
    return () => clearTimeout(saveTimer);
  }, [videoRef, movieId, savePlaybackState]);

  const handleEnded = useCallback(() => {
    if (movieId) {
      clearPlaybackState();
    }
  }, [movieId, clearPlaybackState]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const wrappedTimeUpdate = () => {
      handleTimeUpdate();
    };

    video.addEventListener('timeupdate', wrappedTimeUpdate);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', wrappedTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, [videoRef, handleTimeUpdate, handleEnded]);
};
