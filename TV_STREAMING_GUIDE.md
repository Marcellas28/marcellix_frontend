# Marcellix Stream - Smart TV Streaming Application

A modern, TV-optimized streaming platform built with Next.js 16, designed for seamless viewing on Smart TVs and desktop clients.

## Features

### Core Functionality
- **Movie Library**: Browse a comprehensive collection of movies with ratings, genres, and descriptions
- **Advanced Search**: Real-time search across titles, descriptions, and genres
- **Smart Video Player**: Custom-built player with TV-optimized controls
- **Resume Playback**: Automatically resume from where you left off (saves every 10 seconds)
- **Responsive Grid**: Smart movie grid that adapts from 2 to 6 columns based on screen size

### TV Remote Integration
The app fully supports TV remote control navigation using keyboard:

#### Navigation Controls
- **Arrow Keys / WASD**: Navigate between movies in the grid
- **Auto Focus**: Items automatically scale up and reveal detailed info when focused
- **Smooth Scrolling**: Focused items scroll into view automatically

#### Playback Controls
- **Space / K**: Play/Pause
- **M**: Mute/Unmute
- **F**: Fullscreen
- **← / →**: Seek backward/forward (10 seconds)
- **↑ / ↓**: Adjust volume
- **< / >**: Adjust playback speed
- **Escape**: Exit fullscreen or go back

#### Advanced Features
- **Smart Focus States**: Large, visually distinct focus rings with scale animation
- **Gesture Support**: Hover on desktop, native remote control on TV
- **Instant Feedback**: Visual indicators for buffering, loading, and playback state

## Project Structure

```
/app
  /watch/[id]          # Video player page
  layout.tsx           # Root layout with TV provider
  page.tsx             # Movies library home page
  globals.css          # TV-optimized theme (deep blacks, teal accents)

/components
  MovieCard.tsx        # Individual movie card with focus states
  MoviesGrid.tsx       # Responsive grid with TV navigation
  VideoPlayer.tsx      # Custom video player with controls
  TVProvider.tsx       # Global keyboard/remote handler

/hooks
  useTV.ts             # TV navigation logic and focus management
  usePlaybackResume.ts # Playback tracking and resume functionality

/lib
  api.ts              # API client with mock data fallback
  remoteControl.ts    # Remote key mapping and actions
  utils.ts            # Utility functions
```

## Design System

### Color Palette (TV-Optimized)
- **Background**: Deep black (oklch 0.08)
- **Foreground**: Bright white (oklch 0.95)
- **Primary Accent**: Vibrant teal/cyan (oklch 0.55 0.22 200)
- **Secondary**: Dark gray (oklch 0.25)
- **Muted**: Neutral gray (oklch 0.3)

### Typography
- **Headings**: Large, bold for readability from 10 feet away
- **Body**: 16px+ for TV viewing comfort
- **Focus States**: 3.5rem (56px) for easily clickable targets

### Responsive Breakpoints
- Mobile: 2 columns (320px+)
- Tablet: 3-4 columns (640px+)
- Desktop: 5-6 columns (1024px+)
- 4K TV: 6+ columns (1536px+)

## Keyboard Control Map

| Action | Keys | Usage |
|--------|------|-------|
| Navigate Up | ↑ / W | Move focus up in grid |
| Navigate Down | ↓ / S | Move focus down in grid |
| Navigate Left | ← / A | Move focus left in grid |
| Navigate Right | → / D | Move focus right in grid |
| Select | Enter / Space | Play selected movie or click button |
| Play/Pause | Space / K | Toggle video playback |
| Seek Left | ← | Rewind 10 seconds |
| Seek Right | → | Forward 10 seconds |
| Volume Up | ↑ | Increase volume |
| Volume Down | ↓ | Decrease volume |
| Mute | M | Toggle mute |
| Fullscreen | F | Toggle fullscreen |
| Speed Up | > | Increase playback speed |
| Speed Down | < | Decrease playback speed |
| Back | Escape | Exit fullscreen or go back |

## Getting Started

### Installation
```bash
pnpm install
```

### Development
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build
```bash
pnpm build
pnpm start
```

## Testing on TV
1. Deploy to Vercel or run locally
2. Navigate to the app URL on your Smart TV browser
3. Use TV remote or connected keyboard
4. Test navigation with arrow keys
5. Test playback with space bar and other controls

## Performance Optimizations
- **Image Optimization**: Next.js automatic image optimization
- **Lazy Loading**: Movies load with infinite scroll
- **Playback Tracking**: Efficient localStorage-based resume system
- **Bundle Size**: Minimal dependencies, optimized for TV bandwidth

## Environment Variables
```env
NEXT_PUBLIC_API_URL=https://api.indeje-stream.com
```

## Browser Support
- Chrome/Chromium (preferred for Smart TVs)
- Firefox
- Safari (iOS/tvOS)
- Any HTML5 video compatible browser

## Notes
- Currently uses mock data for development
- Connect to real API by updating `movieApi` in `/lib/api.ts`
- Playback history saved to localStorage for 7 days
- All timestamps are in seconds

## Future Enhancements
- [ ] Real API integration
- [ ] User authentication
- [ ] Favorites and watchlist
- [ ] Social features (sharing, ratings)
- [ ] Multi-profile support
- [ ] Subtitle management
- [ ] Audio track selection
- [ ] Continue watching row on home page
