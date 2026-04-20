'use client';

import { useEffect, useRef, useState } from 'react';
import { Movie } from '@/lib/api';
import MovieCard from './MovieCard';
import { useTV } from '@/hooks/useTV';

interface MoviesGridProps {
  movies: Movie[];
  onMovieSelect?: (movie: Movie) => void;
  isLoading?: boolean;
}

export default function MoviesGrid({ movies, onMovieSelect, isLoading = false }: MoviesGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const { focusedId, setFocusedId, registerFocusable, unregisterFocusable } = useTV();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Register all movie cards with TV navigation
  useEffect(() => {
    movies.forEach((movie, index) => {
      const element = document.getElementById(`movie-${movie.id}`);
      if (element) {
        registerFocusable(`movie-${movie.id}`, element);
      }
    });

    return () => {
      movies.forEach((movie) => {
        unregisterFocusable(`movie-${movie.id}`);
      });
    };
  }, [movies, registerFocusable, unregisterFocusable]);

  // Set first movie as focused when movies load
  useEffect(() => {
    if (movies.length > 0 && !focusedId) {
      setFocusedId(`movie-${movies[0].id}`);
    }
  }, [movies, focusedId, setFocusedId]);

  return (
    <div ref={gridRef} className="w-full">
      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 p-6">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="aspect-[2/3] bg-muted rounded-lg animate-pulse" />
          ))}
        </div>
      ) : movies.length === 0 ? (
        <div className="flex items-center justify-center h-96 text-center">
          <div>
            <p className="text-2xl text-muted-foreground mb-2">No movies found</p>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 p-6 auto-rows-max">
          {movies.map((movie, index) => (
            <div
              key={movie.id}
              id={`movie-${movie.id}`}
              onClick={() => onMovieSelect?.(movie)}
              onMouseEnter={() => {
                setHoveredIndex(index);
                setFocusedId(`movie-${movie.id}`);
              }}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <MovieCard movie={movie} isFocused={focusedId === `movie-${movie.id}`} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
