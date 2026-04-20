import axios from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://api.indeje-stream.com';

interface Movie {
  id: string;
  title: string;
  description: string;
  posterUrl: string;
  backdropUrl: string;
  duration: number;
  rating: number;
  releaseYear: number;
  genres: string[];
  videoUrl: string;
}

interface ListResponse {
  movies: Movie[];
  total: number;
  page: number;
  pageSize: number;
}

const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
});

// Add request interceptor for auth token
apiClient.interceptors.request.use((config) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const movieApi = {
  // Get all movies with pagination and search
  getMovies: async (page: number = 1, search: string = '', pageSize: number = 20): Promise<ListResponse> => {
    const response = await apiClient.get('/movies', {
      params: { page, search, pageSize },
    });
    return response.data;
  },

  // Get single movie details
  getMovie: async (id: string): Promise<Movie> => {
    const response = await apiClient.get(`/movies/${id}`);
    return response.data;
  },

  // Get featured/trending movies
  getTrending: async (): Promise<Movie[]> => {
    const response = await apiClient.get('/movies/trending');
    return response.data;
  },

  // Get movies by genre
  getByGenre: async (genre: string, page: number = 1): Promise<ListResponse> => {
    const response = await apiClient.get(`/genres/${genre}`, {
      params: { page },
    });
    return response.data;
  },
};

// Mock data fallback for development
export const getMockMovies = (page: number = 1): ListResponse => {
  const allMovies: Movie[] = [
    {
      id: '1',
      title: 'Neon Dreams',
      description: 'A cyberpunk adventure through digital worlds and consciousness',
      posterUrl: 'https://images.unsplash.com/photo-1548690312-e341512984d0?w=400&h=600&fit=crop',
      backdropUrl: 'https://images.unsplash.com/photo-1548690312-e341512984d0?w=1280&h=720&fit=crop',
      duration: 132,
      rating: 8.5,
      releaseYear: 2024,
      genres: ['Sci-Fi', 'Action', 'Thriller'],
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: '2',
      title: 'Cosmic Horizons',
      description: 'An epic space odyssey exploring the universe and human connection',
      posterUrl: 'https://images.unsplash.com/photo-1557804506-669714d2e9d8?w=400&h=600&fit=crop',
      backdropUrl: 'https://images.unsplash.com/photo-1557804506-669714d2e9d8?w=1280&h=720&fit=crop',
      duration: 165,
      rating: 9.0,
      releaseYear: 2024,
      genres: ['Sci-Fi', 'Drama', 'Adventure'],
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: '3',
      title: 'Shadow Protocol',
      description: 'An espionage thriller with twists and turns at every corner',
      posterUrl: 'https://images.unsplash.com/photo-1551632032-0c3d8d0e98ab?w=400&h=600&fit=crop',
      backdropUrl: 'https://images.unsplash.com/photo-1551632032-0c3d8d0e98ab?w=1280&h=720&fit=crop',
      duration: 124,
      rating: 8.2,
      releaseYear: 2024,
      genres: ['Thriller', 'Action', 'Crime'],
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: '4',
      title: 'Urban Legends',
      description: 'A supernatural horror exploring the dark side of city myths',
      posterUrl: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop',
      backdropUrl: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1280&h=720&fit=crop',
      duration: 119,
      rating: 7.8,
      releaseYear: 2024,
      genres: ['Horror', 'Mystery', 'Supernatural'],
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: '5',
      title: 'Timeless Echoes',
      description: 'A romantic drama spanning decades and timelines',
      posterUrl: 'https://images.unsplash.com/photo-1548690312-e341512984d0?w=400&h=600&fit=crop',
      backdropUrl: 'https://images.unsplash.com/photo-1548690312-e341512984d0?w=1280&h=720&fit=crop',
      duration: 148,
      rating: 8.7,
      releaseYear: 2024,
      genres: ['Romance', 'Drama', 'Fantasy'],
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
    {
      id: '6',
      title: 'Quantum Shift',
      description: 'A mind-bending sci-fi about reality and quantum mechanics',
      posterUrl: 'https://images.unsplash.com/photo-1557804506-669714d2e9d8?w=400&h=600&fit=crop',
      backdropUrl: 'https://images.unsplash.com/photo-1557804506-669714d2e9d8?w=1280&h=720&fit=crop',
      duration: 156,
      rating: 8.9,
      releaseYear: 2024,
      genres: ['Sci-Fi', 'Mystery', 'Thriller'],
      videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    },
  ];

  const pageSize = 20;
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginatedMovies = allMovies.slice(start, end);

  return {
    movies: paginatedMovies,
    total: allMovies.length,
    page,
    pageSize,
  };
};

export type { Movie, ListResponse };
