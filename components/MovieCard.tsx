'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Movie } from '@/lib/api';

interface MovieCardProps {
  movie: Movie;
  isFocused?: boolean;
  onFocus?: () => void;
  tvId?: string;
}

export default function MovieCard({ movie, isFocused = false, onFocus, tvId }: MovieCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (isFocused && cardRef.current) {
      cardRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    }
  }, [isFocused]);

  return (
    <Link href={`/watch/${movie.id}`}>
      <div
        ref={cardRef}
        onClick={onFocus}
        className={`group relative aspect-[2/3] overflow-hidden rounded-lg transition-all duration-300 cursor-pointer ${
          isFocused
            ? 'ring-4 ring-accent scale-110 shadow-2xl shadow-accent/50'
            : 'hover:scale-105 hover:ring-2 hover:ring-accent/50 shadow-lg'
        }`}
      >
        {/* Poster Image */}
        <div className="relative w-full h-full bg-muted">
          <Image
            src={movie.posterUrl}
            alt={movie.title}
            fill
            className={`object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoadingComplete={() => setImageLoaded(true)}
            priority={isFocused}
          />
          {!imageLoaded && <div className="absolute inset-0 bg-gradient-to-b from-muted to-background animate-pulse" />}
        </div>

        {/* Overlay with info on focus */}
        {isFocused && (
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex flex-col justify-end p-6 text-white">
            <h3 className="text-3xl font-bold text-pretty mb-2">{movie.title}</h3>
            <div className="flex items-center gap-4 mb-3 text-lg">
              <span className="flex items-center gap-1">
                <span className="text-accent">★</span> {movie.rating}
              </span>
              <span className="text-muted-foreground">{movie.releaseYear}</span>
              <span className="text-muted-foreground">{Math.floor(movie.duration / 60)}m</span>
            </div>
            <div className="flex flex-wrap gap-2 mb-3">
              {movie.genres.slice(0, 3).map((genre) => (
                <span key={genre} className="text-sm px-3 py-1 bg-accent/20 text-accent rounded">
                  {genre}
                </span>
              ))}
            </div>
            <p className="text-base text-gray-200 line-clamp-2">{movie.description}</p>
          </div>
        )}

        {/* Rating badge on hover/focus */}
        <div
          className={`absolute top-3 right-3 text-2xl font-bold transition-all duration-300 ${
            isFocused ? 'opacity-100 scale-100' : 'opacity-60 group-hover:opacity-100'
          }`}
        >
          <div className="text-accent">{movie.rating}</div>
        </div>

        {/* Title overlay for non-focused state */}
        {!isFocused && (
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <h3 className="text-white font-bold text-sm line-clamp-2">{movie.title}</h3>
          </div>
        )}
      </div>
    </Link>
  );
}
