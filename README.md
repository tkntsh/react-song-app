# Song of the Day 🎵

A beautiful React web application that displays a random song each day, featuring artwork, title, artist, album, and release year. Styled with a Spotify-like UI using Tailwind CSS and integrated with the Deezer API.

## 🎨 Features

- **Daily Song Selection**: Automatically displays a new song each day based on the date
- **Rich Song Information**: Shows artwork, title, artist, album, and release year
- **Spotify-like UI**: Modern, clean interface with smooth animations
- **Deezer API Integration**: Fetches real-time song data from Deezer
- **Error Handling**: Graceful error handling with user-friendly messages
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Manual Refresh**: "New Song" button to fetch a different random song anytime

## 🛠️ Recommended Tech Stack

- **React 18.2.0**: Modern React with hooks for state management
- **Vite 5.0.8**: Fast build tool and development server
- **Tailwind CSS 3.4.0**: Utility-first CSS framework for styling
- **Deezer API**: Free, no-authentication-required API for music data

## 📦 Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd cursor-demo2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   This will install all required packages:
   - React and React DOM
   - Vite and React plugin
   - Tailwind CSS and PostCSS
   - Autoprefixer

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📁 Project Structure

```
song-of-the-day/
├── src/
│   ├── components/
│   │   └── SongCard.jsx      # Main song display component
│   ├── services/
│   │   └── deezerApi.js      # Deezer API integration
│   ├── utils/
│   │   └── dateUtils.js      # Date-based seeding utilities
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # React entry point
│   └── index.css             # Global styles and Tailwind imports
├── index.html                # HTML template
├── package.json              # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── postcss.config.js        # PostCSS configuration
```

## 🎨 Color Palette

The application uses a custom color palette inspired by nature:
- **Sage** (`#c1c1a4`): Light beige/sage for accents
- **Hooker's Green** (`#416b5d`): Medium green for cards and buttons
- **Dark Green** (`#051c15`): Deep green for background

## 🔧 API Integration

The app uses the **Deezer API** which:
- Requires no authentication
- Provides free access to music data
- Offers chart endpoints and search functionality
- Includes track artwork, metadata, and preview links

### API Endpoints Used:
- `GET /chart/0/tracks` - Fetches popular tracks
- `GET /track/{id}` - Gets detailed track information
- `GET /search` - Fallback search endpoint

## 🐛 Error Handling

The application includes comprehensive error handling:
- Network error detection
- API response validation
- Fallback mechanisms (chart → search)
- User-friendly error messages
- Retry functionality

## 💡 Key Features Explained

### Date-Based Song Selection
- Uses the current date as a seed to ensure the same song is shown throughout the day
- Automatically updates at midnight
- Manual refresh bypasses date seed for true randomness

### Seeded Random Number Generation
- Ensures consistent daily selection
- Simple hash-based algorithm for reproducibility
- Works without external dependencies

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Notes

- The Deezer API is free and doesn't require authentication
- Some tracks may not have preview links or artwork
- The app gracefully handles missing data
- All API calls are made client-side (no backend required)

## 🎯 Future Enhancements

Potential features to add:
- Playlist generation
- Song history
- Favorite songs
- Share functionality
- Genre filtering
- Local storage for preferences

## 🚀 Deployment

This project can be easily deployed to Vercel or Netlify. Both platforms offer free hosting with automatic deployments.

### Quick Deploy

**Vercel (Recommended):**
1. Push your code to GitHub
2. Import your repository at [vercel.com](https://vercel.com)
3. Deploy with zero configuration

**Netlify:**
1. Push your code to GitHub
2. Import your repository at [netlify.com](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `dist`

📖 **For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)**

### Git Commands (Quick Reference)

```bash
# Initialize git (if not already done)
git init

# Add remote repository
git remote add origin https://github.com/tkntsh/react-song-app.git

# Stage and commit files
git add .
git commit -m "Initial commit: Song of the Day React app"

# Push to GitHub
git branch -M main
git push -u origin main
```

## 📄 License

This project is open source and available for personal and commercial use.

---

**Enjoy discovering new music every day! 🎶**

