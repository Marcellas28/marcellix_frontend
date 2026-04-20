'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import MoviesGrid from '@/components/MoviesGrid';
import KeyboardHints from '@/components/KeyboardHints';
import { Movie, getMockMovies } from '@/lib/api';
import Link from 'next/link';

interface SearchState {
  query: string;
  page: number;
  isLoading: boolean;
  movies: Movie[];
  total: number;
}

export default function Home() {
  const router = useRouter();
  const [searchState, setSearchState] = useState<SearchState>({
    query: '',
    page: 1,
    isLoading: false,
    movies: [],
    total: 0,
  });
  const [hasSearched, setHasSearched] = useState(false);

  // Load initial movies
  useEffect(() => {
    const loadInitialMovies = async () => {
      setSearchState((prev) => ({ ...prev, isLoading: true }));
      try {
        // Using mock data for development
        const data = getMockMovies(1);
        setSearchState((prev) => ({
          ...prev,
          movies: data.movies,
          total: data.total,
          isLoading: false,
        }));
      } catch (error) {
        console.error('[v0] Failed to load movies:', error);
        setSearchState((prev) => ({ ...prev, isLoading: false }));
      }
    };

    loadInitialMovies();
  }, []);

  // Search movies
  const handleSearch = useCallback(
    async (query: string) => {
      setSearchState((prev) => ({ ...prev, isLoading: true, page: 1, query }));
      setHasSearched(true);

      try {
        // Using mock data filtered by query
        const allMovies = getMockMovies(1).movies;
        let filtered = allMovies;

        if (query) {
          const lowerQuery = query.toLowerCase();
          filtered = allMovies.filter(
            (m) =>
              m.title.toLowerCase().includes(lowerQuery) ||
              m.description.toLowerCase().includes(lowerQuery) ||
              m.genres.some((g) => g.toLowerCase().includes(lowerQuery))
          );
        }

        setSearchState((prev) => ({
          ...prev,
          movies: filtered,
          total: filtered.length,
          isLoading: false,
        }));
      } catch (error) {
        console.error('[v0] Search failed:', error);
        setSearchState((prev) => ({ ...prev, isLoading: false }));
      }
    },
    []
  );

  // Handle movie selection
  const handleMovieSelect = useCallback(
    (movie: Movie) => {
      router.push(`/watch/${movie.id}`);
    },
    [router]
  );

  // Load more movies on scroll
  const handleLoadMore = useCallback(async () => {
    setSearchState((prev) => ({
      ...prev,
      isLoading: true,
      page: prev.page + 1,
    }));

    try {
      const data = getMockMovies(searchState.page + 1);
      setSearchState((prev) => ({
        ...prev,
        movies: [...prev.movies, ...data.movies],
        isLoading: false,
      }));
    } catch (error) {
      console.error('[v0] Load more failed:', error);
      setSearchState((prev) => ({ ...prev, isLoading: false }));
    }
  }, [searchState.page]);

  return (
    <div className="min-h-screen bg-background">
      <KeyboardHints />
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gradient-to-b from-background to-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between gap-6">
            <h1 className="text-3xl font-bold text-foreground">Marcellix Stream</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-lg">
            <Link href="/" className="text-foreground hover:text-accent transition-colors">
              Home
            </Link>
            <button className="text-foreground hover:text-accent transition-colors">Search</button>
            <button className="text-foreground hover:text-accent transition-colors">Categories</button>
          </nav>
        </div>

        {/* Search Bar */}
        <div className="px-6 pb-6">
          <div className="relative max-w-2xl">
            <input
              type="text"
              placeholder="Search movies, shows, genres..."
              className="w-full px-5 py-4 bg-card text-foreground placeholder-muted-foreground rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-accent text-lg"
              value={searchState.query}
              onChange={(e) => handleSearch(e.target.value)}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
              🔍
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="min-h-screen">
        {/* Hero/Featured Section */}
        {!searchState.query && searchState.movies.length > 0 && (
          <div className="relative h-96 bg-gradient-to-b from-primary/20 to-background overflow-hidden mb-8">
            <div
              className="absolute inset-0 bg-cover bg-center opacity-40"
              style={{
                backgroundImage: `url('${searchState.movies[0]?.backdropUrl}')`,
              }}
            />
            <div className="relative h-full flex items-end p-8">
              <div className="max-w-2xl">
                <div className="mb-3">
                  <p className="text-sm text-accent font-semibold">Featured on Indeje Stream</p>
                </div>
                <h2 className="text-5xl font-bold text-foreground mb-4 text-pretty">
                  {searchState.movies[0]?.title}
                </h2>
                <div className="flex items-center gap-4 mb-6 text-xl">
                  <span className="text-accent flex items-center gap-1">
                    <span>★</span> {searchState.movies[0]?.rating}
                  </span>
                  <span className="text-muted-foreground">{searchState.movies[0]?.releaseYear}</span>
                </div>
                <p className="text-lg text-muted-foreground mb-6 max-w-xl line-clamp-2">
                  {searchState.movies[0]?.description}
                </p>
                <button
                  onClick={() => handleMovieSelect(searchState.movies[0])}
                  className="px-8 py-3 bg-accent text-accent-foreground text-lg font-bold rounded-lg hover:bg-accent/90 transition-colors"
                >
                  Play Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Movies Grid */}
        <section>
          <div className="px-6 mb-4">
            <h2 className="text-3xl font-bold text-foreground">
              {searchState.query ? `Search Results for "${searchState.query}"` : 'Popular Now'}
            </h2>
            {!searchState.query && (
              <p className="text-sm text-accent mt-2">Curated by Indeje Stream</p>
            )}
          </div>
          <MoviesGrid movies={searchState.movies} onMovieSelect={handleMovieSelect} isLoading={searchState.isLoading} />
        </section>

        {/* Load More */}
        {!searchState.query && searchState.movies.length < searchState.total && (
          <div className="flex justify-center py-12 px-6">
            <button
              onClick={handleLoadMore}
              disabled={searchState.isLoading}
              className="px-8 py-4 bg-primary text-primary-foreground text-lg font-bold rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-all"
            >
              {searchState.isLoading ? 'Loading...' : 'Load More'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
