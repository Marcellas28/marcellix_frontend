'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import VideoPlayer from '@/components/VideoPlayer';
import { Movie, getMockMovies } from '@/lib/api';
import Link from 'next/link';

export default function WatchPage() {
  const params = useParams();
  const router = useRouter();
  const movieId = params.id as string;
  const [movie, setMovie] = useState<Movie | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [relatedMovies, setRelatedMovies] = useState<Movie[]>([]);

  // Load movie details
  useEffect(() => {
    const loadMovie = async () => {
      try {
        const data = getMockMovies(1);
        const foundMovie = data.movies.find((m) => m.id === movieId);
        if (foundMovie) {
          setMovie(foundMovie);
          // Get related movies from same genres
          const allMovies = getMockMovies(1).movies;
          const related = allMovies.filter(
            (m) =>
              m.id !== movieId &&
              m.genres.some((g) => foundMovie.genres.includes(g))
          );
          setRelatedMovies(related.slice(0, 6));
        }
      } catch (error) {
        console.error('[v0] Failed to load movie:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadMovie();
  }, [movieId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent" />
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-4">
        <p className="text-2xl text-foreground">Movie not found</p>
        <Link href="/" className="text-accent hover:text-accent/80 transition-colors text-lg">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Video Player Container */}
      <div className="relative w-full bg-black" style={{ paddingBottom: '56.25%' }}>
        <div className="absolute inset-0">
          <VideoPlayer
            src={movie.videoUrl}
            poster={movie.backdropUrl}
            title={movie.title}
            movieId={movie.id}
            onBack={() => router.back()}
          />
        </div>
      </div>

      {/* Movie Details */}
      <div className="bg-background px-6 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Title and Basic Info */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">{movie.title}</h1>
            <div className="flex items-center gap-6 text-lg flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-accent text-2xl">★</span>
                <span className="text-foreground font-semibold">{movie.rating}</span>
                <span className="text-muted-foreground">/10</span>
              </div>
              <div className="text-muted-foreground">{movie.releaseYear}</div>
              <div className="text-muted-foreground">{Math.floor(movie.duration / 60)}h {movie.duration % 60}m</div>
              <div className="flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <span key={genre} className="px-3 py-1 bg-primary/20 text-primary rounded-lg text-sm">
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">About</h2>
            <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">{movie.description}</p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-12 flex-wrap">
            <button
              onClick={() => {
                const container = document.querySelector('[style*="paddingBottom"]');
                const player = container?.querySelector('video') as HTMLVideoElement;
                if (player) {
                  player.play();
                }
              }}
              className="px-8 py-3 bg-accent text-accent-foreground text-lg font-bold rounded-lg hover:bg-accent/90 transition-colors"
            >
              Continue Watching
            </button>
            <button className="px-8 py-3 bg-primary/20 text-primary text-lg font-bold rounded-lg hover:bg-primary/30 transition-colors">
              Add to Favorites
            </button>
            <button className="px-8 py-3 bg-primary/20 text-primary text-lg font-bold rounded-lg hover:bg-primary/30 transition-colors">
              Share
            </button>
          </div>

          {/* Related Movies */}
          {relatedMovies.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">Similar Movies</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {relatedMovies.map((relatedMovie) => (
                  <Link
                    key={relatedMovie.id}
                    href={`/watch/${relatedMovie.id}`}
                    className="group relative aspect-[2/3] overflow-hidden rounded-lg hover:scale-105 transition-transform"
                  >
                    <img
                      src={relatedMovie.posterUrl}
                      alt={relatedMovie.title}
                      className="w-full h-full object-cover group-hover:brightness-125 transition-all"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-4xl text-white">▶</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
                      <p className="text-white font-semibold text-sm line-clamp-2">{relatedMovie.title}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
